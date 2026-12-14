import { useMemo } from 'react';
import { ImpactLadder } from './ImpactLadder';
import { allPairs, departments, useCases, waves, type Metrics, type UseCaseId } from './data';
import { acuJpy, fmtNum, fmtPct, fmtYen, metricsFor, pairMonthly, planLabel, presetKeys, totals, ucById, type Overrides, type Settings } from './calc';

interface Props {
  active: Set<string>;
  settings: Settings;
  overrides: Overrides;
  setAdopted: (key: string, m: Metrics) => void;
  setOverrides: (f: (o: Overrides) => Overrides) => void;
  openSettings: () => void;
}

const metricCols: { k: keyof Metrics; label: string; step: number }[] = [
  { k: 'volume', label: '件数/月', step: 1 },
  { k: 'hours', label: '従来h/件', step: 0.1 },
  { k: 'reduction', label: '削減率%', step: 5 },
  { k: 'acu', label: 'ACU/件', step: 0.5 },
];

function Cell({ value, step, onChange }: { value: number; step: number; onChange: (v: number) => void }) {
  return <input className="num-in" type="number" min={0} step={step} value={value} onChange={e => onChange(Number(e.target.value) || 0)} />;
}

export function RoiView({ active, settings, overrides, setAdopted, setOverrides }: Props) {
  const adoptedPairs = allPairs.filter(p => p.wave === 0);
  const current = useMemo(() => totals(presetKeys(0), settings, overrides), [settings, overrides]);
  const selected = useMemo(() => totals(active, settings, overrides), [active, settings, overrides]);
  const scenarios = useMemo(() => waves.map(w => ({ id: `w${w.id}`, name: w.id === 0 ? '現状' : w.id === 3 ? `〜${w.name} 全社` : `〜${w.name}`, t: totals(presetKeys(w.id), settings, overrides) })), [settings, overrides]);
  const unitJpy = acuJpy(settings);

  return (
    <div className="view">
      <div className="view-head">
        <div>
          <h2>投資対効果：3部署の効果から全社展開を試算する</h2>
          <p className="lead">現状〜STEP {settings.enterpriseStep - 1}はTeamsプラン（部署ごとに月${settings.teamsMonthlyUsd}〜、利用分はクレジット）、STEP {settings.enterpriseStep}からEnterprise契約（最低 年{fmtYen(settings.enterpriseMinYearJpy)}、超過分は従量）。利用量 ＝ ACU × {fmtNum(unitJpy)}円。前提は右上の「前提条件・料金」で変更できます。</p>
        </div>
      </div>

      <section className="card">
        <div className="card-head">
          <h3><span className="sec-n">1</span>導入済み3部署の効果</h3>
          <div className="mini-kpis">
            <span>年間効果 <b>{fmtYen(current.effectJpy * 12)}</b></span>
            <span>{planLabel(current.plan)}の年間費用 <b>{fmtYen(current.costJpy === null ? null : current.costJpy * 12)}</b></span>
            <span>ROI <b className="pos">{fmtPct(current.roi)}</b></span>
          </div>
        </div>
        <div className="table-wrap">
          <table className="data">
            <thead><tr><th>部署</th><th>ユースケース</th><th className="r">削減時間/月</th><th className="r">年間効果</th><th className="r">年間利用額（クレジット）</th></tr></thead>
            <tbody>
              {adoptedPairs.map(p => {
                const pm = pairMonthly(metricsFor(p.dept, p.uc, overrides));
                return (
                  <tr key={p.key}>
                    <td>{p.dept.name}</td>
                    <td>{ucById.get(p.uc)!.name}</td>
                    <td className="r num">{fmtNum(pm.saved)}h</td>
                    <td className="r num">{fmtYen(pm.saved * settings.hourlyJpy * 12)}</td>
                    <td className="r num">{fmtYen(pm.acu * unitJpy * 12)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className="card">
        <div className="card-head"><h3><span className="sec-n">2</span>全社展開のコスト試算</h3><span className="muted">STEPごとに 1件あたりACU −{settings.learnAcuPct}%・削減率 +{settings.learnReductionPts}pt（Skills・Memoryの蓄積）</span></div>
        <div className="scen-grid">
          {scenarios.map((s, i) => (
            <div key={s.id} className={`scen ${i === scenarios.length - 1 ? 'final' : ''}`} style={{ animationDelay: `${i * 90}ms` }}>
              <div className="scen-name">{s.name}<small>{s.t.depts}部署</small></div>
              <div className={`scen-plan ${s.t.plan}`}>{planLabel(s.t.plan)}</div>
              <div className="scen-row"><span>年間効果</span><b className="eff">{fmtYen(s.t.effectJpy * 12)}</b></div>
              <div className="scen-row"><span>Devin年間費用</span><b className="cst">{fmtYen(s.t.costJpy === null ? null : s.t.costJpy * 12)}</b></div>
              <div className="scen-row"><span>年間純効果</span><b>{fmtYen(s.t.netJpy === null ? null : s.t.netJpy * 12)}</b></div>
              <div className="scen-roi">ROI <b>{fmtPct(s.t.roi)}</b></div>
            </div>
          ))}
        </div>
        <BarChart data={scenarios.map(s => ({ name: s.name, effect: s.t.effectJpy * 12, cost: s.t.costJpy === null ? null : s.t.costJpy * 12, hl: false }))} />
      </section>

      <ImpactLadder t={selected} />

      <section className="card">
        <details>
          <summary><h3><span className="sec-n">⚙</span>前提を編集（件数・時間・削減率・ACU）</h3></summary>
          <p className="muted">数値は公開情報をもとにした仮置きです（WINTICKETの「36件中33件」は共同作成件数で、削減率ではありません）。実測値に置き換えてください。</p>
          <h4 className="sub-h">導入済み3部署</h4>
          <div className="table-wrap">
            <table className="data">
              <thead><tr><th>部署</th><th>ユースケース</th>{metricCols.map(c => <th key={c.k} className="r">{c.label}</th>)}</tr></thead>
              <tbody>
                {adoptedPairs.map(p => {
                  const m = metricsFor(p.dept, p.uc, overrides);
                  return (
                    <tr key={p.key}>
                      <td>{p.dept.name}</td>
                      <td>{ucById.get(p.uc)!.name}</td>
                      {metricCols.map(c => <td key={c.k} className="r"><Cell value={m[c.k]} step={c.step} onChange={v => setAdopted(p.key, { ...m, [c.k]: v })} /></td>)}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <h4 className="sub-h">展開先の基準値（× 部署の規模係数）</h4>
          <div className="table-wrap">
            <table className="data">
              <thead><tr><th>ユースケース</th>{metricCols.map(c => <th key={c.k} className="r">{c.label}</th>)}</tr></thead>
              <tbody>
                {useCases.map(u => {
                  const m = overrides.ref[u.id] ?? u.ref;
                  return (
                    <tr key={u.id}>
                      <td>{u.name}</td>
                      {metricCols.map(c => <td key={c.k} className="r"><Cell value={m[c.k]} step={c.step} onChange={v => setOverrides(o => ({ ...o, ref: { ...o.ref, [u.id as UseCaseId]: { ...m, [c.k]: v } } }))} /></td>)}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="scale-grid">
            {departments.filter(d => Object.values(d.uses).some(f => f?.fit !== 'adopted')).map(d => (
              <label key={d.id} className="scale-item">
                <span>{d.name}</span>
                <input className="num-in" type="number" min={0} step={0.1} value={overrides.scale[d.id] ?? d.scale}
                  onChange={e => setOverrides(o => ({ ...o, scale: { ...o.scale, [d.id]: Number(e.target.value) || 0 } }))} />
              </label>
            ))}
          </div>
        </details>
      </section>
    </div>
  );
}

function niceMax(v: number) {
  if (v <= 0) return 1;
  const p = Math.pow(10, Math.floor(Math.log10(v)));
  for (const m of [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]) if (m * p >= v) return m * p;
  return 10 * p;
}

function BarChart({ data }: { data: { name: string; effect: number; cost: number | null; hl: boolean }[] }) {
  const W = 760, H = 260, padL = 70, padB = 36, padT = 16;
  const max = niceMax(Math.max(...data.map(d => Math.max(d.effect, d.cost ?? 0))));
  const gw = (W - padL - 10) / data.length;
  const bw = Math.min(34, gw / 3);
  const y = (v: number) => padT + (H - padT - padB) * (1 - Math.max(0, v) / max);
  return (
    <div className="chart">
      <div className="chart-legend"><span><i className="sw effect" />年間効果額</span><span><i className="sw cost" />Devin年間費用</span></div>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="シナリオ別の年間効果と費用">
        <defs><linearGradient id="gEffect" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#22d3ee" /><stop offset="1" stopColor="#3d8bff" /></linearGradient></defs>
        {[0, 0.25, 0.5, 0.75, 1].map(f => (
          <g key={f}>
            <line x1={padL} x2={W - 10} y1={y(max * f)} y2={y(max * f)} className="grid" />
            <text x={padL - 8} y={y(max * f) + 4} className="axis" textAnchor="end">{fmtYen(max * f)}</text>
          </g>
        ))}
        {data.map((d, i) => {
          const cx = padL + gw * i + gw / 2;
          return (
            <g key={d.name}>
              {d.hl && <rect x={cx - gw / 2 + 4} y={padT - 6} width={gw - 8} height={H - padT - padB + 6} className="hl-bg" rx={6} />}
              <rect x={cx - bw - 2} y={y(d.effect)} width={bw} height={H - padB - y(d.effect)} className="bar effect" rx={3} />
              {d.cost !== null && <rect x={cx + 2} y={y(d.cost)} width={bw} height={H - padB - y(d.cost)} className="bar cost" rx={3} />}
              <text x={cx} y={H - padB + 18} className="axis strong" textAnchor="middle">{d.name}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

