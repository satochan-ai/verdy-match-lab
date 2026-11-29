import type { ActualLineup, Match, PredictedLineup } from "@/types/domain";
import { machidaStrategies } from "../match/machida-preview.ts";

const homeTeam = { id: "fc-machida-zelvia", name: "FC町田ゼルビア", isVerdy: false };
const awayTeam = { id: "verdy", name: "東京ヴェルディ", isVerdy: true };
const summaryUrl = "https://www.jleague.jp/match/j1/2026/112927/";
const profile = { formation: "", characteristics: { attack: "", defense: "" }, keyPlayers: [], recentTrend: "" };

// 各グループは本人の観戦メモに合わせ、左から右の順。公式ページの掲載順ではない。
const homeStarters = {
  GK: ["1 谷 晃生"],
  DF: ["3 昌子 源", "24 キム ミンテ", "50 岡村 大八"],
  MF: ["7 相馬 勇紀", "31 ネタ ラヴィ", "16 前 寛之", "6 望月 ヘンリー海輝"],
  FW: ["20 西村 拓真", "99 テテ イェンギ", "15 ミッチェル デューク"],
};
const awayStarters = {
  GK: ["1 マテウス"],
  DF: ["18 溝口 修平", "29 佐古 真礼", "4 林 尚輝", "22 内田 陽介"],
  MF: ["14 福田 湧矢", "10 森田 晃樹", "16 平川 怜", "7 松橋 優安"],
  FW: ["33 一美 和成", "9 染野 唯月"],
};
const homeBench = {
  GK: ["13 守田 達弥", "66 コッホ アキ"],
  DF: [],
  MF: ["18 下田 北斗", "23 白崎 凌兵"],
  FW: ["8 仙頭 啓矢", "34 徳村 楓大"],
};
const awayBench = {
  GK: ["21 長沢 祐弥"],
  DF: ["15 鈴木 海音", "35 田邉 秀斗"],
  MF: ["2 柴戸 海", "8 齋藤 功佑"],
  FW: ["11 山見 大登", "25 熊取谷 一星", "27 白井 亮丞", "45 寺沼 星文"],
};

// 三策は試合前の狙いに対する、公式記録と本人の観戦メモ上の事実だけで判定する。
const planReviews = [
  { result: "miss", resultComment: "町田は3分・15分の望月ヘンリー海輝のアシストで2点、60分に相馬勇紀のクロスから1点、89分に仙頭啓矢のパスから1点。計4失点で、町田のゴール期待値は3.00だった。" },
  { result: "partial", resultComment: "川村楽人は先発にもベンチにも入らず、左MFは福田湧矢だった。50分は溝口修平のクロスを白井亮丞が左足で決めた。" },
  { result: "partial", resultComment: "後半開始時に3人を同じ位置で交代し、50分に白井が得点。その後は60分と89分に失点し、66分・73分・90+3分の交代でも得点は増えなかった。" },
] as const;

export const machidaResult = {
  id: "sched-machida-j1",
  homeTeam,
  awayTeam,
  isVerdyHome: false,
  kickoffAt: "2026-11-29T16:03:00+09:00",
  venue: "町田GIONスタジアム",
  status: "finished",
  homeScore: 4,
  awayScore: 1,
  timeSegment: null,
  fixtureMeta: { competition: "2026 J1リーグ", roundLabel: "第17節" },
  verdyProfile: profile,
  opponentProfile: profile,
  matchNotes: [
    "前半2–0、後半2–1。東京Vの新井悠太は出場停止としてJリーグ公式に表示された。",
    "時刻は公式記録に従う。観戦メモでは、デュークの得点が16分、徳村の交代が62分、後半開始時の東京V3人交代が46分。",
  ],
  focusPoints: ["東京Vの左右の配置と交代後の配置", "町田のクロスと交代後のテテ イェンギの位置"],
  strategies: machidaStrategies.map((strategy, index) => ({ ...strategy, ...planReviews[index] })),
  officialRecord: {
    kickoff: "16:03", attendance: 11062, weather: "晴れ", temperature: "10.3℃", humidity: "34%",
    referee: "福島 孝一郎", assistantReferees: ["三原 純", "津野 洋平"], fourthOfficial: "谷本 涼",
    varReferee: "荒木 友輔", assistantVarReferee: "安藤 康平",
    sourceUrl: summaryUrl,
  },
  goals: [
    { minute: "3'", scorer: "西村 拓真", assist: "望月 ヘンリー海輝", team: homeTeam.name },
    { minute: "15'", scorer: "ミッチェル デューク", assist: "望月 ヘンリー海輝", team: homeTeam.name },
    { minute: "50'", scorer: "白井 亮丞", assist: "溝口 修平", team: awayTeam.name },
    { minute: "60'", scorer: "テテ イェンギ", assist: "相馬 勇紀", team: homeTeam.name },
    { minute: "89'", scorer: "テテ イェンギ", assist: "仙頭 啓矢", team: homeTeam.name },
  ],
  cards: [
    { minute: "64'", player: "染野 唯月", team: awayTeam.name, type: "yellow" },
    { minute: "70'", player: "福田 湧矢", team: awayTeam.name, type: "yellow" },
  ],
  substitutions: [
    { minute: "45'", team: awayTeam.name, playerOut: "一美 和成", playerIn: "白井 亮丞" },
    { minute: "45'", team: awayTeam.name, playerOut: "松橋 優安", playerIn: "熊取谷 一星" },
    { minute: "45'", team: awayTeam.name, playerOut: "内田 陽介", playerIn: "田邉 秀斗" },
    { minute: "61'", team: homeTeam.name, playerOut: "西村 拓真", playerIn: "徳村 楓大" },
    { minute: "66'", team: awayTeam.name, playerOut: "平川 怜", playerIn: "齋藤 功佑" },
    { minute: "73'", team: awayTeam.name, playerOut: "福田 湧矢", playerIn: "山見 大登" },
    { minute: "82'", team: homeTeam.name, playerOut: "ミッチェル デューク", playerIn: "仙頭 啓矢" },
    { minute: "82'", team: homeTeam.name, playerOut: "ネタ ラヴィ", playerIn: "下田 北斗" },
    { minute: "90+1'", team: homeTeam.name, playerOut: "前 寛之", playerIn: "白崎 凌兵" },
    { minute: "90+3'", team: awayTeam.name, playerOut: "染野 唯月", playerIn: "寺沼 星文" },
  ],
  actualLineups: {
    home: { starters: homeStarters, bench: homeBench, manager: "黒田 剛" },
    away: { starters: awayStarters, bench: awayBench, manager: "相馬 直樹" },
  },
  // Jリーグ公式の通算値。パス成功率・走行距離は表示どおりに保持する。
  matchStats: {
    sourceUrl: summaryUrl,
    home: { shots: 21, shotsOnTarget: 6, possession: "54%", passSuccessRate: "82.5%", distance: "120.77km", sprints: 115, offsides: 0, corners: 2, freeKicks: 8, yellowCards: 0, redCards: 0 },
    away: { shots: 8, shotsOnTarget: 5, possession: "46%", passSuccessRate: "78.4%", distance: "122.39km", sprints: 111, offsides: 4, corners: 5, freeKicks: 15, yellowCards: 2, redCards: 0 },
  },
} satisfies Match;

