import { YiviCore } from '@privacybydesign/yivi-core';
import { YiviWeb } from '@privacybydesign/yivi-web';
import { SessionManagement, YiviClient } from '@privacybydesign/yivi-client';

// yivi-client weigert sinds v1 http-sessie-URL's behalve op localhost. Voor deze
// demo's draait de Yivi-server op het LAN (http://192.168.x.x:8088) zodat de
// telefoon hem kan bereiken. Daarom staan we http alleen toe voor privé-LAN-adressen.
// Gebruik je een https-tunnel (YIVI_PUBLIC_URL), dan is dit niet nodig.
const isPrivateLan = (host: string) =>
  /^10\./.test(host) || /^192\.168\./.test(host) || /^172\.(1[6-9]|2\d|3[01])\./.test(host);
const proto = SessionManagement.prototype as unknown as { _assertSafeSessionUrl: (url: string) => void };
const assertSafe = proto._assertSafeSessionUrl;
proto._assertSafeSessionUrl = function (url: string) {
  const parsed = new URL(url, window.location.href);
  if (parsed.protocol === 'http:' && isPrivateLan(parsed.hostname)) return;
  return assertSafe.call(this, url);
};

export type YiviResult = {
  status: string;
  type: 'disclosing' | 'issuing' | 'signing';
  proofStatus?: string;
  valid: boolean;
  attributes: Record<string, string>;
  outcome?: { approved: boolean; limit?: number; reason: string };
};

/**
 * Toont de Yivi-QR-code (of op mobiel de knop "Open Yivi-app") in `element`
 * en start een sessie voor het scenario via onze eigen backend.
 * Geeft een functie terug om de sessie af te breken.
 */
export function startYiviSession(
  element: string,
  scenario: string,
  options: {
    body?: unknown;
    onResult: (result: YiviResult) => void;
    onError?: (error: unknown) => void;
  },
) {
  const yivi = new YiviCore({
    debugging: import.meta.env.DEV,
    element,
    language: 'nl',
    session: {
      url: '/api/yivi',
      start: {
        url: (o: { url?: string }) => `${o.url}/${scenario}/start`,
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(options.body ?? {}),
      },
      // standaard: GET {url}/session/{token}/result
    },
    // Status via polling; server-sent events werken niet met frontend-autorisatie.
    state: { serverSentEvents: false },
  });
  yivi.use(YiviWeb);
  yivi.use(YiviClient);

  yivi
    .start()
    .then((result) => options.onResult(result as YiviResult))
    .catch((error: unknown) => {
      if (error === 'Aborted') return;
      options.onError?.(error);
    });

  return () => {
    void yivi.abort();
  };
}
