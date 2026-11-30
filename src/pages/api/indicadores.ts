import type { APIRoute } from 'astro';

// Función serverless en Vercel. Vercel cachea la respuesta 1 hora en su CDN,
// así no se consulta mindicador.cl en cada visita.
export const prerender = false;

const KEYS = ['uf', 'dolar', 'euro', 'utm', 'ipc', 'imacec', 'tpm', 'libra_cobre'] as const;

export const GET: APIRoute = async () => {
  try {
    const res = await fetch('https://mindicador.cl/api', {
      headers: { accept: 'application/json', 'user-agent': 'Mozilla/5.0 (compatible; JSMConsultores/1.0; +https://jsmconsultores.cl)' },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`mindicador ${res.status}`);
    const raw = await res.json();
    const indicadores: Record<string, { valor: number; unidad: string; fecha: string }> = {};
    for (const k of KEYS) {
      const i = raw[k];
      if (i) indicadores[k] = { valor: i.valor, unidad: i.unidad_medida, fecha: i.fecha };
    }
    return new Response(JSON.stringify({ fecha: raw.fecha, indicadores }), {
      headers: {
        'content-type': 'application/json',
        'cache-control': 'public, max-age=600, s-maxage=3600, stale-while-revalidate=86400',
      },
    });
  } catch (e) {
    return new Response(JSON.stringify({ error: 'no disponible' }), {
      status: 502,
      headers: { 'content-type': 'application/json', 'cache-control': 'public, s-maxage=300' },
    });
  }
};
