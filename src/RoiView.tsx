import { useMemo } from 'react';
import { ImpactLadder } from './ImpactLadder';
import { allPairs, departments, useCases, waves, type Metrics, type UseCaseId } from './data';
import { fmtNum, fmtPct, fmtYen, metricsFor, monthlySeries, pairMonthly, presetKeys, pricingReady, totals, ucById, type Overrides, type Settings, type Totals } from './calc';

interface Props {
  active: Set<string>;
  settings: Settings;
  overrides: Overrides;
  setAdopted: (key: string, m: Metrics) => void;
  setOverrides: (f: (o: Overrides) => Overrides) => void;
  openSettings: () => void;
  onApply: (next: Set<string>, message?: string) => void;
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

export function RoiView({ active, settings, overrides, setAdopted, setOverrides, openSettings, onApply }: Props) {
  const ready = pricingReady(settings);
  const adoptedPairs = allPairs.filter(p => p.wave === 0);
  const current = useMemo(() => totals(presetKeys(0), settings, overrides), [settings, overrides]);

  const scenarios = useMemo(() => [
    ...waves.map(w => ({ id: `w${w.id}`, name: w.id === 0 ? '現状' : `〜${w.name}`, label: w.label, keys: presetKeys(w.id), wave: w.id })),
    { id: 'sel', name: '現在の選択', label: '展開シミュレーションの状態', keys: active, wave: -1 },
  ].map(s => ({ ...s, t: totals(s.keys, settings, overrides) })), [active, settings, overrides]);

  const selected = useMemo(() => totals(active, settings, overrides), [active, settings, overrides]);
  const series = useMemo(() => monthlySeries(active, settings, overrides), [active, settings, overrides]);

  return (
    <div className="view">
      <div className="view-head">
        <div>
          <h2>投資対効果：3部署の効果から全社展開を試算する</h2>
          <p className="lead">導入済み3部署の効果を算定し、その単位効果を展開先に当てはめて、Devinの費用と比較します。数値は画面上で編集できます。</p>
        </div>
      </div>

      {!ready && (
        <div className="banner">
          <span>Devinの料金前提が未入力のため、費用・ROIは「—」で表示しています。</span>
          <button className="btn primary small" onClick={openSettings}>料金を入力する</button>
        </div>
      )}

      <ImpactLadder t={selected} settings={settings} openSettings={openSettings} />

      <section className="card">
        <div className="card-head">
          <h3><span className="sec-n">A</span>導入済み3部署の効果（現状）</h3>
          <div className="mini-kpis">
            <span>月間 <b>{fmtNum(current.netHours)}時間</b>（純）</span>
            <span>年間効果 <b>{fmtYen(current.effectJpy * 12)}</b></span>
            <span>年間費用 <b>{fmtYen(current.costJpy === null ? null : current.costJpy * 12)}</b></span>
            <span>ROI <b>{fmtPct(current.roi)}</b></span>
          </div>
        </div>
        <div className="table-wrap">
          <table className="data">
            <thead>
              <tr><th>部署</th><th>ユースケース</th>{metricCols.map(c => <th key={c.k} className="r">{c.label}</th>)}<th className="r">削減時間/月</th><th className="r">効果額/月</th><th className="r">利用量/月</th></tr>
            </thead>
            <tbody>
              {adoptedPairs.map(p => {
                const m = metricsFor(p.dept, p.uc, overrides);
                const pm = pairMonthly(m);
                return (
                  <tr key={p.key}>
                    <td>{p.dept.name}</td>
                    <td>{ucById.get(p.uc)!.name}</td>
                    {metricCols.map(c => <td key={c.k} className="r"><Cell value={m[c.k]} step={c.step} onChange={v => setAdopted(p.key, { ...m, [c.k]: v })} /></td>)}
                    <td className="r num">{fmtNum(pm.saved, 1)}h</td>
                    <td className="r num">{fmtYen(pm.saved * settings.hourlyJpy)}</td>
                    <td className="r num">{fmtNum(pm.acu)} ACU</td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot>
              <tr>
                <td colSpan={6}>合計（レビュー・運用の追加工数 {fmtNum(current.overheadHours)}h/月 を差し引き後）</td>
                <td className="r num">{fmtNum(current.netHours, 1)}h</td>
                <td className="r num">{fmtYen(current.effectJpy)}</td>
                <td className="r num">{fmtNum(current.acu)} ACU</td>
              </tr>
            </tfoot>
          </table>
        </div>
        <p className="note">件数・時間・削減率は仮置きです。公開記事は工数削減率を示していません（WINTICKETの「36件中33件」は共同作成件数）。お客様の実測値に置き換えてください。</p>
      </section>

      <section className="card">
        <div className="card-head"><h3><span className="sec-n">B</span>全社展開のコスト試算（定常月ベース）</h3></div>
        <div className="table-wrap">
          <table className="data scen">
            <thead>
              <tr><th></th>{scenarios.map(s => <th key={s.id} className={`r ${s.id === 'sel' ? 'hl' : ''}`}><b>{s.name}</b><small>{s.label}</small></th>)}</tr>
            </thead>
            <tbody>
              <ScenRow label="展開部署" sc={scenarios} f={t => `${t.depts}部署`} />
              <ScenRow label="ユースケース" sc={scenarios} f={t => `${t.pairs}件`} />
              <ScenRow label="月間の削減時間（純）" sc={scenarios} f={t => `${fmtNum(t.netHours)}h`} />
              <ScenRow label="年間効果額" sc={scenarios} f={t => fmtYen(t.effectJpy * 12)} strong />
              <ScenRow label="Devin利用量/月" sc={scenarios} f={t => `${fmtNum(t.acu)} ACU`} />
              <ScenRow label="Devin年間費用" sc={scenarios} f={t => fmtYen(t.costJpy === null ? null : t.costJpy * 12)} strong />
              <ScenRow label="年間純効果" sc={scenarios} f={t => fmtYen(t.netJpy === null ? null : t.netJpy * 12)} strong />
              <ScenRow label="ROI" sc={scenarios} f={t => fmtPct(t.roi)} />
              <ScenRow label="費用1円あたりの効果" sc={scenarios} f={t => (t.costJpy ? `${fmtNum(t.effectJpy / t.costJpy, 1)}倍` : '—')} />
              <tr>
                <td></td>
                {scenarios.map(s => (
                  <td key={s.id} className="r">
                    {s.wave >= 0 && <button className="btn small ghost" onClick={() => onApply(new Set(s.keys), `シナリオ「${s.name}」を適用`)}>適用</button>}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
        <BarChart data={scenarios.map(s => ({ name: s.name, effect: s.t.effectJpy * 12, cost: s.t.costJpy === null ? null : s.t.costJpy * 12, hl: s.id === 'sel' }))} />
      </section>

      <section className="card">
        <div className="card-head">
          <h3><span className="sec-n">C</span>12か月の推移（現在の選択・立ち上がり込み）</h3>
          <div className="mini-kpis">
            <span>12か月累計の効果 <b>{fmtYen(series[11].cumEffect)}</b></span>
            <span>累計費用 <b>{ready ? fmtYen(series[11].cumCost) : '—'}</b></span>
            <span>累計純効果 <b>{ready ? fmtYen(series[11].cumEffect - series[11].cumCost) : '—'}</b></span>
          </div>
        </div>
        <LineChart series={series} ready={ready} />
        <p className="note">Wave 1は1か月目、Wave 2は4か月目、Wave 3は7か月目に開始。各ユースケースは開始から4か月で効果100%に達する前提（25%→50%→75%→100%）。</p>
      </section>

      <section className="card">
        <details>
          <summary><h3><span className="sec-n">D</span>展開先の前提（ユースケースの基準値・部署の規模係数）</h3></summary>
          <p className="muted">展開先の効果 ＝ ユースケースの基準値 × 部署の規模係数。導入済み部署の値を参考に仮置きしています。</p>
          <div className="table-wrap">
            <table className="data">
              <thead><tr><th>ユースケース</th>{metricCols.map(c => <th key={c.k} className="r">{c.label}</th>)}<th className="r">削減時間/月</th></tr></thead>
              <tbody>
                {useCases.map(u => {
                  const m = overrides.ref[u.id] ?? u.ref;
                  return (
                    <tr key={u.id}>
                      <td>{u.name}</td>
                      {metricCols.map(c => <td key={c.k} className="r"><Cell value={m[c.k]} step={c.step} onChange={v => setOverrides(o => ({ ...o, ref: { ...o.ref, [u.id as UseCaseId]: { ...m, [c.k]: v } } }))} /></td>)}
                      <td className="r num">{fmtNum(pairMonthly(m).saved, 1)}h</td>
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

function ScenRow({ label, sc, f, strong }: { label: string; sc: { id: string; t: Totals }[]; f: (t: Totals) => string; strong?: boolean }) {
  return (
    <tr className={strong ? 'strong' : ''}>
      <td>{label}</td>
      {sc.map(s => <td key={s.id} className={`r num ${s.id === 'sel' ? 'hl' : ''}`}>{f(s.t)}</td>)}
    </tr>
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

function LineChart({ series, ready }: { series: { month: number; cumEffect: number; cumCost: number }[]; ready: boolean }) {
  const W = 760, H = 260, padL = 70, padB = 30, padT = 16, padR = 14;
  const max = niceMax(Math.max(...series.map(s => Math.max(s.cumEffect, ready ? s.cumCost : 0))));
  const x = (m: number) => padL + ((W - padL - padR) * (m - 1)) / 11;
  const y = (v: number) => padT + (H - padT - padB) * (1 - Math.max(0, v) / max);
  const path = (k: 'cumEffect' | 'cumCost') => series.map((s, i) => `${i ? 'L' : 'M'}${x(s.month)},${y(s[k])}`).join(' ');
  return (
    <div className="chart">
      <div className="chart-legend"><span><i className="sw effect" />累計効果額</span>{ready && <span><i className="sw cost" />累計Devin費用</span>}</div>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="12か月の累計効果と費用">
        {[0, 0.25, 0.5, 0.75, 1].map(f => (
          <g key={f}>
            <line x1={padL} x2={W - padR} y1={y(max * f)} y2={y(max * f)} className="grid" />
            <text x={padL - 8} y={y(max * f) + 4} className="axis" textAnchor="end">{fmtYen(max * f)}</text>
          </g>
        ))}
        {waves.slice(1).map(w => (
          <g key={w.id}>
            <line x1={x(w.start)} x2={x(w.start)} y1={padT} y2={H - padB} className="marker" />
            <text x={x(w.start) + 4} y={padT + 10} className="axis">{w.name}</text>
          </g>
        ))}
        {series.map(s => <text key={s.month} x={x(s.month)} y={H - padB + 18} className="axis" textAnchor="middle">{s.month}月目</text>)}
        <path d={path('cumEffect')} className="line effect" />
        {ready && <path d={path('cumCost')} className="line cost" />}
        {series.map(s => <circle key={s.month} cx={x(s.month)} cy={y(s.cumEffect)} r={3} className="pt effect" />)}
      </svg>
    </div>
  );
}
