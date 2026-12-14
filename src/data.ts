export type UseCaseId = 'alert' | 'spec' | 'analysis' | 'review' | 'security' | 'migration' | 'e2e' | 'ci';
export type Fit = 'adopted' | 'high' | 'mid';
export type DomainId = 'hq' | 'media' | 'ad' | 'game' | 'other';

export interface Metrics {
  volume: number; // 件/月
  hours: number; // 従来の人手時間 h/件
  reduction: number; // 削減率 %
  acu: number; // 1件あたりの Devin 利用量（ACU）
}

export interface Source { label: string; url: string }

export interface UseCase {
  id: UseCaseId;
  name: string;
  short: string;
  proven: boolean;
  origin: string;
  desc: string;
  unit: string;
  ref: Metrics;
}

export interface Fitting { fit: Fit; reason: string; source?: string; metrics?: Metrics; step?: 1 | 2 | 3 }

export interface Department {
  id: string;
  name: string;
  company: string;
  domain: DomainId;
  wave: 2 | 3; // 展開候補が入るSTEP
  scale: number;
  summary: string;
  uses: Partial<Record<UseCaseId, Fitting>>;
}

export const sources: Record<string, Source> = {
  teams: { label: 'Devin Docs｜セルフサービスプラン（Teams $80/月）', url: 'https://docs.devin.ai/ja/admin/billing/self-serve' },
  pricing: { label: 'TechCrunch（2025年4月）｜Devin 旧Teamプラン $2.00/ACU', url: 'https://techcrunch.com/2025/04/03/devin-the-viral-coding-ai-agent-gets-a-new-pay-as-you-go-plan/' },
  enterprise: { label: 'Devin Docs｜Enterprise は契約（Order Form）単価のACU課金', url: 'https://docs.devin.ai/admin/billing/enterprise' },
  fx: { label: 'ドル円 2026年12月（12/14時点 約161円）', url: 'https://hiro-fx.com/tools-kx52/archive/2026/12/' },
  winticket: { label: 'Developers Blog｜WINTICKETのアラート対応自動化', url: 'https://developers.cyberagent.co.jp/blog/archives/65832/' },
  review: { label: 'AIオペレーション室｜Devin × GitHub Actions', url: 'https://note.com/ca_ai_ope/n/n0894f6d4b75e' },
  manga: { label: 'Developers Blog｜WinTicket × タップル × SGEマンガ事業部', url: 'https://developers.cyberagent.co.jp/blog/archives/58450/' },
  tapple: { label: 'Developers Blog｜タップルのマイクロサービス移行', url: 'https://developers.cyberagent.co.jp/blog/archives/64043/' },
  mgdx: { label: 'Developers Blog｜MG-DXのE2Eテスト（mabl）', url: 'https://developers.cyberagent.co.jp/blog/archives/61210/' },
  core: { label: 'SGE｜SGEコア技術本部（Unity共通基盤・OCTO）', url: 'https://creator.game.cyberagent.co.jp/archives/11858' },
  ameba: { label: 'Developers Blog｜Amebaブログのレガシー移行', url: 'https://developers.cyberagent.co.jp/blog/archives/66932/' },
  abemaCi: { label: 'Developers Blog｜ABEMAのCIガードレール', url: 'https://developers.cyberagent.co.jp/blog/archives/67804/' },
  abemaIncident: { label: 'ABEMAヘルプ｜表示障害の告知', url: 'https://help.abema.tv/hc/ja/articles/58832117649177' },
  ciu: { label: 'Developers Blog｜CIUのCycloud新基盤', url: 'https://developers.cyberagent.co.jp/blog/archives/64643/' },
  ciuOps: { label: 'Developers Blog｜CIUのデータセンター運用', url: 'https://developers.cyberagent.co.jp/blog/archives/39166/' },
  adPlatform: { label: 'CyberAgent Way｜「効果おまかせAI」の共通基盤', url: 'https://www.cyberagent.co.jp/way/list/detail/id=33756' },
  awa: { label: 'AWS Blog｜AWAのDocumentDB移行', url: 'https://aws.amazon.com/jp/blogs/news/awa_documentdb_migration_part2/' },
  applibot: { label: 'アプリボット｜技術統括本部 VOXEL 新設', url: 'https://applibot-pr.amebaownd.com/posts/58816169' },
  aishift: { label: 'AI Shift｜音声エージェントの応対品質評価', url: 'https://www.aiworker.jp/news/all/news_91' },
  cyberace: { label: 'PR TIMES｜CyberACE 広告運用AI 50アカウント', url: 'https://prtimes.jp/main/html/rd/p/000000077.000085778.html' },
  automation: { label: 'Developers Blog｜開発完全自動化宣言から1年', url: 'https://developers.cyberagent.co.jp/blog/archives/67605/' },
  investment: { label: 'サイバーエージェント｜開発AIエージェント導入支援から1年', url: 'https://www.cyberagent.co.jp/news/detail/id=33582' },
  tech: { label: 'CyberAgent Way｜AIエージェントが協働する開発組織', url: 'https://www.cyberagent.co.jp/way/list/detail/id=32570' },
  group: { label: 'サイバーエージェント｜主要関連会社', url: 'https://www.cyberagent.co.jp/corporate/group/' },
};

