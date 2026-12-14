import { sources } from './data';

export function SourcesFooter({ sessionUrl }: { sessionUrl: string }) {
  return (
    <footer className="footer">
      <details>
        <summary>出典・資料の読み方</summary>
        <p>組織・事例は提供資料（公開情報版 組織マップ／CTOディスカッション資料）と、その参照記事に基づきます。展開候補・適合度・件数・削減率・時間単価は提案用の仮置きで、実績値ではありません。公開記事は工数削減率や契約規模を示していません。Devinの料金は、現状〜STEP 1をTeamsプラン（$80/月・部署、公開価格）、STEP 2以降をEnterprise契約（最低年額4,000万円弱を想定）としています。利用量の換算（$2.00/ACU）は旧Teamプランの公開単価の仮置きで、Enterpriseの実際の条件は契約ごとに決まります。</p>
        <ul className="src-list">
          {Object.values(sources).map(s => <li key={s.url}><a href={s.url} target="_blank" rel="noreferrer">{s.label}</a></li>)}
        </ul>
      </details>
      <div className="footer-line">
        <span>モック提案用シミュレーター｜入力値はこのブラウザにのみ保存されます</span>
        <a href={sessionUrl} target="_blank" rel="noreferrer">変更を依頼する</a>
      </div>
    </footer>
  );
}
