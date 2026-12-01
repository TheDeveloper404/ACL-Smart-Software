import { BlockList, isIP } from 'node:net';

// IP-ul clientului pentru limitarea formularului de contact.
//
// Site-ul trece prin Cloudflare (proxy) inainte de Vercel. Vercel suprascrie `x-forwarded-for` /
// `x-vercel-forwarded-for` cu IP-ul care s-a conectat la el, deci acela NU poate fi falsificat:
// - daca e un IP Cloudflare, cererea a venit prin Cloudflare, care pune IP-ul real in `cf-connecting-ip`;
// - altfel cineva a lovit direct adresa Vercel, iar `cf-connecting-ip` e trimis de el (falsificabil) → ignorat.
//
// Intervalele Cloudflare: https://www.cloudflare.com/ips/ (verificate 2026-12-01). Daca Cloudflare adauga
// intervale noi, cererile venite prin ele cad pe IP-ul edge-ului (limita comuna), nu pe un IP falsificabil.
const CLOUDFLARE_V4 = [
  '173.245.48.0/20', '103.21.244.0/22', '103.22.200.0/22', '103.31.4.0/22', '141.101.64.0/18',
  '108.162.192.0/18', '190.93.240.0/20', '188.114.96.0/20', '197.234.240.0/22', '198.41.128.0/17',
  '162.158.0.0/15', '104.16.0.0/13', '104.24.0.0/14', '172.64.0.0/13', '131.0.72.0/22',
];
const CLOUDFLARE_V6 = [
  '2400:cb00::/32', '2606:4700::/32', '2803:f800::/32', '2405:b500::/32', '2405:8100::/32',
  '2a06:98c0::/29', '2c0f:f248::/32',
];

const cloudflare = new BlockList();
for (const range of CLOUDFLARE_V4) {
  const [net, prefix] = range.split('/');
  cloudflare.addSubnet(net, Number(prefix), 'ipv4');
}
for (const range of CLOUDFLARE_V6) {
  const [net, prefix] = range.split('/');
  cloudflare.addSubnet(net, Number(prefix), 'ipv6');
}

export function isCloudflareIp(rawIp: string): boolean {
  // `::ffff:1.2.3.4` (IPv4 in forma IPv6) se verifica pe intervalele IPv4.
  const ip = rawIp.toLowerCase().startsWith('::ffff:') && isIP(rawIp.slice(7)) === 4 ? rawIp.slice(7) : rawIp;
  const version = isIP(ip);
  if (version === 4) return cloudflare.check(ip, 'ipv4');
  if (version === 6) return cloudflare.check(ip, 'ipv6');
  return false;
}

export function clientIp(request: Request): string {
  const forwarded = request.headers.get('x-vercel-forwarded-for') ?? request.headers.get('x-forwarded-for');
  const connectingIp = forwarded?.split(',')[0].trim();
  if (!connectingIp) return 'unknown';

  const cfIp = request.headers.get('cf-connecting-ip')?.trim();
  if (cfIp && isIP(cfIp) && isCloudflareIp(connectingIp)) return cfIp;
  return connectingIp;
}
