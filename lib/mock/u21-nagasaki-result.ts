import type { MatchCard, MatchGoal, MatchSubstitution, OfficialMatchRecord } from "@/types/domain";
import type { U21MatchReport, U21OfficialLineup } from "./u21";

// Jリーグ公式記録: https://data.j-league.or.jp/SFMS02/?match_card_id=35156
export const u21NagasakiMatch = {
  id: "u21-next-8", status: "finished" as const,
  competition: "2026/27 U-21 Jリーグ 交流戦ラウンド 第4節",
  fixtureMeta: { competition: "2026/27 U-21 Jリーグ", stage: "交流戦ラウンド", roundLabel: "第4節" },
  kickoffAt: "2026-12-06T13:00:00+09:00", kickoffLabel: "13:00",
  venue: "PEACE STADIUM Connected by SoftBank", isVerdyHome: false,
  homeTeamName: "U-21V・ファーレン長崎", awayTeamName: "東京ヴェルディU-21", homeScore: 1, awayScore: 2,
  scheduleNote: "2026年12月6日（日）／前半 1–1 ／後半 0–1（長崎－東京V）。実際のキックオフは13:03。スタメンのポジション区分は公式記録、配置は観戦記録。",
};
export const u21NagasakiOfficialRecord: OfficialMatchRecord = {
  kickoff: "13:03", attendance: 1259, weather: "雨", temperature: "22.6℃", humidity: "90%", referee: "津野 洋平", assistantReferees: ["黒澤 央", "坂本 宗杜"], fourthOfficial: "金丸 拓哉", sourceUrl: "https://data.j-league.or.jp/SFMS02/?match_card_id=35156",
};
const home = u21NagasakiMatch.homeTeamName, away = u21NagasakiMatch.awayTeamName;
export const u21NagasakiHomeOfficialLineup: U21OfficialLineup = {
  starters: { GK: ["13 波多野 豪"], DF: ["3 ノ ヒョンジュン", "4 エドゥアルド", "5 竹野 隼人"], MF: ["2 翁長 聖", "6 山田 陸", "7 保田 堅心", "8 中村 慶太", "10 松本 天夢", "18 徳山 湧哉"], FW: ["9 ジョナタン ジュニオール"] },
  bench: { GK: ["1 立石 珠子"], DF: ["15 高野 匠人"], MF: ["14 鳥越 朔太郎", "16 藤川 大和", "17 峰尾 隆之介", "19 桑原 颯太郎"], FW: ["11 洪 怜鎭"] },
  formationPhases: { source: "観戦記録", note: "交代選手は同じ位置に入り、90+6分の交代は脳振盪交代。", phases: [
    { label: "開始", formation: "3-4-2-1", rows: [[13], [5, 4, 3], [8, 7, 6, 2], [18, 10], [9]] },
    { label: "34分", formation: "3-4-2-1", rows: [[13], [5, 15, 3], [8, 7, 6, 2], [18, 10], [9]] },
    { label: "46分", formation: "3-4-2-1", rows: [[13], [5, 15, 3], [8, 7, 6, 16], [18, 10], [9]] },
    { label: "68分", formation: "3-4-2-1", rows: [[13], [19, 15, 3], [11, 7, 6, 16], [18, 10], [9]] },
    { label: "84分", formation: "3-4-2-1", rows: [[13], [19, 15, 3], [11, 14, 6, 16], [18, 10], [9]] },
    { label: "90+6分", formation: "3-4-2-1", rows: [[13], [19, 15, 3], [17, 14, 6, 16], [18, 10], [9]] },
  ] },
};
export const u21NagasakiAwayOfficialLineup: U21OfficialLineup = {
  starters: { GK: ["41 中村 圭佑"], DF: ["85 渡邉 春来", "28 山本 丈偉", "86 カマラ シェック セザール"], MF: ["88 木下 晴天", "42 今井 健人", "90 川本 悠祐", "30 川村 楽人"], FW: ["38 神田 奏真", "51 大藤 颯太", "24 仲山 獅恩"] },
  bench: { GK: ["91 高居 丈流"], DF: [], MF: ["87 下吉 洸平"], FW: ["97 七久保 優", "98 沼田 晃人"] },
  formationPhases: { source: "観戦記録", note: "交代選手は同じ位置に入った。", phases: [
    { label: "開始", formation: "3-4-2-1", rows: [[41], [86, 28, 85], [30, 90, 42, 88], [24, 38], [51]] },
    { label: "79分", formation: "3-4-2-1", rows: [[41], [86, 28, 85], [30, 87, 42, 88], [24, 38], [51]] },
    { label: "87分", formation: "3-4-2-1", rows: [[41], [86, 28, 85], [30, 87, 42, 97], [24, 38], [51]] },
    { label: "90+6分", formation: "3-4-2-1", rows: [[41], [86, 28, 98], [30, 87, 42, 97], [24, 38], [51]] },
  ] },
};
// アシストは観戦情報。公式記録では確認できないため公式記録欄には含めない。
export const u21NagasakiGoals: MatchGoal[] = [
  { minute: "23'", scorer: "大藤 颯太", team: away }, { minute: "32'", scorer: "エドゥアルド", team: home }, { minute: "86'", scorer: "大藤 颯太", team: away },
];
export const u21NagasakiCards: MatchCard[] = [
  { minute: "35'", player: "竹野 隼人", team: home, type: "yellow" }, { minute: "70'", player: "木下 晴天", team: away, type: "yellow" }, { minute: "71'", player: "カマラ シェック セザール", team: away, type: "yellow" },
];
export const u21NagasakiSubstitutions: MatchSubstitution[] = [
  { minute: "34'", team: home, playerOut: "エドゥアルド", playerIn: "高野 匠人" },
  { minute: "46'", team: home, playerOut: "翁長 聖", playerIn: "藤川 大和" },
  { minute: "68'", team: home, playerOut: "中村 慶太", playerIn: "洪 怜鎭" },
  { minute: "68'", team: home, playerOut: "竹野 隼人", playerIn: "桑原 颯太郎" },
  { minute: "79'", team: away, playerOut: "川本 悠祐", playerIn: "下吉 洸平" },
  { minute: "84'", team: home, playerOut: "保田 堅心", playerIn: "鳥越 朔太郎" },
  { minute: "87'", team: away, playerOut: "木下 晴天", playerIn: "七久保 優" },
  { minute: "90'+6", team: home, playerOut: "洪 怜鎭", playerIn: "峰尾 隆之介" },
  { minute: "90'+6", team: away, playerOut: "渡邉 春来", playerIn: "沼田 晃人" },
];
export const u21NagasakiReport: U21MatchReport = {
  homeTeamName: home, goals: u21NagasakiGoals,
  stats: { title: "公式スタッツ", homeLabel: "長崎", awayLabel: "東京V", rows: [
    { label: "シュート", home: 17, away: 8 }, { label: "コーナーキック", home: 6, away: 4 }, { label: "フリーキック", home: 12, away: 17 }, { label: "選手の警告", home: 1, away: 2 }, { label: "退場", home: 0, away: 0 },
  ], note: "公式記録に掲載された項目。警告は選手のみ。東京V監督にも70分に警告。" },
  review: { title: "大藤の2得点で東京Vが2–1の勝利", paragraphs: ["23分に大藤颯太が先制し、32分にエドゥアルドが同点。1–1で前半を終え、86分に大藤が勝ち越した。", "観戦情報では、先制点は山本のスルーパスから、決勝点は木下の右サイドからの折り返しによるもの。"], editorialView: "大藤の2得点で勝利した。" },
  supplement: { paragraphs: ["得点・選手・交代・警告・スタッツはJリーグ公式記録。アシストと得点の状況は観戦情報であり、公式記録では確認していません。両チームの開始時および交代後の配置は観戦記録に基づきます。長崎の90分+6の交代は脳振盪交代。"], links: [{ label: "Jリーグ公式記録", href: u21NagasakiOfficialRecord.sourceUrl! }] },
};
