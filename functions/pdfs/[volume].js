const release = 'https://github.com/GATEOverflow/GO-PDFs/releases/download/gatecse-2026';

export async function onRequest({ request, params }) {
  const { volume } = params;
  if (volume !== 'volume1.pdf' && volume !== 'volume2.pdf') {
    return new Response('PDF not found.', { status: 404 });
  }

  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } });
  }

  const headers = new Headers();
  for (const name of ['Range', 'If-Range']) {
    const value = request.headers.get(name);
    if (value) headers.set(name, value);
  }

  try {
    const upstream = await fetch(`${release}/${volume}`, { method: request.method, headers });
    if (!upstream.ok && upstream.status !== 416) {
      return new Response('PDF temporarily unavailable. Try the original download.', { status: 502 });
    }

    const responseHeaders = new Headers({
      'Content-Type': 'application/pdf',
      'Content-Disposition': `inline; filename="${volume}"`,
      'X-Content-Type-Options': 'nosniff',
    });

    for (const name of ['Accept-Ranges', 'Content-Range', 'Content-Length', 'ETag', 'Last-Modified']) {
      const value = upstream.headers.get(name);
      if (value) responseHeaders.set(name, value);
    }

    if (upstream.ok) responseHeaders.set('Cache-Control', 'public, max-age=3600');
    return new Response(upstream.body, { status: upstream.status, headers: responseHeaders });
  } catch {
    return new Response('PDF temporarily unavailable. Try the original download.', { status: 502 });
  }
}
