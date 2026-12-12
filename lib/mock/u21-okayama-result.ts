import type { MatchCard, MatchGoal, MatchSubstitution, OfficialMatchRecord } from "@/types/domain";
import type { U21MatchReport, U21OfficialLineup } from "./u21";

// 73分はユーザー指定。公式試合経過ではカマラ→沼田は70分。
// 公式試合経過: https://www.jleague.jp/match/u-21/2026/121216/
export const u21OkayamaMatch = {
  id: "u21-next-9", status: "finished" as const,
  competition: "2026/27 U-21 Jリーグ 交流戦ラウンド 第5節",
  fixtureMeta: { competition: "2026/27 U-21 Jリーグ", stage: "交流戦ラウンド", roundLabel: "第5節" },
  kickoffAt: "2026-12-12T13:00:00+09:00", kickoffLabel: "13:00", venue: "AGFフィールド", isVerdyHome: true,
  homeTeamName: "東京ヴェルディU-21", awayTeamName: "U-21ファジアーノ岡山", homeScore: 2, awayScore: 2,
  scheduleNote: "前半 1–1／後半 1–1。実際のキックオフは13:03。",
};
const home = u21OkayamaMatch.homeTeamName, away = u21OkayamaMatch.awayTeamName;
export const u21OkayamaOfficialRecord: OfficialMatchRecord = { kickoff: "13:03", attendance: 357, weather: "曇", temperature: "15.6℃", humidity: "47%", referee: "武中 俊樹", sourceUrl: "https://www.jleague.jp/match/u-21/2026/121216/" };
// 控えと背番号はJリーグ公式ページのラインナップ情報。
export const u21OkayamaHomeOfficialLineup: U21OfficialLineup = {
  starters: { GK: ["41 中村 圭佑"], DF: ["85 渡邉 春来", "28 山本 丈偉", "86 カマラ シェック セザール"], MF: ["42 今井 健人", "90 川本 悠祐", "88 木下 晴天", "30 川村 楽人"], FW: ["97 七久保 優", "51 大藤 颯太", "87 下吉 洸平"] },
  bench: { GK: ["61 高橋 恒輝"], DF: ["92 原田 爽潤"], MF: ["89 澤邉 奏平"], FW: ["93 大井 然", "98 沼田 晃人"] },
  formationPhases: { source: "本人観戦情報", note: "73分は登録指示による時刻。Jリーグ公式試合経過では交代は70分と表示されています。", phases: [
    { label: "開始", formation: "3-4-2-1", rows: [[41], [86, 28, 85], [30, 90, 42, 88], [97, 87], [51]] },
    { label: "73分", formation: "4-2-3-1", rows: [[41], [42, 28, 85, 88], [90, 87], [30, 98, 97], [51]] },
    { label: "82分", formation: "4-2-3-1", rows: [[41], [42, 28, 85, 88], [90, 87], [30, 98, 93], [51]] },
  ] },
};
export const u21OkayamaAwayOfficialLineup: U21OfficialLineup = {
  starters: { GK: ["1 松田 駿"], DF: ["44 松本 優輝", "3 千田 遼", "15 藤井 葉大"], MF: ["24 万代 瑛飛", "34 西村 惇希", "22 堤 清史郎", "32 行友 翔音"], FW: ["10 末宗 寛士郎", "33 元野 蒼空", "31 安西 来起"] },
  bench: { GK: ["50 徳田 晃大"], DF: ["45 槙野 海斗"], MF: ["35 仁科 碧人", "41 戸田 陸翔"], FW: ["21 岡﨑 葵", "51 岡田 歩夢"] },
};
export const u21OkayamaGoals: MatchGoal[] = [
  { minute: "9'", scorer: "木下 晴天", team: home }, { minute: "45+5'", scorer: "堤 清史郎", team: away },
  { minute: "52'", scorer: "末宗 寛士郎", team: away }, { minute: "63'", scorer: "七久保 優", team: home },
];
export const u21OkayamaCards: MatchCard[] = [
  { minute: "69'", player: "カマラ シェック セザール", team: home, type: "yellow" },
  { minute: "73'", player: "山本 丈偉", team: home, type: "yellow" }, { minute: "77'", player: "末宗 寛士郎", team: away, type: "yellow" },
  { minute: "88'", player: "今井 健人", team: home, type: "yellow" },
];
export const u21OkayamaSubstitutions: MatchSubstitution[] = [
  { minute: "46'", team: away, playerOut: "元野 蒼空", playerIn: "岡田 歩夢" },
  { minute: "73'", team: home, playerOut: "カマラ シェック セザール", playerIn: "沼田 晃人" },
  { minute: "82'", team: home, playerOut: "七久保 優", playerIn: "大井 然" },
  { minute: "83'", team: away, playerOut: "万代 瑛飛", playerIn: "岡﨑 葵" },
];
export const u21OkayamaReport: U21MatchReport = {
  homeTeamName: home, goals: u21OkayamaGoals,
  stats: { title: "DAZN放送画面のスタッツ", homeLabel: "東京V", awayLabel: "岡山", rows: [
    {label:"得点（前半）",home:1,away:1},{label:"得点（後半）",home:1,away:1},{label:"得点（全体）",home:2,away:2},
    {label:"シュート（前半）",home:6,away:5},{label:"シュート（後半）",home:7,away:5},{label:"シュート（全体）",home:13,away:10},
    {label:"オフサイド（前半）",home:0,away:2},{label:"オフサイド（後半）",home:0,away:1},{label:"オフサイド（全体）",home:0,away:3},
    {label:"CK（前半）",home:1,away:1},{label:"CK（後半）",home:3,away:2},{label:"CK（全体）",home:4,away:3},
    {label:"警告（前半）",home:0,away:0},{label:"警告（後半）",home:3,away:1},{label:"警告（全体）",home:3,away:1},
    {label:"退場（前半）",home:0,away:0},{label:"退場（後半）",home:0,away:0},{label:"退場（全体）",home:0,away:0},
  ], note: "出典：本人提供のDAZN放送画面（IMG_7459.jpeg、IMG_7462.jpeg）。後半は全体から前半を差し引いた算出値。公式記録とは別の集計です。" },
  review: { title: "七久保の同点弾で2–2", paragraphs: ["9分に木下が先制。前半終了間際に堤が同点とし、52分に末宗が逆転した。63分に七久保が同点に追いついた。", "本人観戦情報では、先制点は左WB川村のドリブルからのクロスを右WB木下が頭で合わせ、岡山の同点弾は行友のFKから堤がヘディング。東京Vの同点弾は下吉のロングパスを受けた七久保がドリブルからシュートを決めた。末宗の得点のアシストは未確認。", "本人観戦情報では、カマラから沼田への交代に伴い3-4-2-1から4-2-3-1へ移行し、82分は七久保から大井へ右MFを交代して布陣を維持した。"], editorialView: "下吉のシャドーから中央MF、今井の中央MFから左SBへの移動は、複数ポジションを担う育成面の注目点と考えられる。布陣変更の狙いや効果は確認できていない。同点弾は変更前の63分に生まれている。" },
  supplement: { paragraphs: ["得点・先発と、時刻の差異を除く交代情報はJリーグ公式ページ。アシストと得点経路、配置は本人観戦情報です。控え・背番号・主審・警告時刻はJリーグ公式ページを確認。カマラから沼田への交代は指示に従い73分と記載していますが、Jリーグ公式ページの試合経過とラインナップでは70分と表示されています。"], links: [{label:"Jリーグ公式試合経過",href:"https://www.jleague.jp/match/u-21/2026/121216/"}] },
};