export const domains: { id: DomainId; name: string; desc: string }[] = [
  { id: 'hq', name: '本社・全社技術', desc: '全社の技術戦略・AI活用・基盤' },
  { id: 'media', name: 'メディア＆IP', desc: '配信・公営競技・マッチング・音楽' },
  { id: 'ad', name: '広告・AI／DX', desc: '広告運用・AI事業・業界DX' },
  { id: 'game', name: 'ゲーム・SGE', desc: 'ゲーム開発・共通基盤・マンガ' },
  { id: 'other', name: 'その他', desc: 'ウェディング・投資・教育など' },
];

export const useCases: UseCase[] = [
  {
    id: 'alert', name: '障害の一次調査', short: 'Automations・Oncall', proven: true, origin: 'WinTicket',
    desc: 'アラート発生時にログ・メトリクスを調べ、原因候補と次の確認手順を返す。対応の判断は人が行う。',
    unit: 'アラート', ref: { volume: 300, hours: 1.5, reduction: 50, acu: 3 },
  },
  {
    id: 'spec', name: '設計資料・仕様書', short: 'DeepWiki・仕様書36件中33件', proven: true, origin: 'WinTicket',
    desc: '既存コードと要件から仕様書の下書きを作り、レビューで仕上げる。WINTICKETは2か月で36件中33件を共同作成。',
    unit: '仕様書', ref: { volume: 120, hours: 6, reduction: 30, acu: 4 },
  },
  {
    id: 'analysis', name: '分析依頼の自動化', short: 'Slack→SQL生成・実行', proven: true, origin: 'WinTicket',
    desc: 'Slackの分析依頼を受けてSQLを生成・実行し、結果を返す。',
    unit: '依頼', ref: { volume: 450, hours: 1, reduction: 60, acu: 1.5 },
  },
  {
    id: 'review', name: 'レビューの一次対応', short: 'Devin Review', proven: true, origin: 'AIオペレーション室／SGEマンガ事業部',
    desc: 'PRごとにレビューコメントと修正案を下書きする。採否とマージは人が判断する。',
    unit: 'PR', ref: { volume: 1120, hours: 0.5, reduction: 30, acu: 1 },
  },
  {
    id: 'security', name: '脆弱性の修正', short: 'Devin Security', proven: false, origin: '提案（STEP 1で3部署に追加）',
    desc: '依存ライブラリやコードの脆弱性を検出し、修正PRを下書きする。マージは人が判断する。',
    unit: '脆弱性', ref: { volume: 150, hours: 3, reduction: 50, acu: 3 },
  },
  {
    id: 'migration', name: '移行と刷新', short: '新旧差分の調査', proven: false, origin: '提案（タップル・Ameba想定）',
    desc: '仕様とテストから新旧の挙動差を列挙し、差分表と不足している回帰テストのPRを下書きする。',
    unit: 'API・画面', ref: { volume: 90, hours: 6, reduction: 40, acu: 6 },
  },
  {
    id: 'e2e', name: 'テストの追加と回帰テスト', short: 'E2E失敗の切り分け', proven: false, origin: '提案（MG-DX想定）',
    desc: '匿名化した失敗ログ・テスト定義・直近差分を突き合わせ、原因候補と根拠をチケットに下書きする。',
    unit: '失敗', ref: { volume: 300, hours: 1.2, reduction: 45, acu: 2 },
  },
  {
    id: 'ci', name: 'CI失敗調査・定型修正', short: '共通基盤のCI', proven: false, origin: '提案（SGEコア技術本部想定）',
    desc: 'CI失敗を要約し、再現手順と小規模な修正案を下書きする。再現できるものはテストを追加する。',
    unit: 'CI失敗', ref: { volume: 300, hours: 1, reduction: 40, acu: 2 },
  },
];

