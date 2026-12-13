import type { ActualLineup, Match, PredictedLineup } from "@/types/domain";

const homeTeam = { id: "gamba-osaka", name: "ガンバ大阪", isVerdy: false };
const awayTeam = { id: "verdy", name: "東京ヴェルディ", isVerdy: true };
const sourceUrl = "https://www.jleague.jp/match/j1/2026/121203/";
const profile = { formation: "", characteristics: { attack: "", defense: "" }, keyPlayers: [], recentTrend: "" };
const home: ActualLineup = {
  starters: { GK: ["22 一森 純"], DF: ["47 中野 伸哉", "4 中谷 進之介", "19 池谷 銀姿郎", "28 藤原 奏哉"], MF: ["78 フアンペ", "13 安部 柊斗", "35 當野 泰生"], FW: ["8 食野 亮太郎", "17 山下 諒也", "23 デニス ヒュメット"] },
  bench: { GK: ["1 東口 順昭"], DF: ["2 福岡 将太", "21 初瀬 亮"], MF: ["10 倉田 秋", "15 岸本 武流", "16 鈴木 徳真"], FW: ["11 イッサム ジェバリ", "37 中積 爲", "41 土信田 悠生"] }, manager: "明神 智和",
};
const away: ActualLineup = {
  starters: { GK: ["1 マテウス"], DF: ["18 溝口 修平", "29 佐古 真礼", "4 林 尚輝", "22 内田 陽介"], MF: ["25 熊取谷 一星", "16 平川 怜", "10 森田 晃樹", "14 福田 湧矢"], FW: ["27 白井 亮丞", "33 一美 和成"] },
  bench: { GK: ["21 長沢 祐弥"], DF: ["15 鈴木 海音", "96 チョ ユミン"], MF: ["8 齋藤 功佑", "24 仲山 獅恩", "40 新井 悠太"], FW: ["9 染野 唯月", "11 山見 大登", "45 寺沼 星文"] }, manager: "相馬 直樹",
};
export const gambaResult = {
  id: "sched-gamba-j1", homeTeam, awayTeam, isVerdyHome: false,
  kickoffAt: "2026-12-12T16:03:00+09:00", venue: "パナソニック スタジアム 吹田", status: "finished", homeScore: 1, awayScore: 0, timeSegment: null,
  fixtureMeta: { competition: "2026 J1リーグ", roundLabel: "第19節" }, verdyProfile: profile, opponentProfile: profile,
  matchNotes: [], focusPoints: [],
  strategies: [
    { orderNo: 1, title: "立ち上がりを制し、先制点を奪う", description: "最初の15分を無失点で入り、先制を狙う。", result: "miss", resultComment: "15分までは無失点だったが、23分に先制を許し無得点に終わった。" },
    { orderNo: 2, title: "ガンバの保持を寸断し、球際で上回る", description: "保持を制限し、球際で優位に立つ。", result: "partial", resultComment: "シュート13対5、チャンスクリエイト12対6と上回った一方、支配率46%、こぼれ球28対36、1対1勝利13対17。失点は自陣のボールロストから生まれた。" },
    { orderNo: 3, title: "終盤の交代設計で逃げ切る", description: "交代を活用してリードを守る。", result: "miss", resultComment: "守るリードを得られなかった。後半はシュート7対0と上回ったが同点には届かなかった。" },
  ],
  officialRecord: { kickoff: "16:03", attendance: 29114, weather: "晴れ", temperature: "15.4℃", humidity: "56%", referee: "木村 博之", sourceUrl },
  goals: [{ minute: "23'", scorer: "デニス ヒュメット", team: homeTeam.name }],
  cards: [{ minute: "34'", player: "中谷 進之介", team: homeTeam.name, type: "yellow" }, { minute: "81'", player: "安部 柊斗", team: homeTeam.name, type: "yellow" }],
  substitutions: [
    { minute: "56'", team: awayTeam.name, playerOut: "福田 湧矢", playerIn: "新井 悠太" },
    { minute: "56'", team: awayTeam.name, playerOut: "一美 和成", playerIn: "染野 唯月" },
    { minute: "56'", team: homeTeam.name, playerOut: "中野 伸哉", playerIn: "初瀬 亮" },
    { minute: "56'", team: homeTeam.name, playerOut: "食野 亮太郎", playerIn: "イッサム ジェバリ" },
    { minute: "64'", team: homeTeam.name, playerOut: "當野 泰生", playerIn: "岸本 武流" },
    { minute: "64'", team: homeTeam.name, playerOut: "フアンペ", playerIn: "鈴木 徳真" },
    { minute: "70'", team: awayTeam.name, playerOut: "平川 怜", playerIn: "齋藤 功佑" },
    { minute: "70'", team: awayTeam.name, playerOut: "白井 亮丞", playerIn: "山見 大登" },
    { minute: "82'", team: awayTeam.name, playerOut: "熊取谷 一星", playerIn: "寺沼 星文" },
    { minute: "88'", team: homeTeam.name, playerOut: "デニス ヒュメット", playerIn: "倉田 秋" },
  ],
  actualLineups: { home, away },
  matchStats: { sourceUrl, home: { shots: 5, shotsOnTarget: 3, possession: "54%", passSuccessRate: "75.5%", distance: "119.5km", sprints: 122, offsides: 5, corners: 1, freeKicks: 21, fouls: 7, yellowCards: 2, redCards: 0 }, away: { shots: 13, shotsOnTarget: 7, possession: "46%", passSuccessRate: "73.1%", distance: "122.2km", sprints: 118, offsides: 2, corners: 4, freeKicks: 9, fouls: 16, yellowCards: 0, redCards: 0 } },
} satisfies Match;

