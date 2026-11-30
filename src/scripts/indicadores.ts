// Carga los indicadores una sola vez y rellena todos los elementos [data-ind="clave"].
// 1º intenta /api/indicadores (función en Vercel, con caché).
// Si falla, consulta mindicador.cl directo desde el navegador (respaldo).

type Ind = { valor: number; unidad: string; fecha?: string };
type Datos = { fecha?: string; indicadores: Record<string, Ind> };

const KEYS = ['uf', 'dolar', 'euro', 'utm', 'ipc', 'imacec', 'tpm', 'libra_cobre'];

async function desdeApi(): Promise<Datos> {
  const r = await fetch('/api/indicadores', { signal: AbortSignal.timeout(9000) });
  if (!r.ok) throw new Error(String(r.status));
  const d = await r.json();
  if (!d.indicadores) throw new Error('sin datos');
  return d;
}

async function desdeMindicador(): Promise<Datos> {
  const r = await fetch('https://mindicador.cl/api', { signal: AbortSignal.timeout(9000) });
  if (!r.ok) throw new Error(String(r.status));
  const raw = await r.json();
  const indicadores: Record<string, Ind> = {};
  for (const k of KEYS) if (raw[k]) indicadores[k] = { valor: raw[k].valor, unidad: raw[k].unidad_medida, fecha: raw[k].fecha };
  return { fecha: raw.fecha, indicadores };
}

let promesa: Promise<Datos> | null = null;
export const obtenerIndicadores = () => (promesa ??= desdeApi().catch(desdeMindicador));

const clp = new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP', maximumFractionDigits: 2 });
const usd = new Intl.NumberFormat('es-CL', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export function formatear(i?: Ind) {
  if (!i) return '—';
  if (i.unidad === 'Porcentaje') return `${i.valor.toLocaleString('es-CL', { maximumFractionDigits: 2 })}%`;
  if (i.unidad === 'Dólar') return `US$ ${usd.format(i.valor)}`;
  return clp.format(i.valor);
}

async function pintar() {
  const els = document.querySelectorAll<HTMLElement>('[data-ind]');
  if (!els.length) return;
  try {
    const d = await obtenerIndicadores();
    els.forEach((el) => (el.textContent = formatear(d.indicadores[el.dataset.ind!])));
    document.querySelectorAll<HTMLElement>('[data-ind-fecha]').forEach((el) => {
      if (d.fecha) el.textContent = new Date(d.fecha).toLocaleDateString('es-CL', { day: 'numeric', month: 'short', year: 'numeric' });
    });
  } catch {
    els.forEach((el) => (el.textContent = '—'));
  }
}
pintar();