export const departments: Department[] = [
  // ---- 導入済み（公開事例あり） ----
  {
    id: 'win', name: 'WinTicket', company: '株式会社WinTicket', domain: 'media', wave: 2, scale: 1,
    summary: '競輪・オートレースのネット投票サービス。SRE・仕様書・分析依頼でDevinを公開。',
    uses: {
      alert: { fit: 'adopted', reason: 'Devin Auto-Triageでアラート対応を自動化（公開事例）。', source: 'winticket', metrics: { volume: 300, hours: 1.5, reduction: 50, acu: 3 } },
      spec: { fit: 'adopted', reason: '2025年12月〜2026年1月の仕様書36件中33件をDevinと共同作成（公開事例）。', source: 'winticket', metrics: { volume: 120, hours: 6, reduction: 30, acu: 4 } },
      analysis: { fit: 'adopted', reason: 'Slackからの分析依頼でSQL生成・実行（公開事例）。', source: 'winticket', metrics: { volume: 450, hours: 1, reduction: 60, acu: 1.5 } },
      review: { fit: 'high', reason: '合同勉強会でPRレビュー事例を共有済み。既存のDevin運用に追加しやすい。', source: 'manga' },
      security: { fit: 'high', step: 1, reason: '既存のDevin運用に脆弱性修正を加え、3部署の型として数字で確かめる。', source: 'investment' },
    },
  },
  {
    id: 'ai-ops', name: 'AIオペレーション室', company: '株式会社サイバーエージェント', domain: 'hq', wave: 3, scale: 1,
    summary: '全社の生成AI活用を推進。DevinとGitHub ActionsでPRレビュー・修正案を自動化。',
    uses: {
      review: { fit: 'adopted', reason: 'DevinとGitHub ActionsでPRレビューと修正案作成を自動化（公開事例）。', source: 'review', metrics: { volume: 1500, hours: 0.5, reduction: 30, acu: 1 } },
      security: { fit: 'high', step: 1, reason: 'GitHub Actions連携の延長で、脆弱性の修正PRまで任せられる。', source: 'review' },
      ci: { fit: 'high', reason: 'GitHub Actions連携の延長で、CI失敗の要約・修正案まで広げやすい。', source: 'review' },
    },
  },
  {
    id: 'manga', name: 'SGEマンガ事業部', company: '株式会社サイバーエージェント（SGE）', domain: 'game', wave: 2, scale: 1,
    summary: 'DevinによるPRレビューをチームの開発フローに組み込み、合同勉強会で紹介。',
    uses: {
      review: { fit: 'adopted', reason: 'DevinによるPRレビューを開発フローに組み込み（公開事例）。', source: 'manga', metrics: { volume: 900, hours: 0.5, reduction: 30, acu: 1 } },
      security: { fit: 'high', step: 1, reason: 'レビュー運用に脆弱性修正を加え、3部署の型として数字で確かめる。', source: 'manga' },
      spec: { fit: 'mid', step: 2, reason: 'WinTicketの仕様書共同作成の型を、DeepWikiと合わせて試せる。', source: 'winticket' },
    },
  },
  // ---- STEP 2：周辺の部署へ ----
  {
    id: 'tapple', name: 'タップル 技術本部', company: '株式会社タップル', domain: 'media', wave: 2, scale: 1,
    summary: 'マイクロサービス移行で新旧の二重管理を公開。Devin合同勉強会の共催実績あり。',
    uses: {
      migration: { fit: 'high', reason: '新旧コードの二重管理を伴う移行を公開。新旧比較は成果を検証しやすい。', source: 'tapple' },
      review: { fit: 'high', reason: 'WinTicket・SGEマンガ事業部と合同勉強会を開催。レビューの型を共有済み。', source: 'manga' },
      spec: { fit: 'mid', reason: '移行に伴う仕様の再整理で、仕様書共同作成の型を使える。', source: 'winticket' },
    },
  },
  {
    id: 'mgdx', name: 'MG-DX', company: '株式会社MG-DX', domain: 'ad', wave: 2, scale: 0.6,
    summary: '薬局・医療機関向けDX。mablで回帰テストを自動化し、失敗の切り分けを課題として紹介。',
    uses: {
      e2e: { fit: 'high', reason: 'mablで自動化後も、失敗が不具合か環境起因かの切り分けに時間がかかると公開。', source: 'mgdx' },
      review: { fit: 'mid', reason: '少人数のQA体制で、レビュー下書きによる負荷分散が見込める。', source: 'mgdx' },
    },
  },
  // ---- STEP 3：全社で自走 ----
  {
    id: 'sge-core', name: 'SGEコア技術本部', company: '株式会社サイバーエージェント（SGE）', domain: 'game', wave: 3, scale: 1.2,
    summary: 'ゲーム各社を横断する技術支援組織。Unity共通基盤やOCTOのビルド時間が課題。',
    uses: {
      ci: { fit: 'high', reason: 'Unity共通基盤・アセット管理基盤OCTOにメモリやビルド時間の課題を公開。', source: 'core' },
      review: { fit: 'mid', reason: 'SGEマンガ事業部のレビューの型をSGE内で横展開できる。', source: 'manga' },
    },
  },
  {
    id: 'ameba', name: 'Amebaブログ（開発）', company: '株式会社サイバーエージェント', domain: 'hq', wave: 2, scale: 1,
    summary: 'Node.js 14からNext.js／EKSへの無停止移行で、新旧比較とAIレビューを実施。',
    uses: {
      migration: { fit: 'high', reason: '新旧比較を伴う移行を実施済み。次の移行対象で同じ型を使える。', source: 'ameba' },
      review: { fit: 'high', reason: '移行でチーム・AIによるレビューを実施済み。', source: 'ameba' },
    },
  },
  
  {
    id: 'abema', name: 'AbemaTV', company: '株式会社AbemaTV', domain: 'media', wave: 3, scale: 2,
    summary: '大規模配信基盤。CIガードレールで約半年に300〜400件を検出・ブロック。',
    uses: {
      alert: { fit: 'high', reason: '大規模配信での障害対応。一次調査の初動短縮が効く。', source: 'abemaIncident' },
      security: { fit: 'mid', reason: 'Red Teamingと脆弱性対応を全社標準として適用する。', source: 'abemaCi' },
      ci: { fit: 'mid', reason: 'CIガードレールの検出（約半年で300〜400件）の修正・除外理由の下書き。', source: 'abemaCi' },
      review: { fit: 'mid', reason: '本番から切り離せる対象を決めてからレビューを試す。', source: 'abemaCi' },
    },
  },
  {
    id: 'ciu', name: 'CIU（Cycloud）', company: '株式会社サイバーエージェント', domain: 'hq', wave: 3, scale: 0.8,
    summary: '社内プライベートクラウドCycloudを開発・運用。サーバー故障の遠隔切り分けを公開。',
    uses: {
      alert: { fit: 'high', reason: 'サーバー故障時に社員が遠隔で原因を切り分ける運用を公開。', source: 'ciuOps' },
      ci: { fit: 'mid', reason: '新リージョン基盤の開発でCI・IaCの定型修正が見込める。', source: 'ciu' },
    },
  },
  {
    id: 'media-ds', name: 'データサイエンスセンター', company: '株式会社サイバーエージェント（メディア統括本部）', domain: 'hq', wave: 3, scale: 0.8,
    summary: 'メディア事業のデータ分析・共通基盤。WINTICKET事例の執筆者の所属。',
    uses: {
      analysis: { fit: 'high', reason: 'WinTicketの分析依頼自動化をメディア横断の分析依頼に広げられる。', source: 'winticket' },
    },
  },
  {
    id: 'ai-business', name: 'AI事業本部・広告事業本部', company: '株式会社サイバーエージェント', domain: 'ad', wave: 3, scale: 1.5,
    summary: '「効果おまかせAI」など広告AIプロダクトを共通基盤で開発。開発人員の採用を強化。',
    uses: {
      review: { fit: 'high', reason: '開発人員の採用強化を公表。レビュー下書きで既存メンバーの負荷を下げる。', source: 'adPlatform' },
      analysis: { fit: 'mid', reason: '多数の広告アカウントのデータ収集・分析で依頼対応を自動化できる。', source: 'adPlatform' },
      alert: { fit: 'mid', reason: 'Dynalystなど低レイテンシー配信基盤の一次調査。', source: 'adPlatform' },
      security: { fit: 'mid', reason: '広告AIプロダクトの脆弱性対応を全社標準として適用する。', source: 'adPlatform' },
    },
  },
  {
    id: 'awa', name: 'AWA', company: 'AWA株式会社', domain: 'media', wave: 3, scale: 0.5,
    summary: '音楽ストリーミング。MongoDBからDocumentDBへ移行しDBコスト約50%減。',
    uses: {
      migration: { fit: 'mid', reason: 'DB移行の実績。次の移行で新旧差分の調査を任せられる。', source: 'awa' },
      review: { fit: 'mid', reason: '少人数チームでのレビュー負荷分散。', source: 'manga' },
    },
  },
  {
    id: 'applibot', name: 'アプリボット', company: '株式会社アプリボット', domain: 'game', wave: 3, scale: 1,
    summary: '全タイトル横断の共通基盤組織VOXELを新設。プロジェクトAI代表制度で活用を共有。',
    uses: {
      ci: { fit: 'high', reason: '全タイトル横断の共通基盤開発（VOXEL）でCI失敗調査の型を使える。', source: 'applibot' },
      review: { fit: 'mid', reason: 'プロジェクトAI代表制度で、レビューの型を月次で横展開できる。', source: 'applibot' },
    },
  },
  {
    id: 'aishift', name: 'AI Shift', company: '株式会社AI Shift', domain: 'ad', wave: 3, scale: 0.6,
    summary: '対話AI・AIエージェントの開発。音声エージェントの品質評価を自動化。',
    uses: {
      review: { fit: 'high', reason: 'AIエージェント開発のPRレビューに既存の型をそのまま使える。', source: 'aishift' },
      e2e: { fit: 'mid', reason: '音声エージェントの回帰テスト失敗の切り分け。', source: 'aishift' },
    },
  },
  {
    id: 'cyberace', name: 'CyberACE', company: '株式会社CyberACE', domain: 'ad', wave: 3, scale: 0.5,
    summary: '広告運用支援。「効果おまかせAI」の導入が50アカウントに到達。',
    uses: {
      analysis: { fit: 'mid', reason: '支援先アカウントの分析依頼に、Slack→SQLの型を使える。', source: 'cyberace' },
    },
  },
  {
    id: 'wedding', name: 'ウエディングパーク', company: '株式会社ウエディングパーク', domain: 'other', wave: 3, scale: 0.4,
    summary: '結婚式場の情報サービスと業界向け支援。',
    uses: {
      review: { fit: 'mid', reason: 'Webサービス開発のPRレビューに既存の型を使える（公開情報からの仮説）。', source: 'group' },
      spec: { fit: 'mid', reason: '仕様書共同作成の型を小さく試せる（公開情報からの仮説）。', source: 'group' },
    },
  },
];

