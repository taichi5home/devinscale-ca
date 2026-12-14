import { useEffect, useMemo, useState } from 'react';
import { allPairs, departments, domains, waves, type Department, type UseCaseId } from './data';
import { fmtNum, fmtPct, fmtYen, metricsFor, pairMonthly, planLabel, presetKeys, totals, ucById, type Overrides, type Settings } from './calc';
import { deptOrg, intel, orgNodes, type OrgNode } from './orgData';

interface Props {
  active: Set<string>;
  flash: Set<string>;
  narration: string;
  settings: Settings;
  overrides: Overrides;
  onToggle: (k: string, label: string) => void;
  onApply: (next: Set<string>, message?: string) => void;
  onNext: () => void;
}

const order = [...allPairs].sort((a, b) => a.wave - b.wave || departments.indexOf(a.dept) - departments.indexOf(b.dept));
const deptByOrg = new Map(Object.entries(deptOrg).map(([d, o]) => [o, departments.find(x => x.id === d)!]));
const tiles = orgNodes.filter(n => n.domain === 'hq' || n.parent === null);
const pairKeys = (d: Department) => (Object.keys(d.uses) as UseCaseId[]).map(u => `${d.id}:${u}`);

export function MapView({ active, flash, narration, settings, overrides, onToggle, onApply, onNext }: Props) {
  const [selOrg, setSelOrg] = useState('tapple');
  const [playing, setPlaying] = useState(false);
  const node = orgNodes.find(n => n.id === selOrg)!;
  const stepT = useMemo(() => waves.map(w => totals(presetKeys(w.id), settings, overrides)), [settings, overrides]);
  const stepRoi = stepT.map(t => t.roi);
  const dept = deptByOrg.get(selOrg);

  const currentWave = [3, 2, 1, 0].find(w => [...presetKeys(w)].every(k => active.has(k))) ?? 0;
  const done = order.every(x => active.has(x.key));
  const litDepts = departments.filter(d => pairKeys(d).some(k => active.has(k))).length;

  const stepNext = () => {
    const p = order.find(x => !active.has(x.key));
    if (!p) return false;
    const next = new Set(active); next.add(p.key);
    setSelOrg(deptOrg[p.dept.id]);
    onApply(next, `${p.dept.name}に「${ucById.get(p.uc)!.name}」を展開`);
    return true;
  };

  useEffect(() => {
    if (!playing) return;
    const id = window.setTimeout(() => { if (!stepNext()) setPlaying(false); }, 650);
    return () => window.clearTimeout(id);
  });

  const applyWave = (w: number) => {
    setPlaying(false);
    const wv = waves[w];
    onApply(new Set(presetKeys(w)), w === 0 ? '導入済み3部署の状態に戻しました' : `${wv.name}「${wv.label}」を適用`);
  };

  const stateOf = (n: OrgNode) => {
    const d = deptByOrg.get(n.id);
    if (!d) return { cls: 'other', label: '' };
    const keys = pairKeys(d);
    const adopted = Object.values(d.uses).some(f => f?.fit === 'adopted');
    const on = keys.some(k => active.has(k));
    const fl = keys.some(k => flash.has(k));
    return { cls: `${adopted ? 'adopted' : on ? 'deployed' : 'cand'}${fl ? ' flash' : ''}`, label: adopted ? '導入済み' : on ? '展開中' : `S${d.wave}` };
  };

  return (
    <div className="view">
      <div className="view-head">
        <div>
          <h2>グループ全体に、Devinを広げていく</h2>
          <p className="lead">組織マップ（公開情報）上で展開します。STEPを押すか「自動で全社展開」を押すと、上部の効果額と費用がその場で変わります。</p>
        </div>
        <button className="btn primary" onClick={onNext}>投資対効果へ →</button>
      </div>

      <div className="stairs">
        <button className={`now ${currentWave === 0 ? 'cur' : ''}`} onClick={() => applyWave(0)}>
          <small>現状 · {waves[0].period}</small><b>導入済み3部署</b>
          <span className="stair-roi">ROI <b>{fmtPct(stepRoi[0])}</b></span>
          <span className={`stair-plan ${stepT[0].plan}`}>{planLabel(stepT[0].plan)}｜年{fmtYen((stepT[0].costJpy ?? 0) * 12)}</span>
        </button>
        {waves.slice(1).map(w => (
          <button key={w.id} className={`stair st${w.id} ${currentWave >= w.id ? 'done' : ''} ${currentWave === w.id ? 'cur' : ''}`} onClick={() => applyWave(w.id)}>
            <span className="stair-n">{w.name}｜{w.label}（{w.period}）</span>
            <span className="stair-roi">ROI <b>{fmtPct(stepRoi[w.id])}</b></span>
            <b className="stair-t">{w.title}</b>
            <ul>{w.items.map(i => <li key={i}>{i}</li>)}</ul>
            {w.base && <span className="stair-base">{w.base}</span>}
            <span className={`stair-plan ${stepT[w.id].plan}`}>{stepT[w.id].plan !== stepT[w.id - 1].plan && '切替 → '}{planLabel(stepT[w.id].plan)}｜Devin費用 年{fmtYen((stepT[w.id].costJpy ?? 0) * 12)}</span>
          </button>
        ))}
        <div className="wave-actions">
          <button className={`btn primary play ${playing ? 'on' : ''}`} onClick={() => { if (done) applyWave(0); setPlaying(p => !p); }}>
            {playing ? '■ 停止' : '▶ 自動で全社展開'}
          </button>
          <button className="btn ghost" onClick={stepNext} disabled={done}>次の1件 ›</button>
        </div>
      </div>
      <p className="fde">最初の1テーマで効果を確かめつつ、STEP 2・3まで見据えた全体像を先に合意。各段階にはFDEが伴走します。<span>現在のTeamsプランで型を確かめ、STEP {settings.enterpriseStep}からEnterprise契約（最低 年{fmtYen(settings.enterpriseMinYearJpy)}）に切り替え。STEPを進むごとにSkills・Memoryがたまり、1件あたりACU −{settings.learnAcuPct}%・削減率 +{settings.learnReductionPts}pt（前提で変更可）</span></p>

      <div className="coverage">
        <div className="cov-text"><b>{litDepts}</b> / {departments.length} 部署で稼働<span>（{allPairs.filter(p => active.has(p.key)).length} / {allPairs.length} ユースケース）</span></div>
        <div className="cov-bar"><i style={{ width: `${(litDepts / departments.length) * 100}%` }} /></div>
        <div className="narration" key={narration} aria-live="polite">{narration || '展開すると、ここに追加された効果が表示されます。'}</div>
      </div>

      <div className="split">
        <div className="map">
          {domains.map(dm => (
            <div className="lane" key={dm.id}>
              <div className="lane-head"><b>{dm.name}</b><small>{tiles.filter(n => n.domain === dm.id).length}組織</small></div>
              <div className="tiles">
                {tiles.filter(n => n.domain === dm.id).map(n => {
                  const st = stateOf(n);
                  return (
                    <button key={n.id} className={`tile ${st.cls} ${selOrg === n.id ? 'sel' : ''}`} onClick={() => setSelOrg(n.id)} title={n.desc}>
                      <span>{n.name.replace(/^株式会社\s?|株式会社$/g, '')}</span>
                      {st.label && <em>{st.label}</em>}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
          <div className="map-legend">
            <span><i className="dot adopted" />導入済み</span><span><i className="dot on" />展開中</span><span><i className="dot high" />展開候補</span><span><i className="dot mid" />その他のグループ組織</span>
          </div>
        </div>

        <aside className="panel">
          <div className="detail" key={selOrg}>
            <div className="detail-top"><small>{node.parent ?? (dept?.company || 'グループ会社')}</small></div>
            <h3>{node.name}</h3>
            {node.desc && <p>{node.desc}</p>}
            {dept ? (
              <div className="uc-list">
                {(Object.keys(dept.uses) as UseCaseId[]).map(u => {
                  const f = dept.uses[u]!;
                  const uc = ucById.get(u)!;
                  const k = `${dept.id}:${u}`;
                  const on = active.has(k);
                  const pm = pairMonthly(metricsFor(dept, u, overrides));
                  return (
                    <div key={u} className={`uc-item ${on ? 'on' : ''}`}>
                      <div className="uc-item-top">
                        <b>{uc.name}</b>
                        <span className={`tag ${f.fit === 'adopted' ? 'green' : f.fit === 'high' ? 'blue' : 'gray'}`}>{f.fit === 'adopted' ? '導入済み' : f.fit === 'high' ? '適合度 高' : '適合度 中'}</span>
                      </div>
                      <div className="uc-item-num"><b>{fmtNum(pm.saved)}時間/月</b>（{fmtYen(pm.saved * settings.hourlyJpy * 12)}/年）</div>
                      {f.fit !== 'adopted' && (
                        <button className={`btn small ${on ? 'ghost' : 'primary'}`} onClick={() => onToggle(k, `${dept.name}に「${uc.name}」`)}>
                          {on ? '取り消す' : '展開する'}
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="detail-box"><span>展開の余地</span>公開情報では開発体制を確認できていません。ヒアリング後に展開候補として追加できます。</div>
            )}
            {intel.filter(x => x.org === selOrg).map(x => (
              <div key={x.area} className="intel">
                <span>公開情報｜{x.area}</span>
                <p>{x.bottleneck}</p>
                {x.sources.map(([l, u]) => <a key={u} className="src" href={u} target="_blank" rel="noreferrer">{l} ↗</a>)}
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
