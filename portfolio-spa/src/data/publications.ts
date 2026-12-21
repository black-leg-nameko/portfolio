export type Publication = {
  title: string;
  authors: string[];
  affiliation?: string;
  venue: string;
  /**
   * Required, and deliberately not optional with a default: the list is split into a
   * peer-reviewed group and a non-peer-reviewed one, and a new entry has to state which
   * it is rather than inherit the flattering answer.
   */
  peerReviewed: boolean;
  /** A program-listed poster, displayed separately from proceedings and domestic talks. */
  poster?: true;
  /** Session or paper number, where the venue assigns one. */
  number?: string;
  /** Set when title / authors / venue are Japanese, so they render in the sans face. */
  ja?: boolean;
  /** First online date for proceedings papers; event date or month for presentations. */
  date?: string;
  /** Optional public status label. */
  status?: string;
  href?: string;
  doi?: string;
};

/** Reverse chronological; accepted-but-unscheduled work sits at the top. */
export const publications: Publication[] = [
  {
    title:
      "When Does a Retained Approval Still Count? The Authority Clock in Production and in Agent Protocols",
    authors: ["Ryuto Kitajima", "Kohei Miyamoto", "Takeshi Takahashi", "Kouichi Sakurai"],
    affiliation: "Kyushu University / NICT",
    venue:
      "PRIMA 2026 — International Conference on Principles and Practice of Multi-Agent Systems",
    peerReviewed: true,
    status: "Published",
    date: "2026-12-12",
    doi: "10.1007/978-3-032-46902-1_31",
  },
  {
    title:
      "Source-Validated Selective LLM Invocation for Direct Prompt-Injection Attempt Detection Under False-Bypass Constraints",
    authors: [
      "Ryuto Kitajima",
      "Souya Yoshizuka",
      "Kohei Miyamoto",
      "Takeshi Takahashi",
      "Kouichi Sakurai",
    ],
    affiliation: "Kyushu University / NICT",
    venue: "IWSEC 2026 — International Workshop on Security",
    peerReviewed: true,
    status: "Published",
    date: "2026-11-24",
    doi: "10.1007/978-981-92-8251-7_14",
  },
  {
    title: "TIE: A Temporal Inconsistency Exploitation Threat Class for Cross-Chain Bridges",
    authors: ["Ryuto Kitajima", "Kouichi Sakurai"],
    affiliation: "Kyushu University",
    venue: "ICICS 2026 — International Conference on Information and Communications Security",
    peerReviewed: true,
    status: "Published",
    date: "2026-10-17",
    doi: "10.1007/978-981-92-6834-4_27",
  },
  {
    title: "A Formal Semantics of Ownership for Multi-chain NFT Systems",
    authors: ["Ryuto Kitajima", "Kouichi Sakurai"],
    affiliation: "Kyushu University",
    venue: "ICICS 2026 — International Conference on Information and Communications Security",
    peerReviewed: true,
    status: "Published",
    date: "2026-10-17",
    doi: "10.1007/978-981-92-6834-4_32",
  },
  {
    title:
      "Prompt Injection in Blockchain Registries: Victim Exclusion in LLM-Based Agent Selection",
    authors: [
      "Ryuto Kitajima",
      "Minjung Park",
      "Sangmi Chai",
      "Kohei Miyamoto",
      "Takeshi Takahashi",
      "Kouichi Sakurai",
    ],
    venue: "AICompS 2026",
    peerReviewed: false,
    poster: true,
    number: "Po-22",
    date: "2026-12-02",
    href: "https://aicomps2026.conferenceservice.jp/program_detail",
  },
  {
    title:
      "Random Forest＋LLMによるプロンプトインジェクション検出手法の再考：分類器トリアージと選択的LLM呼び出しによる追試評価",
    authors: ["北島 琉斗", "吉塚 創也", "宮本 耕平", "高橋 健志", "櫻井 幸一"],
    affiliation: "九州大学 / NICT",
    venue: "コンピュータセキュリティシンポジウム 2026 (CSS2026)",
    peerReviewed: false,
    number: "4E3-5",
    ja: true,
    date: "2026-10",
    // Scheduled, not yet given: the programme fixes the slot, the talk is still ahead.
    status: "Scheduled",
    href: "https://www.iwsec.org/css/2026/program.html",
  },
  {
    title:
      "Web3 AIエージェントにおける証拠多重性攻撃面の分析 ― ERC-8004 エコシステムを対象として ―",
    // Four institutions on one entry, so the line names them all rather than the first:
    // the Korean co-authors are not covered by the Kyushu / NICT pair.
    authors: [
      "北島 琉斗",
      "Park Minjung",
      "Chai Sangmi",
      "宮本 耕平",
      "高橋 健志",
      "櫻井 幸一",
    ],
    affiliation: "九州大学 / NICT / 金烏工科大学校 / 梨花女子大学",
    venue: "コンピュータセキュリティシンポジウム 2026 (CSS2026)",
    peerReviewed: false,
    number: "3G2-2",
    ja: true,
    date: "2026-10",
    status: "Scheduled",
    href: "https://www.iwsec.org/css/2026/program.html",
  },
  {
    title: "クロスチェーン NFT における所有権未確定性の状態管理型防御",
    authors: ["北島 琉斗", "櫻井 幸一"],
    affiliation: "九州大学",
    venue: "FIT 2026 第26回情報科学技術フォーラム",
    peerReviewed: false,
    number: "L-015",
    ja: true,
    date: "2026-09",
    href: "https://www.gakkai-web.net/fit/program_web/data/html/program/l.html",
  },
  {
    title: "クロスチェーンブリッジ遅延の予測に基づく時間的不整合脆弱性の機械学習的評価",
    authors: ["北島 琉斗", "櫻井 幸一"],
    affiliation: "九州大学",
    venue: "情報処理学会 第112回コンピュータセキュリティ研究会 (CSEC)",
    peerReviewed: false,
    ja: true,
    date: "2026-03",
    href: "https://www.ipsj.or.jp/kenkyukai/event/dps206csec112.html",
  },
];
