import type { MatchCard, MatchGoal, MatchSubstitution, OfficialMatchRecord } from "@/types/domain";
import type { U21MatchReport, U21OfficialLineup } from "./u21";

/**
 * 2026-11-29 U-21 Jリーグ 交流戦ラウンド 第3節（東京V 1-3 神戸）。
 * スコア・得点者・得点時間・警告・入場者数・天候はJリーグ公式試合ページと照合済み。
 * 公式ページのシュート・CK・オフサイド・FKは未掲載（「-」表示）のため、スタッツは観戦メモ値。
 */
export const u21KobeSources = {
  match: "https://www.jleague.jp/match/u-21/2026/112929/",
};

export const u21KobeMatch = {
  id: "u21-next-7",
  status: "finished" as const,
  competition: "2026/27 U-21 Jリーグ 交流戦ラウンド 第3節",
  fixtureMeta: { competition: "2026/27 U-21 Jリーグ", stage: "交流戦ラウンド", roundLabel: "第3節" },
  kickoffAt: "2026-11-29T13:00:00+09:00",
  kickoffLabel: "13:00",
  venue: "味の素フィールド西が丘",
  isVerdyHome: true,
  homeTeamName: "東京ヴェルディU-21",
  awayTeamName: "U-21ヴィッセル神戸",
  homeScore: 1,
  awayScore: 3,
  scheduleNote: "2026年11月29日（日）／ 前半 1–0 ／ 後半 0–3（東京V－神戸）。実際のキックオフは13:03。神戸の開始時配置は未確認のためポジション別に掲載。",
};

export const u21KobeOfficialRecord: OfficialMatchRecord = {
  kickoff: "13:03",
  attendance: 562,
  weather: "晴",
  temperature: "13.5℃",
  humidity: "23%",
  referee: "美川 笙乃",
  assistantReferees: ["榎本 隆之助", "阿部 由仁"],
  fourthOfficial: "坂上 亮介",
  sourceUrl: u21KobeSources.match,
};

const home = u21KobeMatch.homeTeamName;
const away = u21KobeMatch.awayTeamName;

export const u21KobeGoals: MatchGoal[] = [
  { minute: "2'", scorer: "山田 剛綺", team: home },
  { minute: "51'", scorer: "濵﨑 健斗", team: away, assist: "浦 十藏" },
  { minute: "64'", scorer: "浦 十藏", team: away, assist: "伊藤 湊太" },
  { minute: "86'", scorer: "浦 十藏", team: away, assist: "大西 湊太" },
];

// 東京Vは4-4-2。DF・MFは左から、FWは公式表示順。
export const u21KobeHomeOfficialLineup: U21OfficialLineup = {
  formation: "4-4-2（観戦メモ）",
  starters: {
    GK: ["41 中村 圭佑"],
    DF: ["42 今井 健人", "79 井上 竜太", "83 松田 陸", "80 キム ヒョンウ"],
    MF: ["30 川村 楽人", "28 山本 丈偉", "89 食野 壮磨", "24 仲山 獅恩"],
    FW: ["84 山田 剛綺", "38 神田 奏真"],
  },
  bench: {
    GK: ["91 名和 優太朗"],
    DF: ["85 渡邉 春来", "86 カマラ シェック セザール"],
    MF: ["87 下吉 洸平", "88 木下 晴天", "90 川本 悠祐"],
    FW: ["51 大藤 颯太"],
  },
  // 交代後の配置は観戦メモ。46分・80分は交代選手が同じ位置に入り形は不変。
  formationPhases: {
    source: "観戦メモ",
    note: "69分以降、木下晴天（登録MF）はDF右で起用。川本悠祐は食野壮磨の位置に入った。",
    phases: [
      { label: "開始", formation: "4-4-2", rows: [[41], [42, 79, 83, 80], [30, 28, 89, 24], [84, 38]] },
      { label: "46分", formation: "4-4-2", rows: [[41], [42, 79, 83, 80], [30, 28, 89, 24], [51, 38]] },
      { label: "69分", formation: "4-4-2", rows: [[41], [42, 86, 85, 88], [30, 28, 90, 24], [51, 38]] },
      { label: "80分", formation: "4-4-2", rows: [[41], [42, 86, 85, 88], [30, 28, 90, 87], [51, 38]] },
    ],
  },
};

export const u21KobeAwayOfficialLineup: U21OfficialLineup = {
  starters: {
    GK: ["32 ウボング リチャード マンデー"],
    DF: ["42 本間 ジャスティン", "43 山田 海斗", "70 三谷 友浩", "57 入江 羚介"],
    MF: ["33 橋本 陸斗", "63 浅田 連", "38 浦 十藏", "28 濱﨑 健斗", "46 伊藤 湊太"],
    FW: ["53 渡辺 隼斗"],
  },
  bench: {
    GK: ["60 胡 云皓"],
    DF: ["65 菊池 謙剛", "66 西岡 鷹佑"],
    MF: ["58 大西 湊太", "61 井内 亮太朗", "62 上野 颯太", "64 花元 誉絆"],
    FW: [],
  },
};

