import { useState } from 'react';
import { departments, domains, sources, useCases, type Department, type UseCaseId } from './data';
import { ucById } from './calc';

const fitLabel = { adopted: '導入済み', high: '適合度 高', mid: '適合度 中' } as const;

export function MatrixView({ active, onToggle, onNext }: { active: Set<string>; onToggle: (k: string, label: string) => void; onNext: () => void }) {
  const [sel, setSel] = useState<{ d: Department; u: UseCaseId } | null>({ d: departments[3], u: 'migration' });



  return (
    <div className="view">
      <div className="view-head">
        <div>
          <h2>どの部署が、どのユースケースを持っているか</h2>
          <p className="lead">緑が導入済み（公開事例）、青が展開できる部署です。セルを押すと根拠を確認できます。</p>
        </div>
        <button className="btn primary" onClick={onNext}>展開シミュレーションへ →</button>
      </div>


      <div className="toolbar">
        <div className="legend">
          <span><i className="dot adopted" />導入済み（公開事例）</span>
          <span><i className="dot high" />展開候補・適合度 高</span>
          <span><i className="dot mid" />展開候補・適合度 中</span>
          <span><i className="dot on" />展開中</span>
        </div>
      </div>

      <div className="split">
        <div className="matrix-wrap">
          <table className="matrix">
            <thead>
              <tr>
                <th className="sticky-col">部署</th>
                {useCases.map(u => (
                  <th key={u.id} className="uc-head">
                    <span className={`tag ${u.proven ? 'green' : 'blue'}`}>{u.proven ? '実績あり' : '新規提案'}</span>
                    <b>{u.name}</b>
                    <small>{u.origin}</small>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {domains.map(dm => {
                const ds = departments.filter(d => d.domain === dm.id);
                if (!ds.length) return null;
                return [
                  <tr key={dm.id} className="domain-row"><td colSpan={useCases.length + 1}>{dm.name}<small>{dm.desc}</small></td></tr>,
                  ...ds.map(d => {
                    const adopted = Object.values(d.uses).some(f => f?.fit === 'adopted');
                    return (
                      <tr key={d.id}>
                        <th className="sticky-col dept-cell">
                          <b>{d.name}</b>
                          <span className={`tag ${adopted ? 'green' : 'gray'}`}>{adopted ? '導入済み' : `Wave ${d.wave}`}</span>
                        </th>
                        {useCases.map(u => {
                          const f = d.uses[u.id];
                          if (!f) return <td key={u.id} className="cell empty">–</td>;
                          const key = `${d.id}:${u.id}`;
                          const on = active.has(key);
                          const isSel = sel?.d.id === d.id && sel.u === u.id;
                          return (
                            <td key={u.id} className="cell">
                              <button className={`chip ${f.fit} ${on ? 'on' : ''} ${isSel ? 'sel' : ''}`} onClick={() => setSel({ d, u: u.id })} title={f.reason}>
                                {f.fit === 'adopted' ? '● 導入済み' : f.fit === 'high' ? '◎ 高' : '○ 中'}
                                {on && f.fit !== 'adopted' && <span className="tick">展開中</span>}
                              </button>
                            </td>
                          );
                        })}
                      </tr>
                    );
                  }),
                ];
              })}
            </tbody>
          </table>
        </div>

        <aside className="panel">
          {sel ? <PairDetail d={sel.d} u={sel.u} active={active} onToggle={onToggle} /> : <p className="muted">セルを選択してください。</p>}
        </aside>
      </div>
      <p className="note">配置は公開情報からの仮説で、導入有無・優先順位の実績を示すものではありません。「未確認」は未導入を意味しません。</p>
    </div>
  );
}

export function PairDetail({ d, u, active, onToggle }: { d: Department; u: UseCaseId; active: Set<string>; onToggle: (k: string, label: string) => void }) {
  const f = d.uses[u]!;
  const uc = ucById.get(u)!;
  const key = `${d.id}:${u}`;
  const on = active.has(key);
  const src = f.source ? sources[f.source] : undefined;
  return (
    <div className="detail">
      <div className="detail-top">
        <span className={`tag ${f.fit === 'adopted' ? 'green' : f.fit === 'high' ? 'blue' : 'gray'}`}>{fitLabel[f.fit]}</span>
        <small>{d.company}</small>
      </div>
      <h3>{d.name}</h3>
      <div className="detail-uc">{uc.name}</div>
      <p>{f.reason}</p>
      <div className="detail-box"><span>任せる作業</span>{uc.desc}</div>
      {src && <a className="src" href={src.url} target="_blank" rel="noreferrer">出典：{src.label} ↗</a>}
      {f.fit === 'adopted' ? (
        <div className="detail-state">この部署のユースケース（展開元）</div>
      ) : (
        <button className={`btn ${on ? 'ghost' : 'primary'} block`} onClick={() => onToggle(key, `${d.name}に「${uc.name}」`)}>
          {on ? '展開を取り消す' : 'この部署に展開する'}
        </button>
      )}
    </div>
  );
}
