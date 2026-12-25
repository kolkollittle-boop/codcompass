const CONTENT = 'google.com, pub-6324470923131977, DIRECT, f08c47fec0942fa0\n';

export function GET() {
  return new Response(CONTENT, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