export const u21KobeSubstitutions: MatchSubstitution[] = [
  { minute: "46'", team: home, playerOut: "山田 剛綺", playerIn: "大藤 颯太" },
  { minute: "65'", team: away, playerOut: "橋本 陸斗", playerIn: "上野 颯太" },
  { minute: "69'", team: home, playerOut: "井上 竜太", playerIn: "カマラ シェック セザール" },
  { minute: "69'", team: home, playerOut: "キム ヒョンウ", playerIn: "木下 晴天" },
  { minute: "69'", team: home, playerOut: "松田 陸", playerIn: "渡邉 春来" },
  { minute: "69'", team: home, playerOut: "食野 壮磨", playerIn: "川本 悠祐" },
  { minute: "72'", team: away, playerOut: "浅田 連", playerIn: "花元 誉絆" },
  { minute: "72'", team: away, playerOut: "濱﨑 健斗", playerIn: "大西 湊太" },
  { minute: "80'", team: home, playerOut: "仲山 獅恩", playerIn: "下吉 洸平" },
  { minute: "84'", team: away, playerOut: "本間 ジャスティン", playerIn: "西岡 鷹佑" },
  { minute: "84'", team: away, playerOut: "山田 海斗", playerIn: "菊池 謙剛" },
  { minute: "84'", team: away, playerOut: "渡辺 隼斗", playerIn: "井内 亮太朗" },
];

export const u21KobeCards: MatchCard[] = [
  { minute: "37'", player: "浅田 連", team: away, type: "yellow" },
];

/** 観戦メモ値（試合累計）。公式ページはシュート・CK・オフサイド・FKとも未掲載のため公式スタッツとは呼ばない。 */
export const u21KobeStats = [
  { label: "シュート", home: 8, away: 9 },
  { label: "オフサイド", home: 2, away: 0 },
  { label: "コーナーキック", home: 5, away: 3 },
  { label: "警告", home: 0, away: 1 },
  { label: "退場", home: 0, away: 0 },
];

/** 観戦メモ値（前半）。シュート・オフサイド・CKの順。 */
export const u21KobeFirstHalfStats = { home: [2, 2, 0], away: [3, 0, 1] };

const [fhHome, fhAway] = [u21KobeFirstHalfStats.home, u21KobeFirstHalfStats.away];

/** 試合詳細のレポート。レビュー・編集部の見方は編集コンテンツ、スタッツ・アシストは観戦メモ値。 */
export const u21KobeReport: U21MatchReport = {
  homeTeamName: home,
  goals: u21KobeGoals,
  stats: {
    title: "スタッツ（観戦メモ）",
    homeLabel: "東京V",
    awayLabel: "神戸",
    rows: u21KobeStats,
    note: `前半（シュート・オフサイド・CK）は東京V ${fhHome.join("・")}、神戸 ${fhAway.join("・")}。 公式ページにはこれらの数値が掲載されていない（「-」表示）ため、観戦メモの値です。フリーキック数は未掲載です。`,
  },
  review: {
    title: "開始2分に先制も、後半に神戸が3得点。1-3で逆転負け",
    paragraphs: [
      "開始2分、仲山獅恩のFKからのこぼれ球を山田剛綺が右足で決めて東京Vが先制した。中盤の攻防が激しく、両チームとも決定機らしい決定機はないまま、1-0で前半を折り返した。",
      "後半は神戸が攻勢を強めた。51分にポストのこぼれ球を濵﨑健斗が押し込んで同点とし、64分には伊藤湊太のクロスから、86分には大西湊太のクロスから、いずれも浦十藏がヘディングで決めて逆転・リードを広げた。",
      "東京Vも69分の4人交代などで攻勢に出たが、神戸GKウボングの好守もあり得点できず、1-3で敗れた。",
    ],
    editorialView: "前半に先制した東京Vは、後半に神戸の3得点を許した。後半の3失点のうち、64分と86分はクロスからのヘディングだった。試合全体のシュート数は東京V8本、神戸9本（観戦メモ）で、数字上の差は小さかった。",
  },
  supplement: {
    paragraphs: [
      "スコア・得点者・得点時間・警告・入場者数・天候はJリーグ公式試合ページと照合しました。交代の時間・審判・アシスト・スタッツは観戦メモに基づき、公式ページでは確認できていません。東京Vのフォーメーション（4-4-2）も観戦メモに基づきます。神戸の開始時配置は未確認のため、ポジション別の掲載です。",
    ],
    links: [{ label: "Jリーグ公式試合ページ", href: u21KobeSources.match }],
  },
};
