import { allPairs, departments, useCases, waves, type Department, type Metrics, type UseCaseId } from './data';

export interface Settings {
  hourlyJpy: number;
  acuPriceUsd: number;
  usdJpy: number;
  teamsMonthlyUsd: number;
  enterpriseMinYearJpy: number;
  enterpriseStep: number;
  overheadHours: number;
  learnAcuPct: number;
  learnReductionPts: number;
}

export const DEFAULT_SETTINGS: Settings = {
  hourlyJpy: 6000,
  acuPriceUsd: 2,
  usdJpy: 161,
  teamsMonthlyUsd: 80,
  enterpriseMinYearJpy: 38_000_000,
  enterpriseStep: 2,
  overheadHours: 8,
  learnAcuPct: 10,
  learnReductionPts: 2,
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

export const acuJpy = (s: Settings) => s.acuPriceUsd * s.usdJpy;
export const pricingReady = (s: Settings) => s.acuPriceUsd > 0;

export type Plan = 'teams' | 'enterprise';
export const planOf = (level: number, s: Settings): Plan => (level >= s.enterpriseStep ? 'enterprise' : 'teams');
export const planLabel = (p: Plan) => (p === 'teams' ? 'Teamsプラン' : 'Enterprise契約');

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
  level: number;
  plan: Plan;
  usageJpy: number;
}

function costOf(plan: Plan, deptAcu: Map<string, number>, s: Settings): number | null {
  if (!pricingReady(s)) return null;
  const unit = acuJpy(s);
  if (plan === 'enterprise') {
    let acu = 0;
    for (const a of deptAcu.values()) acu += a;
    return Math.max(s.enterpriseMinYearJpy / 12, acu * unit);
  }
  let cost = 0;
  for (const a of deptAcu.values()) cost += Math.max(s.teamsMonthlyUsd * s.usdJpy, a * unit);
  return cost;
}

export function totals(active: Set<string>, s: Settings, o: Overrides, factor: (key: string, wave: number) => number = () => 1): Totals {
  let saved = 0, acu = 0, tasks = 0;
  const deptAcu = new Map<string, number>();
  let pairs = 0;
  const level = stepLevel(active);
  const acuMul = Math.pow(1 - (s.learnAcuPct ?? 0) / 100, level);
  for (const p of allPairs) {
    if (!active.has(p.key)) continue;
    const f = factor(p.key, p.wave);
    if (f <= 0) continue;
    const base = metricsFor(p.dept, p.uc, o);
    const m = pairMonthly({ ...base, reduction: Math.min(90, base.reduction + (s.learnReductionPts ?? 0) * level), acu: base.acu * acuMul });
    saved += m.saved * f;
    acu += m.acu * f;
    tasks += m.tasks * f;
    deptAcu.set(p.dept.id, (deptAcu.get(p.dept.id) ?? 0) + m.acu * f);
    pairs++;
  }
  const plan = planOf(level, s);
  const overheadHours = deptAcu.size * s.overheadHours;
  const netHours = saved - overheadHours;
  const effectJpy = netHours * s.hourlyJpy;
  const costJpy = costOf(plan, deptAcu, s);
  const netJpy = costJpy === null ? null : effectJpy - costJpy;
  const roi = costJpy && netJpy !== null ? netJpy / costJpy : null;
  return { depts: deptAcu.size, pairs, tasks, savedHours: saved, overheadHours, netHours, effectJpy, acu, costJpy, netJpy, roi, level, plan, usageJpy: acu * acuJpy(s) };
}

export function stepLevel(active: Set<string>): number {
  let lv = 0;
  for (const p of allPairs) if (active.has(p.key) && p.wave > lv) lv = p.wave;
  return lv;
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