export interface Step { id: number; name: string; label: string; period: string; title: string; items: string[]; base: string; start: number }
export const waves: Step[] = [
  { id: 0, name: '現状', label: '導入済み3部署', period: '2026年', title: '公開事例のある3部署', items: ['WinTicket', 'AIオペレーション室', 'SGEマンガ事業部'], base: '', start: 0 },
  { id: 1, name: 'STEP 1', label: '検証', period: '2027年1〜3月', title: '3部署の型を、数字で確かめる', items: ['レビューの一次対応（Devin Review）', '障害の一次調査（Automations・Oncall）', '脆弱性の修正（Devin Security）'], base: '', start: 1 },
  { id: 2, name: 'STEP 2', label: '周辺の部署へ', period: '2027年度', title: '大関の型を、隣の部署と工程へ', items: ['移行と刷新（Amebaブログ・タップル）', 'テストの追加と回帰テスト（MG-DX）', '設計資料・仕様書（DeepWiki）'], base: 'STEP 1の成果とSkills・Memoryをそのまま使い、立ち上げを速くする', start: 4 },
  { id: 3, name: 'STEP 3', label: '全社で自走する開発', period: '2028年', title: '人ではなく、アラートやCIが起点に', items: ['新機能・社内ツール開発の並列化', 'Red Teamingと脆弱性対応の全社標準', '運用・保守の常時自動化（Oncall）', '外注費の見直しと内製化'], base: '全社共通の基盤：SSO・監査・専用VM・AGENTS.md。たまったSkills・Memoryが組織の資産として効き続ける', start: 13 },
];
export const pairKey = (d: string, u: UseCaseId) => `${d}:${u}`;

export function pairWave(d: Department, u: UseCaseId): number {
  const f = d.uses[u];
  if (!f) return 99;
  if (f.fit === 'adopted') return 0;
  return f.step ?? d.wave;
}

export const allPairs = departments.flatMap(d =>
  (Object.keys(d.uses) as UseCaseId[]).map(u => ({ dept: d, uc: u, key: pairKey(d.id, u), wave: pairWave(d, u) })),
);

export const adoptedDeptIds = departments.filter(d => Object.values(d.uses).some(f => f?.fit === 'adopted')).map(d => d.id);
