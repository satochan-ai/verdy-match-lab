import type { ActualLineup, Match, PredictedLineup } from "@/types/domain";
import { kyotoStrategies } from "../match/kyoto-preview.ts";

const homeTeam = { id: "verdy", name: "東京ヴェルディ", isVerdy: true };
const awayTeam = { id: "kyoto-sanga", name: "京都サンガF.C.", isVerdy: false };
const sourceUrl = "https://www.jleague.jp/match/j1/2026/120504/";
const profile = { formation: "", characteristics: { attack: "", defense: "" }, keyPlayers: [], recentTrend: "" };
const home = {
  starters: { GK: ["1 マテウス"], DF: ["18 溝口 修平", "29 佐古 真礼", "4 林 尚輝", "22 内田 陽介"], MF: ["25 熊取谷 一星", "16 平川 怜", "10 森田 晃樹", "14 福田 湧矢"], FW: ["27 白井 亮丞", "33 一美 和成"] },
  bench: { GK: ["21 長沢 祐弥"], DF: ["15 鈴木 海音", "96 チョ ユミン"], MF: ["2 柴戸 海", "7 松橋 優安", "8 齋藤 功佑"], FW: ["9 染野 唯月", "11 山見 大登", "13 山田 剛綺"] }, manager: "相馬 直樹",
};
const away = {
  starters: { GK: ["90 ハウス"], DF: ["62 志知 孝明", "50 鈴木 義宜", "5 アピアタウィア 久"], MF: ["48 中野 瑠馬", "6 ジョアン ペドロ", "24 諸岡 裕人", "44 佐藤 響", "77 新井 晴樹"], FW: ["23 加藤 拓己", "9 ラファエル エリアス"] },
  bench: { GK: ["1 太田 岳志"], DF: ["40 石田 侑資", "60 山中 亮輔"], MF: ["7 奥川 雅也", "10 福岡 慎平", "18 松田 天馬", "25 尹 星俊"], FW: ["38 エベルトン マセイオ", "93 長沢 駿"] }, manager: "ランコ ポポヴィッチ",
};
const reviews = [
  { result: "partial", resultComment: "京都は枠内シュート0本、新井は得点に関与しなかった。新井への供給を遮断できたかは未確認。左MFは予想の福田ではなく熊取谷で、溝口・平川の担当は想定どおりだった。" },
  { result: "partial", resultComment: "決勝点は左からの溝口のクロスで生まれた。クロスの高さは未確認。こぼれ球奪取は26–38で京都が上回った。一方、DAZN放送の平均奪取位置は東京V35.9m・京都33.3m、アタッキングサードでの奪取割合は9%・3%だった。" },
  { result: "partial", resultComment: "先手を取ったのは61分の京都で、東京Vは66分と74分に交代した。一方、先制後のリード維持には成功した。" },
] as const;
export const kyotoResult = {
  id: "sched-kyoto", homeTeam, awayTeam, isVerdyHome: true,
  kickoffAt: "2026-12-05T14:03:00+09:00", venue: "味の素スタジアム", status: "finished", homeScore: 1, awayScore: 0, timeSegment: null,
  fixtureMeta: { competition: "2026 J1リーグ", roundLabel: "第18節" }, verdyProfile: profile, opponentProfile: profile,
  matchNotes: ["前半0–0。公式予定キックオフは14:00、実際は14:03。"], focusPoints: [],
  strategies: kyotoStrategies.map((strategy, index) => ({ ...strategy, ...reviews[index] })),
  officialRecord: { kickoff: "14:03", attendance: 11417, weather: "晴れ", temperature: "18.3℃", humidity: "38%", sourceUrl },
  goals: [{ minute: "50'", scorer: "一美 和成", assist: "溝口 修平", team: homeTeam.name }],
  cards: [
    { minute: "36'", player: "森田 晃樹", team: homeTeam.name, type: "yellow" },
    { minute: "58'", player: "ジョアン ペドロ", team: awayTeam.name, type: "yellow" },
    { minute: "77'", player: "諸岡 裕人", team: awayTeam.name, type: "yellow" },
    { minute: "84'", player: "アピアタウィア 久", team: awayTeam.name, type: "yellow" },
    { minute: "90+1'", player: "ラファエル エリアス", team: awayTeam.name, type: "yellow" },
  ],
  substitutions: [
    { minute: "61'", team: awayTeam.name, playerOut: "中野 瑠馬", playerIn: "長沢 駿" },
    { minute: "61'", team: awayTeam.name, playerOut: "加藤 拓己", playerIn: "奥川 雅也" },
    { minute: "66'", team: homeTeam.name, playerOut: "一美 和成", playerIn: "染野 唯月" },
    { minute: "74'", team: homeTeam.name, playerOut: "白井 亮丞", playerIn: "山田 剛綺" },
    { minute: "74'", team: homeTeam.name, playerOut: "平川 怜", playerIn: "齋藤 功佑" },
    { minute: "74'", team: homeTeam.name, playerOut: "内田 陽介", playerIn: "鈴木 海音" },
    { minute: "79'", team: awayTeam.name, playerOut: "佐藤 響", playerIn: "山中 亮輔" },
    { minute: "79'", team: awayTeam.name, playerOut: "諸岡 裕人", playerIn: "福岡 慎平" },
    { minute: "88'", team: awayTeam.name, playerOut: "アピアタウィア 久", playerIn: "尹 星俊" },
  ], actualLineups: { home, away },
  matchStats: { sourceUrl, home: { shots: 8, shotsOnTarget: 1, possession: "49%", passSuccessRate: "74%", distance: "117.2km", sprints: 116, offsides: 5, corners: 5, freeKicks: 21, fouls: 15, yellowCards: 1, redCards: 0 }, away: { shots: 8, shotsOnTarget: 0, possession: "51%", passSuccessRate: "69%", distance: "112.1km", sprints: 137, offsides: 3, corners: 4, freeKicks: 19, fouls: 17, yellowCards: 4, redCards: 0 } },
} satisfies Match;

