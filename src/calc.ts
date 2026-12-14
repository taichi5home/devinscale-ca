import { allPairs, departments, useCases, waves, type Department, type Metrics, type UseCaseId } from './data';

export interface Settings {
  hourlyJpy: number;
  acuPriceJpy: number | null;
  fixedMonthlyJpy: number | null;
  perDeptMonthlyJpy: number | null;
  overheadHours: number;
}

export const DEFAULT_SETTINGS: Settings = {
  hourlyJpy: 6000,
  acuPriceJpy: null,
  fixedMonthlyJpy: null,
  perDeptMonthlyJpy: null,
  overheadHours: 8,
};

export interface Overrides {
  adopted: Record<string, Metrics>;
  ref: Partial<Record<UseCaseId, Metrics>>;
  scale: Record<string, number>;
}

export const deptById = new Map(departments.map(d => [d.id, d]));
export const ucById = new Map(useCases.map(u => [u.id, u]));

export function metricsFor(d: Department, u: UseCaseId, o: Overrides): Metrics {
  const f = d.uses[u]!;
  if (f.fit === 'adopted') return o.adopted[`${d.id}:${u}`] ?? f.metrics!;
  const ref = o.ref[u] ?? ucById.get(u)!.ref;
  const scale = o.scale[d.id] ?? d.scale;
  return { ...ref, volume: Math.round(ref.volume * scale) };
}

export function pairMonthly(m: Metrics) {
  const saved = (m.volume * m.hours * m.reduction) / 100;
  return { saved, acu: m.volume * m.acu, tasks: m.volume };
}

export const pricingReady = (s: Settings) =>
  s.acuPriceJpy !== null || s.fixedMonthlyJpy !== null || s.perDeptMonthlyJpy !== null;

export interface Totals {
  depts: number;
  pairs: number;
  tasks: number;
  savedHours: number;
  overheadHours: number;
  netHours: number;
  effectJpy: number;
  acu: number;
  costJpy: number | null;
  netJpy: number | null;
  roi: number | null;
}

function costOf(acu: number, depts: number, s: Settings): number | null {
  if (!pricingReady(s)) return null;
  return acu * (s.acuPriceJpy ?? 0) + (s.fixedMonthlyJpy ?? 0) + depts * (s.perDeptMonthlyJpy ?? 0);
}

export function totals(active: Set<string>, s: Settings, o: Overrides, factor: (key: string, wave: number) => number = () => 1): Totals {
  let saved = 0, acu = 0, tasks = 0;
  const depts = new Set<string>();
  let pairs = 0;
  for (const p of allPairs) {
    if (!active.has(p.key)) continue;
    const f = factor(p.key, p.wave);
    if (f <= 0) continue;
    const m = pairMonthly(metricsFor(p.dept, p.uc, o));
    saved += m.saved * f;
    acu += m.acu * f;
    tasks += m.tasks * f;
    depts.add(p.dept.id);
    pairs++;
  }
  const overheadHours = depts.size * s.overheadHours;
  const netHours = saved - overheadHours;
  const effectJpy = netHours * s.hourlyJpy;
  const costJpy = costOf(acu, depts.size, s);
  const netJpy = costJpy === null ? null : effectJpy - costJpy;
  const roi = costJpy && netJpy !== null ? netJpy / costJpy : null;
  return { depts: depts.size, pairs, tasks, savedHours: saved, overheadHours, netHours, effectJpy, acu, costJpy, netJpy, roi };
}

export const rampFactor = (month: number, wave: number) => {
  if (wave === 0) return 1;
  const start = waves[Math.min(wave, 3)].start;
  if (month < start) return 0;
  return Math.min(1, (month - start + 1) / 4);
};

export function monthlySeries(active: Set<string>, s: Settings, o: Overrides) {
  const rows = [];
  let cumEffect = 0, cumCost = 0;
  for (let m = 1; m <= 12; m++) {
    const t = totals(active, s, o, (_k, w) => rampFactor(m, w));
    cumEffect += t.effectJpy;
    cumCost += t.costJpy ?? 0;
    rows.push({ month: m, ...t, cumEffect, cumCost });
  }
  return rows;
}

export const presetKeys = (wave: number) => new Set(allPairs.filter(p => p.wave <= wave).map(p => p.key));

export function fmtYen(n: number | null): string {
  if (n === null || !isFinite(n)) return '—';
  const a = Math.abs(n), sign = n < 0 ? '−' : '';
  if (a >= 1e8) return `${sign}${(a / 1e8).toFixed(2)}億円`;
  if (a >= 1e4) return `${sign}${Math.round(a / 1e4).toLocaleString()}万円`;
  return `${sign}${Math.round(a).toLocaleString()}円`;
}
export const fmtNum = (n: number, d = 0) => n.toLocaleString(undefined, { maximumFractionDigits: d, minimumFractionDigits: d });
export const fmtPct = (n: number | null) => (n === null || !isFinite(n) ? '—' : `${Math.round(n * 100).toLocaleString()}%`);
