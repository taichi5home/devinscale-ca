// Generated from CyberAgent-Organization-Public.html (public-information org map).
import type { DomainId } from './data';

export interface OrgNode { id: string; name: string; kind: string; domain: DomainId; parent: string | null; desc: string }
export interface Intel { org: string; area: string; support: string; spend: string; bottleneck: string; sources: [string, string][] }

export const orgNodes: OrgNode[] = [
 {
  "id": "cto",
  "name": "CTO統括室",
  "kind": "team",
  "domain": "hq",
  "parent": "株式会社サイバーエージェント",
  "desc": "全社の技術戦略策定を担う組織。"
 },
 {
  "id": "ai-drive",
  "name": "AIドリブン推進室",
  "kind": "team",
  "domain": "hq",
  "parent": "株式会社サイバーエージェント",
  "desc": "エンジニアによるAIエージェントの活用を推進する組織。"
 },
 {
  "id": "ai-ops",
  "name": "AIオペレーション室",
  "kind": "team",
  "domain": "hq",
  "parent": "株式会社サイバーエージェント",
  "desc": "全社で生成AIの活用を推進。Devinを使ったPRレビュー事例を公開。"
 },
 {
  "id": "ciu",
  "name": "CyberAgent group Infrastructure Unit（CIU）",
  "kind": "unit",
  "domain": "hq",
  "parent": "株式会社サイバーエージェント",
  "desc": "社内向けプライベートクラウドCycloudを開発・運用。"
 },
 {
  "id": "media-hq",
  "name": "メディア統括本部",
  "kind": "unit",
  "domain": "hq",
  "parent": "株式会社サイバーエージェント",
  "desc": "メディア事業のデータ分析・共通基盤"
 },
 {
  "id": "media-ds",
  "name": "データサイエンスセンター",
  "kind": "team",
  "domain": "hq",
  "parent": "株式会社サイバーエージェント",
  "desc": "WINTICKETの公開事例執筆者の所属部署。"
 },
 {
  "id": "ameba-blog",
  "name": "Amebaブログ（開発）",
  "kind": "unit",
  "domain": "hq",
  "parent": "株式会社サイバーエージェント",
  "desc": "Amebaブログの開発・運用をたどるためのサービス別の項目。"
 },
 {
  "id": "internet-ads",
  "name": "インターネット広告事業本部",
  "kind": "unit",
  "domain": "hq",
  "parent": "株式会社サイバーエージェント",
  "desc": "インターネット広告の運用・マーケティング支援を担当。"
 },
 {
  "id": "ai-business",
  "name": "AI事業本部",
  "kind": "unit",
  "domain": "hq",
  "parent": "株式会社サイバーエージェント",
  "desc": "AI技術の研究開発と広告・DXへの活用"
 },
 {
  "id": "ai-lab",
  "name": "AI Lab",
  "kind": "team",
  "domain": "hq",
  "parent": "株式会社サイバーエージェント",
  "desc": "AI事業本部内の研究開発組織。"
 },
 {
  "id": "ai-ds",
  "name": "DataScienceCenter",
  "kind": "team",
  "domain": "hq",
  "parent": "株式会社サイバーエージェント",
  "desc": "プロダクト横断のデータサイエンス組織。"
 },
 {
  "id": "sge",
  "name": "ゲーム・エンターテイメント事業部（SGE）",
  "kind": "unit",
  "domain": "hq",
  "parent": "株式会社サイバーエージェント",
  "desc": "ゲーム・エンターテイメント事業の技術・開発支援"
 },
 {
  "id": "sge-core",
  "name": "SGEコア技術本部",
  "kind": "team",
  "domain": "hq",
  "parent": "株式会社サイバーエージェント",
  "desc": "複数のゲーム会社にまたがる横断技術支援組織。"
 },
 {
  "id": "sge-ai",
  "name": "SGE AI戦略本部",
  "kind": "team",
  "domain": "hq",
  "parent": "株式会社サイバーエージェント",
  "desc": "子会社横断でAI活用基盤を整える組織。"
 },
 {
  "id": "manga",
  "name": "SGEマンガ事業部",
  "kind": "team",
  "domain": "hq",
  "parent": "株式会社サイバーエージェント",
  "desc": "DevinによるPRレビューの活用例が公開されている事業部。"
 },
 {
  "id": "anime",
  "name": "アニメ＆IP事業本部",
  "kind": "unit",
  "domain": "hq",
  "parent": "株式会社サイバーエージェント",
  "desc": "アニメ・IPの企画、制作、事業展開"
 },
 {
  "id": "abema",
  "name": "株式会社AbemaTV",
  "kind": "company",
  "domain": "media",
  "parent": null,
  "desc": "動画配信サービスABEMAの運営"
 },
 {
  "id": "abema-ai-product",
  "name": "AI Center AI Product",
  "kind": "team",
  "domain": "media",
  "parent": "株式会社AbemaTV",
  "desc": "映像解析基盤やコンテンツ制作支援ツールを開発。"
 },
 {
  "id": "win",
  "name": "株式会社WinTicket",
  "kind": "company",
  "domain": "media",
  "parent": null,
  "desc": "競輪・オートレースのネット投票サービスWINTICKETの運営。"
 },
 {
  "id": "tapple",
  "name": "株式会社タップル",
  "kind": "company",
  "domain": "media",
  "parent": null,
  "desc": "マッチングアプリ「タップル」の運営"
 },
 {
  "id": "tapple-tech",
  "name": "技術本部",
  "kind": "unit",
  "domain": "media",
  "parent": "株式会社タップル",
  "desc": "マッチングアプリの開発・AI活用"
 },
 {
  "id": "tapple-ai",
  "name": "AIチーム",
  "kind": "team",
  "domain": "media",
  "parent": "株式会社タップル",
  "desc": "WinTicketとSGEマンガ事業部との合同勉強会を紹介した技術本部のチーム。"
 },
 {
  "id": "cyberldh",
  "name": "株式会社CyberLDH",
  "kind": "company",
  "domain": "media",
  "parent": null,
  "desc": "アーティストのファン向け動画サービス「CL」の運営"
 },
 {
  "id": "sirok",
  "name": "株式会社シロク",
  "kind": "company",
  "domain": "media",
  "parent": null,
  "desc": "「N organic」「FAS」などのスキンケアブランドの展開"
 },
 {
  "id": "awa",
  "name": "AWA株式会社",
  "kind": "company",
  "domain": "media",
  "parent": null,
  "desc": "音楽ストリーミングサービスAWAの運営"
 },
 {
  "id": "aja",
  "name": "株式会社AJA",
  "kind": "company",
  "domain": "media",
  "parent": null,
  "desc": "デジタル広告の配信・広告収益化支援"
 },
 {
  "id": "babel",
  "name": "株式会社BABEL LABEL",
  "kind": "company",
  "domain": "media",
  "parent": null,
  "desc": "映画・ドラマなどの映像制作"
 },
 {
  "id": "nelke",
  "name": "株式会社ネルケプランニング",
  "kind": "company",
  "domain": "media",
  "parent": null,
  "desc": "舞台・ミュージカルの企画制作"
 },
 {
  "id": "nitro",
  "name": "株式会社ニトロプラス",
  "kind": "company",
  "domain": "media",
  "parent": null,
  "desc": "ゲーム・アニメなどのコンテンツ企画制作"
 },
 {
  "id": "ca-soa",
  "name": "株式会社CA Soa",
  "kind": "company",
  "domain": "media",
  "parent": null,
  "desc": "アニメーション制作"
 },
 {
  "id": "kurm",
  "name": "株式会社 Studio Kurm",
  "kind": "company",
  "domain": "media",
  "parent": null,
  "desc": "アニメーション制作"
 },
 {
  "id": "ca-america",
  "name": "CyberAgent America, Inc.",
  "kind": "company",
  "domain": "media",
  "parent": null,
  "desc": "北米のアニメ・IP事業プロデュース"
 },
 {
  "id": "cypic",
  "name": "株式会社サイピク",
  "kind": "company",
  "domain": "media",
  "parent": null,
  "desc": "アニメーションの企画・制作"
 },
 {
  "id": "cyberz",
  "name": "株式会社CyberZ",
  "kind": "company",
  "domain": "ad",
  "parent": null,
  "desc": ""
 },
 {
  "id": "cyberace",
  "name": "株式会社CyberACE",
  "kind": "company",
  "domain": "ad",
  "parent": null,
  "desc": "インターネット広告の運用支援"
 },
 {
  "id": "ca-advance",
  "name": "株式会社シーエー・アドバンス",
  "kind": "company",
  "domain": "ad",
  "parent": null,
  "desc": "インターネット広告の運用・オペレーション支援"
 },
 {
  "id": "aishift",
  "name": "株式会社AI Shift",
  "kind": "company",
  "domain": "ad",
  "parent": null,
  "desc": "対話AI・AIエージェントの開発と導入支援"
 },
 {
  "id": "mgdx",
  "name": "株式会社MG-DX",
  "kind": "company",
  "domain": "ad",
  "parent": null,
  "desc": "薬局・医療機関向けのDX支援"
 },
 {
  "id": "casm",
  "name": "株式会社CASM",
  "kind": "company",
  "domain": "ad",
  "parent": null,
  "desc": "マーケティング支援"
 },
 {
  "id": "cyberowl",
  "name": "株式会社CyberOwl",
  "kind": "company",
  "domain": "ad",
  "parent": null,
  "desc": ""
 },
 {
  "id": "cybertical",
  "name": "株式会社サイバーティカル",
  "kind": "company",
  "domain": "ad",
  "parent": null,
  "desc": ""
 },
 {
  "id": "cybere",
  "name": "株式会社CyberE",
  "kind": "company",
  "domain": "ad",
  "parent": null,
  "desc": "eスポーツ関連事業"
 },
 {
  "id": "ccpr",
  "name": "株式会社CCPR",
  "kind": "company",
  "domain": "ad",
  "parent": null,
  "desc": ""
 },
 {
  "id": "cybergrip",
  "name": "株式会社サイバーグリップ",
  "kind": "company",
  "domain": "ad",
  "parent": null,
  "desc": ""
 },
 {
  "id": "ca-taiwan",
  "name": "CyberAgent,Inc.Taiwan Branch",
  "kind": "office",
  "domain": "ad",
  "parent": null,
  "desc": ""
 },
 {
  "id": "advance-vn",
  "name": "CA ADVANCE Vietnam Co., Ltd.",
  "kind": "company",
  "domain": "ad",
  "parent": null,
  "desc": ""
 },
 {
  "id": "cygames",
  "name": "株式会社Cygames",
  "kind": "company",
  "domain": "game",
  "parent": null,
  "desc": "ゲームの企画・開発・運営"
 },
 {
  "id": "cydesign",
  "name": "株式会社CyDesignation",
  "kind": "company",
  "domain": "game",
  "parent": "株式会社Cygames",
  "desc": "ゲームなどのイラスト・デザイン制作"
 },
 {
  "id": "cy-korea",
  "name": "Cygames Korea Inc.",
  "kind": "company",
  "domain": "game",
  "parent": "株式会社Cygames",
  "desc": ""
 },
 {
  "id": "cy-taiwan",
  "name": "Cygames Taiwan, Inc.",
  "kind": "company",
  "domain": "game",
  "parent": "株式会社Cygames",
  "desc": ""
 },
 {
  "id": "cy-capital",
  "name": "株式会社Cygames Capital",
  "kind": "company",
  "domain": "game",
  "parent": "株式会社Cygames",
  "desc": "Cygamesグループの投資事業"
 },
 {
  "id": "cy-europe",
  "name": "Cygames Europe Ltd.",
  "kind": "company",
  "domain": "game",
  "parent": "株式会社Cygames",
  "desc": ""
 },
 {
  "id": "cy-america",
  "name": "Cygames America Inc.",
  "kind": "company",
  "domain": "game",
  "parent": "株式会社Cygames",
  "desc": ""
 },
 {
  "id": "cy-singapore",
  "name": "Cygames Singapore Pte. Ltd.",
  "kind": "company",
  "domain": "game",
  "parent": "株式会社Cygames",
  "desc": ""
 },
 {
  "id": "cy-ai",
  "name": "株式会社Cygames AI Studio",
  "kind": "company",
  "domain": "game",
  "parent": "株式会社Cygames",
  "desc": "制作向けAI技術の研究開発とツール開発"
 },
 {
  "id": "sumzap",
  "name": "株式会社サムザップ",
  "kind": "company",
  "domain": "game",
  "parent": null,
  "desc": "スマートフォン向けゲームの開発・運営"
 },
 {
  "id": "colorful",
  "name": "株式会社Colorful Palette",
  "kind": "company",
  "domain": "game",
  "parent": null,
  "desc": "ゲーム・アニメーションの企画制作"
 },
 {
  "id": "qualiarts",
  "name": "株式会社QualiArts",
  "kind": "company",
  "domain": "game",
  "parent": null,
  "desc": "スマートフォン向けゲームの開発・運営"
 },
 {
  "id": "applibot",
  "name": "株式会社アプリボット",
  "kind": "company",
  "domain": "game",
  "parent": null,
  "desc": "スマートフォン向けゲームの開発・運営"
 },
 {
  "id": "goodroid",
  "name": "株式会社GOODROID",
  "kind": "company",
  "domain": "game",
  "parent": null,
  "desc": "スマートフォン向けゲームの開発・運営"
 },
 {
  "id": "grenge",
  "name": "株式会社グレンジ",
  "kind": "company",
  "domain": "game",
  "parent": null,
  "desc": "スマートフォン向けゲームの開発・運営"
 },
 {
  "id": "litpop",
  "name": "株式会社Litpop",
  "kind": "company",
  "domain": "game",
  "parent": null,
  "desc": ""
 },
 {
  "id": "ca-capital",
  "name": "株式会社サイバーエージェント・キャピタル",
  "kind": "company",
  "domain": "other",
  "parent": null,
  "desc": "スタートアップへの投資・支援"
 },
 {
  "id": "cam",
  "name": "株式会社CAM",
  "kind": "company",
  "domain": "other",
  "parent": null,
  "desc": ""
 },
 {
  "id": "wedding",
  "name": "株式会社ウエディングパーク",
  "kind": "company",
  "domain": "other",
  "parent": null,
  "desc": "結婚式場の情報サービスと業界向け支援"
 },
 {
  "id": "techkids",
  "name": "株式会社CA Tech Kids",
  "kind": "company",
  "domain": "other",
  "parent": null,
  "desc": "子ども向けプログラミング教育"
 },
 {
  "id": "makuake",
  "name": "株式会社マクアケ",
  "kind": "company",
  "domain": "other",
  "parent": null,
  "desc": "応援購入サービスMakuakeの運営"
 },
 {
  "id": "realgate",
  "name": "株式会社リアルゲイト",
  "kind": "company",
  "domain": "other",
  "parent": null,
  "desc": "不動産事業"
 },
 {
  "id": "will",
  "name": "株式会社サイバーエージェントウィル",
  "kind": "company",
  "domain": "other",
  "parent": null,
  "desc": ""
 },
 {
  "id": "zelvia",
  "name": "株式会社ゼルビア",
  "kind": "company",
  "domain": "other",
  "parent": null,
  "desc": "プロサッカークラブFC町田ゼルビアの運営"
 },
 {
  "id": "cyberfight",
  "name": "株式会社CyberFight",
  "kind": "company",
  "domain": "other",
  "parent": null,
  "desc": "プロレス団体・興行の運営"
 },
 {
  "id": "octagon",
  "name": "株式会社シン・オクタゴン",
  "kind": "company",
  "domain": "other",
  "parent": null,
  "desc": ""
 }
];

