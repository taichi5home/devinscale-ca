import { fmtNum, fmtYen, type Totals } from './calc';

export function ImpactLadder({ t }: { t: Totals }) {
  const effect = t.effectJpy * 12;
  const cost = t.costJpy === null ? null : t.costJpy * 12;
  const gap = cost === null ? null : effect - cost;
  const steps = [
    { n: '01', k: '利用量', v: `${fmtNum(t.acu)}`, u: 'ACU/月', m: 'セッション・ACU' },
    { n: '02', k: 'アウトプット', v: `${fmtNum(t.tasks)}`, u: '件/月', m: 'マージPR・ACU/件' },
    { n: '03', k: '生産的な時間', v: `${fmtNum(t.netHours)}`, u: '時間/月', m: 'チームあたり創出時間' },
    { n: '04', k: 'P&Lインパクト', v: fmtYen(effect), u: '/年', m: '売上前倒し・外部委託の吸収など' },
  ];
  return (
    <section className="card impact">
      <div className="card-head">
        <h3><span className="sec-n">3</span>利用量ではなく、事業インパクトで測る</h3>
      </div>
      <div className="ladder">
        {steps.map((s, i) => (
          <div key={s.n} className={`lstep s${i + 1}`} style={{ animationDelay: `${i * 120}ms` }}>
            <div className="lstep-n">{s.n} · {s.k}</div>
            <div className="lstep-v"><b>{s.v}</b>{s.u}</div>
            <div className="lstep-k">{s.m}</div>
          </div>
        ))}
      </div>
      <div className="guarantee">
        <div className="g-amt">$10M</div>
        <div className="g-body">
          <div className="g-title">AI生産性保証：提供価値が支払額を下回れば、差額はCognitionが負担</div>
          <div className="g-sub">生産的なエンジニアリング時間で算定。対象のエンタープライズ契約が条件。</div>
        </div>
        {gap !== null && (
          <div className={`g-res ${gap >= 0 ? 'over' : 'under'}`}>
            {gap >= 0 ? `価値が支払額を ${fmtYen(gap)}/年 上回る` : `不足 ${fmtYen(-gap)}/年 → 保証の対象範囲`}
          </div>
        )}
      </div>
    </section>
  );
}
