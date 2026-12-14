import { fmtNum, fmtYen, pricingReady, type Settings, type Totals } from './calc';

interface Props {
  t: Totals;
  settings: Settings;
  openSettings: () => void;
}

export function ImpactLadder({ t, settings, openSettings }: Props) {
  const ready = pricingReady(settings);
  const effect = t.effectJpy * 12;
  const cost = t.costJpy === null ? null : t.costJpy * 12;
  const gap = cost === null ? null : cost - effect;
  const perDept = t.depts ? t.netHours / t.depts : 0;

  return (
    <section className="card impact">
      <div className="card-head">
        <div>
          <h3><span className="sec-n">★</span>利用量ではなく、事業インパクトで測る</h3>
          <p className="muted small-lead">Devinの評価はセッション数やACUの多さではなく、最終的にP&Lへのインパクトで行います。値は「展開シミュレーション」で選んだ状態に連動します。</p>
        </div>
      </div>

      <div className="ladder">
        <div className="lstep s1">
          <div className="lstep-n">01 · 利用量</div>
          <h4>定着度</h4>
          <p>日々のエンジニアリング業務でDevinが使われている</p>
          <div className="lstep-v"><b>{t.depts}</b>部署 / <b>{t.pairs}</b>ユースケース</div>
          <div className="lstep-v"><b>{fmtNum(t.acu)}</b> ACU/月</div>
          <div className="lstep-k">指標：セッション数・ACU</div>
        </div>
        <div className="lstep s2">
          <div className="lstep-n">02 · アウトプット</div>
          <h4>スループット</h4>
          <p>完了した成果物を件数で数える</p>
          <div className="lstep-v"><b>{fmtNum(t.tasks)}</b>件/月</div>
          <div className="lstep-v"><b>{t.tasks ? fmtNum(t.acu / t.tasks, 1) : '—'}</b> ACU/件</div>
          <div className="lstep-k">指標：マージされたPR・ACU/PR・ストーリーポイント</div>
        </div>
        <div className="lstep s3">
          <div className="lstep-n">03 · 時間</div>
          <h4>生産的な時間</h4>
          <p>削減された時間を、エンジニアが使える時間に換算する</p>
          <div className="lstep-v"><b>{fmtNum(t.netHours)}</b>時間/月（純）</div>
          <div className="lstep-v"><b>{fmtNum(perDept)}</b>時間/部署・月</div>
          <div className="lstep-k">指標：チームあたりの創出時間</div>
        </div>
        <div className="lstep s4">
          <div className="lstep-n">04 · 金額</div>
          <h4>P&Lインパクト</h4>
          <div className="lstep-v big"><b>{fmtYen(effect)}</b>/年（時間換算）</div>
          <div className="pl">
            <div className="pl-h">トップライン（例）</div>
            <ul>
              <li>機能・施策のリリース前倒しで売上を早期化（ABEMA・ゲームのイベント施策など）</li>
              <li>プロダクト改善によるコンバージョン向上（広告・マッチングなど）</li>
            </ul>
            <div className="pl-h">ボトムライン（例）</div>
            <ul>
              <li>外部委託の開発工数をAIエンジニアリングで吸収</li>
              <li>移行を速めて、重複するSaaS・旧基盤を統合</li>
            </ul>
          </div>
          <div className="lstep-k">金額化しているのは時間換算分のみ。トップライン・ボトムラインは議論用の例です</div>
        </div>
      </div>

      <div className="guarantee">
        <div className="g-amt">$10M</div>
        <div className="g-body">
          <div className="g-title">AI生産性保証：Devinの提供価値が支払額を下回った場合、差額はCognitionが負担します</div>
          <div className="g-sub">生産的なエンジニアリング時間を基準に算定。対象となるエンタープライズ契約が条件です。</div>
        </div>
        <div className="g-check">
          {ready && cost !== null ? (
            <>
              <div className="g-row"><span>年間の提供価値</span><b>{fmtYen(effect)}</b></div>
              <div className="g-row"><span>年間の支払額</span><b>{fmtYen(cost)}</b></div>
              <div className={`g-res ${gap! > 0 ? 'under' : 'over'}`}>
                {gap! > 0 ? `価値が支払額を${fmtYen(gap)}下回る → 保証の対象範囲` : `価値が支払額を${fmtYen(-gap!)}上回る`}
              </div>
            </>
          ) : (
            <button className="btn small" onClick={openSettings}>料金を入れて判定する</button>
          )}
        </div>
      </div>
    </section>
  );
}
