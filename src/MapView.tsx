import { useState } from 'react';
import { allPairs, departments, domains, waves, type UseCaseId } from './data';
import { fmtNum, fmtYen, metricsFor, pairMonthly, presetKeys, ucById, type Overrides, type Settings } from './calc';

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

export function MapView({ active, flash, narration, settings, overrides, onToggle, onApply, onNext }: Props) {
  const [selId, setSelId] = useState('tapple');
  const sel = departments.find(d => d.id === selId)!;

  const currentWave = [3, 2, 1, 0].find(w => [...presetKeys(w)].every(k => active.has(k))) ?? 0;

  const stepNext = () => {
    const p = order.find(x => !active.has(x.key));
    if (!p) return;
    const next = new Set(active); next.add(p.key);
    setSelId(p.dept.id);
    onApply(next, `${p.dept.name}に「${ucById.get(p.uc)!.name}」を展開`);
  };

  const applyWave = (w: number) => {
    const wv = waves[w];
    onApply(new Set(presetKeys(w)), w === 0 ? '導入済み3部署の状態に戻しました' : `${wv.name}「${wv.label}」を適用`);
  };

  return (
    <div className="view">
      <div className="view-head">
        <div>
          <h2>ボタンを押して、グループ全体への展開を確かめる</h2>
          <p className="lead">Waveを選ぶか、1件ずつ展開してください。部署を押すと個別にユースケースを追加できます。上部の効果額がその場で変わります。</p>
        </div>
        <button className="btn primary" onClick={onNext}>投資対効果へ →</button>
      </div>

      <div className="wave-bar">
        {waves.map(w => (
          <button key={w.id} className={`wave ${currentWave >= w.id ? 'done' : ''} ${currentWave === w.id ? 'cur' : ''}`} onClick={() => applyWave(w.id)}>
            <span className="wave-n">{w.name}{w.id > 0 && <small>{w.start}か月目〜</small>}</span>
            <b>{w.label}</b>
            <small>{w.desc}</small>
          </button>
        ))}
        <div className="wave-actions">
          <button className="btn primary" onClick={stepNext} disabled={order.every(x => active.has(x.key))}>次の1件を展開 ▶</button>
          <button className="btn ghost" onClick={() => applyWave(0)}>リセット</button>
        </div>
      </div>

      <div className="narration" aria-live="polite">{narration || '展開すると、ここに追加された効果が表示されます。'}</div>

      <div className="split">
        <div className="map">
          {domains.map(dm => (
            <div className="lane" key={dm.id}>
              <div className="lane-head"><b>{dm.name}</b><small>{dm.desc}</small></div>
              {departments.filter(d => d.domain === dm.id).map(d => {
                const keys = (Object.keys(d.uses) as UseCaseId[]).map(u => `${d.id}:${u}`);
                const onCount = keys.filter(k => active.has(k)).length;
                const adopted = Object.values(d.uses).some(f => f?.fit === 'adopted');
                const isFlash = keys.some(k => flash.has(k));
                const state = adopted ? 'adopted' : onCount ? 'deployed' : 'idle';
                return (
                  <button key={d.id} className={`dept ${state} ${selId === d.id ? 'sel' : ''} ${isFlash ? 'flash' : ''}`} onClick={() => setSelId(d.id)}>
                    <div className="dept-top">
                      <b>{d.name}</b>
                      <span className="dept-state">{adopted ? '導入済み' : onCount ? '展開中' : `Wave ${d.wave}`}</span>
                    </div>
                    <div className="pills">
                      {(Object.keys(d.uses) as UseCaseId[]).map(u => {
                        const k = `${d.id}:${u}`;
                        const f = d.uses[u]!;
                        return <span key={u} className={`pill ${active.has(k) ? 'on' : ''} ${f.fit}`}>{ucById.get(u)!.name}</span>;
                      })}
                    </div>
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        <aside className="panel">
          <div className="detail">
            <div className="detail-top"><small>{sel.company}</small></div>
            <h3>{sel.name}</h3>
            <p>{sel.summary}</p>
            <div className="uc-list">
              {(Object.keys(sel.uses) as UseCaseId[]).map(u => {
                const f = sel.uses[u]!;
                const uc = ucById.get(u)!;
                const k = `${sel.id}:${u}`;
                const on = active.has(k);
                const m = metricsFor(sel, u, overrides);
                const pm = pairMonthly(m);
                return (
                  <div key={u} className={`uc-item ${on ? 'on' : ''}`}>
                    <div className="uc-item-top">
                      <b>{uc.name}</b>
                      <span className={`tag ${f.fit === 'adopted' ? 'green' : f.fit === 'high' ? 'blue' : 'gray'}`}>{f.fit === 'adopted' ? '導入済み' : f.fit === 'high' ? '適合度 高' : '適合度 中'}</span>
                    </div>
                    <small>{f.reason}</small>
                    <div className="uc-item-num">
                      月{fmtNum(m.volume)}{uc.unit} × {m.hours}h × 削減{m.reduction}% = <b>{fmtNum(pm.saved)}時間/月</b>（{fmtYen(pm.saved * settings.hourlyJpy)}）
                    </div>
                    {f.fit !== 'adopted' && (
                      <button className={`btn small ${on ? 'ghost' : 'primary'}`} onClick={() => onToggle(k, `${sel.name}に「${uc.name}」`)}>
                        {on ? '取り消す' : '展開する'}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
            <p className="note">件数・削減率は仮置き。「投資対効果」タブで編集できます。</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
