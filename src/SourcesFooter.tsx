import { sources } from './data';

export function SourcesFooter({ sessionUrl }: { sessionUrl: string }) {
  return (
    <footer className="footer">
      <details>
        <summary>出典・資料の読み方</summary>
        <p>組織・事例は提供資料（公開情報版 組織マップ／CTOディスカッション資料）と、その参照記事に基づきます。展開候補・適合度・件数・削減率・時間単価は提案用の仮置きで、実績値ではありません。公開記事は工数削減率や契約規模を示していません。</p>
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