/** MatchStatsに項目が無いxGと前半の内訳。前半は本人の観戦メモ由来、通算値は公式と一致確認済み。 */
export const machidaExtraStats = {
  fullTime: { home: { xg: 3.0, shots: 21, shotsOnTarget: 6, possession: "54%" }, away: { xg: 0.58, shots: 8, shotsOnTarget: 5, possession: "46%" } },
  firstHalf: { home: { xg: 1.92, shots: 12, shotsOnTarget: 3, possession: "55%" }, away: { xg: 0.21, shots: 4, shotsOnTarget: 2, possession: "45%" } },
};

function buildPhases(
  { starters, bench }: ActualLineup,
  phases: { label: string; formation: string; rows: number[][] }[],
): { label: string; lineup: PredictedLineup }[] {
  const roster = new Map(
    (["GK", "DF", "MF", "FW"] as const).flatMap((position) =>
      [...starters[position], ...bench[position]].map((player) => {
        const [number, ...name] = player.split(" ");
        return [Number(number), { number: Number(number), name: name.join(" "), position }] as const;
      }),
    ),
  );
  return phases.map(({ label, formation, rows }) => ({
    label,
    lineup: { formation, starters: rows.flat().map((number) => roster.get(number)!) },
  }));
}

// GKから前線の順。各行は攻撃方向を上にしたときのチーム視点の左から右。
// 開始配置は本人の観戦メモ、変化は公式の交代と、出た選手の位置に入った観戦メモに基づく。
export const machidaFormationPhases = {
  home: buildPhases(machidaResult.actualLineups.home, [
    { label: "開始", formation: "3-4-2-1", rows: [[1], [3, 24, 50], [7, 31, 16, 6], [20, 99], [15]] },
    { label: "61分", formation: "3-4-2-1", rows: [[1], [3, 24, 50], [7, 31, 16, 6], [34, 99], [15]] },
    { label: "82分", formation: "3-4-2-1", rows: [[1], [3, 24, 50], [7, 18, 16, 6], [34, 8], [99]] },
    { label: "90+1分", formation: "3-4-2-1", rows: [[1], [3, 24, 50], [7, 18, 23, 6], [34, 8], [99]] },
  ]),
  away: buildPhases(machidaResult.actualLineups.away, [
    { label: "開始", formation: "4-4-2", rows: [[1], [18, 29, 4, 22], [14, 10, 16, 7], [33, 9]] },
    { label: "45分", formation: "4-4-2", rows: [[1], [18, 29, 4, 35], [14, 10, 16, 25], [27, 9]] },
    { label: "66分", formation: "4-4-2", rows: [[1], [18, 29, 4, 35], [14, 10, 8, 25], [27, 9]] },
    { label: "73分", formation: "4-4-2", rows: [[1], [18, 29, 4, 35], [11, 10, 8, 25], [27, 9]] },
    { label: "90+3分", formation: "4-4-2", rows: [[1], [18, 29, 4, 35], [11, 10, 8, 25], [27, 45]] },
  ]),
};
