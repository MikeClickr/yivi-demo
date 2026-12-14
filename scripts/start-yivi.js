// Start de lokale Yivi-server (irma server) voor de demo's.
//
// De Yivi-app op je telefoon moet de server kunnen bereiken op de URL die
// in de QR-code staat. Standaard is dat het LAN-adres van deze Mac op poort 8088
// (telefoon en Mac op hetzelfde wifi-netwerk, Yivi-app in ontwikkelaarsmodus).
//
// Gebruik YIVI_PUBLIC_URL als je een tunnel gebruikt (bijv. ngrok of cloudflared):
//   YIVI_PUBLIC_URL=https://abcd.ngrok-free.app npm run dev
import { spawn } from 'node:child_process';
import { networkInterfaces } from 'node:os';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const port = process.env.YIVI_PORT ?? '8088';

function lanAddress() {
  for (const list of Object.values(networkInterfaces())) {
    for (const net of list ?? []) {
      if (net.family === 'IPv4' && !net.internal) return net.address;
    }
  }
  return 'localhost';
}

const publicUrl = process.env.YIVI_PUBLIC_URL ?? `http://${lanAddress()}:${port}`;

console.log(`\nYivi-server start op poort ${port}`);
console.log(`De Yivi-app maakt verbinding met: ${publicUrl}\n`);

const child = spawn(
  path.join(root, 'bin', 'yivi'),
  [
    'irma', 'server',
    '--port', port,
    '--listen-addr', process.env.YIVI_LISTEN_ADDR ?? '0.0.0.0',
    '--url', publicUrl,
    // Alleen voor demo's: geen requestor-authenticatie. Laat deze server niet
    // vanaf het internet bereikbaar zonder authenticatie aan te zetten.
    '--no-auth=true',
    ...(process.env.YIVI_VERBOSE ? ['-vv'] : ['-v']),
  ],
  { stdio: 'inherit' },
);

const stop = () => child.kill('SIGTERM');
process.on('SIGINT', stop);
process.on('SIGTERM', stop);
child.on('exit', (code) => process.exit(code ?? 0));
