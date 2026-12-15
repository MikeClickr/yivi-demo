// Demo-backend: start Yivi-sessies bij de lokale Yivi-server en haalt de
// resultaten op. De browser praat nooit rechtstreeks met de requestor-API van
// de Yivi-server; alleen met de /irma-endpoints (via de QR-code / sessionPtr).
import express from 'express';
import { createProxyMiddleware } from 'http-proxy-middleware';
import { randomUUID } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { scenarios } from './scenarios.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PORT = Number(process.env.PORT ?? 3000);
const YIVI_SERVER = process.env.YIVI_SERVER ?? `http://127.0.0.1:${process.env.YIVI_PORT ?? 8088}`;
const isProd = process.env.NODE_ENV === 'production';

const app = express();

// De Yivi-app praat met de /irma-endpoints van de Yivi-server. Online is er maar
// één publieke https-poort, dus stuurt de website /irma door naar de Yivi-server.
// (De requestor-API van de Yivi-server blijft zo onbereikbaar van buitenaf.)
app.use(createProxyMiddleware({ target: YIVI_SERVER, pathFilter: '/irma', changeOrigin: true }));

app.use(express.json());

/** fetch naar de Yivi-server; wacht en probeert opnieuw als die nog opstart. */
async function yiviFetch(url, init, waitMs = 120_000) {
  const until = Date.now() + waitMs;
  for (;;) {
    try {
      return await fetch(url, init);
    } catch (err) {
      if (Date.now() > until) throw err;
      await new Promise((r) => setTimeout(r, 1000));
    }
  }
}

// id (aan browser gegeven) -> { token (requestor-token), scenario }
const sessions = new Map();

app.post('/api/yivi/:scenario/start', async (req, res) => {
  const scenario = scenarios[req.params.scenario];
  if (!scenario) return res.status(404).json({ error: 'Onbekend scenario' });

  try {
    const r = await yiviFetch(`${YIVI_SERVER}/session`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(scenario.request(req.body ?? {})),
    });
    if (!r.ok) {
      const text = await r.text();
      console.error('Yivi-server weigerde sessie:', text);
      return res.status(502).json({ error: 'Yivi-server weigerde de sessie', detail: text });
    }
    const { sessionPtr, token, frontendRequest } = await r.json();
    const id = randomUUID();
    sessions.set(id, { token, scenario: req.params.scenario, created: Date.now() });
    res.json({ sessionPtr, frontendRequest, token: id });
  } catch (err) {
    console.error(err);
    res.status(503).json({
      error: `Yivi-server niet bereikbaar op ${YIVI_SERVER}. Draait 'npm run yivi'?`,
    });
  }
});

app.get('/api/yivi/session/:id/result', async (req, res) => {
  const s = sessions.get(req.params.id);
  if (!s) return res.status(404).json({ error: 'Sessie onbekend of verlopen' });

  const r = await yiviFetch(`${YIVI_SERVER}/session/${s.token}/result`);
  const result = await r.json();

  // Platte lijst attribuut-id -> waarde (alleen geldige bewijzen)
  const attributes = {};
  for (const con of result.disclosed ?? []) {
    for (const a of con ?? []) {
      if (a.status === 'PRESENT' && a.rawvalue != null) attributes[a.id] = a.rawvalue;
    }
  }

  const scenario = scenarios[s.scenario];
  const valid = result.status === 'DONE' && (result.type === 'issuing' || result.proofStatus === 'VALID');
  const outcome = valid && scenario.evaluate ? scenario.evaluate(attributes) : undefined;

  res.json({
    status: result.status,
    type: result.type,
    proofStatus: result.proofStatus,
    valid,
    attributes,
    outcome,
  });
});

// Opruimen van oude sessies
setInterval(() => {
  const cutoff = Date.now() - 30 * 60_000;
  for (const [id, s] of sessions) if (s.created < cutoff) sessions.delete(id);
}, 60_000).unref();

if (isProd) {
  app.use(express.static(path.join(root, 'dist')));
  app.get(/.*/, (_req, res) => res.sendFile(path.join(root, 'dist', 'index.html')));
} else {
  const { createServer } = await import('vite');
  const vite = await createServer({ root, server: { middlewareMode: true }, appType: 'spa' });
  app.use(vite.middlewares);
}

app.listen(PORT, () => {
  console.log(`\nDemo-website: http://localhost:${PORT}`);
  console.log(`Yivi-server (requestor-API): ${YIVI_SERVER}\n`);
});