function phases(lineup: ActualLineup, list: { label: string; formation: string; rows: number[][] }[]): { label: string; lineup: PredictedLineup }[] {
  const roster = new Map((["GK", "DF", "MF", "FW"] as const).flatMap(position => [...lineup.starters[position], ...lineup.bench[position]].map(player => {
    const [number, ...name] = player.split(" ");
    return [Number(number), { number: Number(number), name: name.join(" "), position }] as const;
  })));
  return list.map(({ label, formation, rows }) => ({ label, lineup: { formation, starters: rows.flat().map(number => roster.get(number)!) } }));
}
// 観戦記録によるチーム視点の左から右。88分の交代を79分に先取りしない。
export const kyotoFormationPhases = {
  home: phases(home, [
    { label: "開始", formation: "4-4-2", rows: [[1], [18, 29, 4, 22], [25, 16, 10, 14], [27, 33]] },
    { label: "66分", formation: "4-4-2", rows: [[1], [18, 29, 4, 22], [25, 16, 10, 14], [27, 9]] },
    { label: "74分", formation: "4-4-2", rows: [[1], [18, 29, 4, 15], [25, 8, 10, 14], [13, 9]] },
  ]),
  away: phases(away, [
    { label: "開始", formation: "3-4-2-1", rows: [[90], [62, 50, 5], [48, 6, 24, 44], [23, 77], [9]] },
    { label: "61分", formation: "3-4-2-1", rows: [[90], [62, 50, 5], [77, 6, 24, 44], [7, 9], [93]] },
    { label: "79分", formation: "3-4-2-1", rows: [[90], [62, 50, 5], [60, 6, 10, 77], [7, 9], [93]] },
    { label: "88分", formation: "3-4-2-1", rows: [[90], [62, 50, 25], [60, 6, 10, 77], [7, 9], [93]] },
  ]),
};