export const intel: Intel[] = [
 {
  "org": "cto",
  "area": "全社の開発AI・レビュー",
  "support": "複数の開発AIエージェントを活用。社内の導入支援制度で開発者の利用を支援。",
  "spend": "当初の投資方針は年間約4億円。1年後の発表では当初計画を大幅に上回ったと説明。実額・Devin単体額は未確認。",
  "bottleneck": "CTO統括室が、AIの普及とともにレビュー負荷と事業効果の測定が課題として共有されていると報告。",
  "sources": [
   [
    "導入支援の公式発表",
    "https://www.cyberagent.co.jp/news/detail/id=33582"
   ],
   [
    "CTO統括室の振り返り",
    "https://developers.cyberagent.co.jp/blog/archives/67605/"
   ]
  ]
 },
 {
  "org": "ciu",
  "area": "CIUのデータセンター保守",
  "support": "当時、現地常駐の協力会社がサーバーベンダーへの調査依頼や現地保守を担当。協力会社名・契約形態は未確認。",
  "spend": "常駐人数・年間委託費は未確認。",
  "bottleneck": "サーバー故障時は社員が遠隔で原因を切り分け、現地対応を協力会社へ依頼する分担を公開。",
  "sources": [
   [
    "運用チームの公開記事",
    "https://developers.cyberagent.co.jp/blog/archives/39166/"
   ]
  ]
 },
 {
  "org": "hq-cross",
  "area": "Tableauの社内分析基盤",
  "support": "Tableau Serverを運用。AWS EC2での従来構成からコンテナ構成へ移行。",
  "spend": "移行前の運用コストは月額数百万円。移行後のインフラ費用は従来の1/4。年間支出や外注費は未確認。",
  "bottleneck": "高性能インスタンスを複数台維持するため運用コストが重く、構成固定が自動化の障壁だった。",
  "sources": [
   [
    "Tableau移行の公式事例",
    "https://www.cyberagent.co.jp/way/list/detail/id=32610"
   ]
  ]
 },
 {
  "org": "hq",
  "area": "受託B2Cサイトの運用改善（広告事業本部）",
  "support": "ギルドワークスが、業務委託スタッフで構成された運用チームに、カンバン・振り返りの導入と運用改善を支援したと公表。",
  "spend": "チーム人数・契約形態・年間委託費は未確認。",
  "bottleneck": "他部署との調整や担当者間での情報共有が滞り、業務負荷が高まっていた。支援後、残業時間が半分以下になったと報告。",
  "sources": [
   [
    "ギルドワークスの支援事例",
    "https://guildworks.jp/casestudy/archives/1/"
   ]
  ]
 },
 {
  "org": "ai-business",
  "area": "Dynalystの広告配信基盤",
  "support": "開発チームと社内SREが、AWSと自社クラウドCycloudを併用しながら移設を実施。",
  "spend": "AWS Direct Connectの通信コストが課題。年間実額は未確認。",
  "bottleneck": "低レイテンシーを維持しながら、専用接続の通信費と移行後の運用負荷を抑える必要があった。",
  "sources": [
   [
    "移設の公式記事",
    "https://www.cyberagent.co.jp/way/list/detail/id=31367"
   ]
  ]
 },
 {
  "org": "hq",
  "area": "ゲームタイトル横断の新OS・端末検証",
  "support": "ポールトゥウィンの導入事例で、サイバーエージェントの統括部門がグループの検証を取りまとめ、新OS検証を同社へ委託したと紹介。統括部門の正式名称は未確認。",
  "spend": "常駐人数・年間委託費・現行契約は未確認。",
  "bottleneck": "タイトルごとの通常テストと、新OSの複数ベータ版の検証を並行すると、結果の集約や傾向分析に時間がかかる。",
  "sources": [
   [
    "ポールトゥウィンの導入事例",
    "https://www.service.ptw.inc/works/cyberagent/"
   ]
  ]
 },
 {
  "org": "mgdx",
  "area": "MG-DXのE2E回帰テスト",
  "support": "mablを導入。記事掲載時の体制は社内QA担当（PM兼務）1名、外部テスター3名、グループ内テスター4名。",
  "spend": "外部テスターの所属・常駐の有無・年間委託費は未確認。",
  "bottleneck": "手動テスト項目が増えて工数が逼迫。自動化後も、失敗が不具合か環境起因かの切り分けに時間がかかる。",
  "sources": [
   [
    "MG-DXのE2Eテスト導入記事",
    "https://developers.cyberagent.co.jp/blog/archives/61210/"
   ]
  ]
 },
 {
  "org": "abema",
  "area": "ABEMAの配信バックエンド",
  "support": "Google CloudのPSOが容量計画、負荷試験レビュー、障害試験の設計を支援した公開事例。",
  "spend": "契約形態・人数・年間支出は未確認。",
  "bottleneck": "大型スポーツ中継に向け、高トラフィック時のレイテンシーと障害試験の設計が課題だった。",
  "sources": [
   [
    "Google Cloud導入事例",
    "https://cloud.google.com/customers/abematv202306?hl=ja"
   ]
  ]
 },
 {
  "org": "abema",
  "area": "ABEMA・WINTICKETのセキュリティ",
  "support": "IssueHuntのバグバウンティを活用し、外部から脆弱性報告を受け付ける窓口を整備。",
  "spend": "事例は初期費用・月額固定費なしの成果報酬型と説明。年間支出は未確認。",
  "bottleneck": "対外的な報告窓口を整えることが導入時の課題。修正滞留やその工数は未確認。",
  "sources": [
   [
    "IssueHunt導入事例",
    "https://issuehunt.jp/cases/cyberagent"
   ]
  ]
 }
];

export const deptOrg: Record<string, string> = {
  win: 'win', 'ai-ops': 'ai-ops', manga: 'manga', tapple: 'tapple', mgdx: 'mgdx', 'sge-core': 'sge-core',
  ameba: 'ameba-blog', abema: 'abema', ciu: 'ciu', 'media-ds': 'media-ds', 'ai-business': 'ai-business',
  awa: 'awa', applibot: 'applibot', aishift: 'aishift', cyberace: 'cyberace', wedding: 'wedding',
};