function phases(lineup: ActualLineup, list: { label: string; formation: string; rows: number[][] }[]): { label: string; lineup: PredictedLineup }[] {
  const roster = new Map((["GK", "DF", "MF", "FW"] as const).flatMap(position => [...lineup.starters[position], ...lineup.bench[position]].map(player => {
    const [number, ...name] = player.split(" ");
    return [Number(number), { number: Number(number), name: name.join(" "), position }] as const;
  })));
  return list.map(({ label, formation, rows }) => ({ label, lineup: { formation, starters: rows.flat().map(number => {
    const player = roster.get(number); if (!player) throw new Error("Unknown player: " + number); return player;
  }) } }));
}
// 配置は本人の観戦記録。各行はチーム視点で左から右。
export const gambaFormationPhases = {
  away: phases(away, [
    { label: "開始", formation: "4-4-2", rows: [[1], [18,29,4,22], [25,16,10,14], [27,33]] },
    { label: "56分", formation: "4-4-2", rows: [[1], [18,29,4,22], [25,16,10,40], [27,9]] },
    { label: "62分", formation: "4-4-2", rows: [[1], [18,29,4,22], [40,16,10,25], [27,9]] },
    { label: "70分", formation: "4-4-2", rows: [[1], [18,29,4,22], [40,10,8,25], [11,9]] },
    { label: "82分", formation: "4-4-2", rows: [[1], [18,29,4,22], [40,10,8,11], [9,45]] },
  ]),
  home: phases(home, [
    { label: "開始", formation: "4-2-3-1", rows: [[22], [47,4,19,28], [78,13], [8,35,17], [23]] },
    { label: "56分", formation: "4-2-3-1", rows: [[22], [21,4,19,28], [78,13], [35,11,17], [23]] },
    { label: "64分", formation: "4-2-3-1", rows: [[22], [21,4,19,28], [16,13], [17,11,15], [23]] },
    { label: "88分", formation: "4-2-3-1", rows: [[22], [21,4,19,28], [16,13], [17,10,15], [11]] },
  ]),
};
