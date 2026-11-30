import type { APIRoute } from 'astro';

// Últimos titulares de Diario Financiero desde su RSS público.
// Solo se muestran título, sección, fecha y enlace a df.cl (no se copia el contenido).
export const prerender = false;

const RSS = 'https://www.df.cl/noticias/site/list/port/rss.xml';

const limpiar = (s = '') =>
  s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .trim();

const tag = (xml: string, name: string) => limpiar(xml.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`))?.[1]);

export const GET: APIRoute = async () => {
  try {
    const res = await fetch(RSS, { headers: { 'user-agent': 'Mozilla/5.0 (compatible; JSMConsultores/1.0; +https://jsmconsultores.cl)' }, signal: AbortSignal.timeout(8000) });
    if (!res.ok) throw new Error(`df ${res.status}`);
    const xml = await res.text();
    const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].slice(0, 8).map(([, it]) => ({
      titulo: tag(it, 'title'),
      url: tag(it, 'link'),
      seccion: tag(it, 'category'),
      fecha: tag(it, 'pubDate'),
    })).filter((n) => n.titulo && n.url?.startsWith('http'));
    return new Response(JSON.stringify({ items }), {
      headers: { 'content-type': 'application/json', 'cache-control': 'public, max-age=300, s-maxage=1800, stale-while-revalidate=86400' },
    });
  } catch {
    return new Response(JSON.stringify({ items: [] }), {
      status: 502,
      headers: { 'content-type': 'application/json', 'cache-control': 'public, s-maxage=300' },
    });
  }
};
