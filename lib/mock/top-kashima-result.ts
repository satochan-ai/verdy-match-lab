import type { ActualLineup, Match, PredictedLineup } from "@/types/domain";

const homeTeam = { id: "kashima-antlers", name: "鹿島アントラーズ", isVerdy: false };
const awayTeam = { id: "verdy", name: "東京ヴェルディ", isVerdy: true };
const sourceUrl = "https://www.jleague.jp/match/j1/2026/121901/";
const profile = { formation: "", characteristics: { attack: "", defense: "" }, keyPlayers: [], recentTrend: "" };
const home: ActualLineup = {
  starters: { GK: ["1 早川 友基"], DF: ["7 小川 諒也", "35 元砂 晏翔仁 ウデンバ", "55 植田 直通", "37 広瀬 陸斗"], MF: ["27 松村 優太", "6 三竿 健斗", "10 柴崎 岳", "18 ヤン マテウス"], FW: ["30 吉田 湊海", "9 レオ セアラ"] },
  bench: { GK: ["21 山田 大樹"], DF: ["4 千田 海人", "5 関川 郁万", "23 津久井 佳祐"], MF: ["8 マテウス ブエノ", "24 林 晴己"], FW: ["17 エウベル", "34 徳田 誉", "77 チャヴリッチ"] }, manager: "鬼木 達",
};
const away: ActualLineup = {
  starters: { GK: ["1 マテウス"], DF: ["40 新井 悠太", "29 佐古 真礼", "4 林 尚輝", "22 内田 陽介"], MF: ["24 仲山 獅恩", "16 平川 怜", "10 森田 晃樹", "14 福田 湧矢"], FW: ["9 染野 唯月", "71 平尾 勇人"] },
  bench: { GK: ["21 長沢 祐弥"], DF: ["15 鈴木 海音", "36 松田 陸"], MF: ["8 齋藤 功佑", "19 藤本 寛也", "25 熊取谷 一星"], FW: ["11 山見 大登", "27 白井 亮丞", "33 一美 和成"] }, manager: "相馬 直樹",
};
export const kashimaResult = {
  id: "sched-kashima-away", homeTeam, awayTeam, isVerdyHome: false,
  kickoffAt: "2026-12-19T15:03:00+09:00", venue: "ＭＵＦＧスタジアム", status: "finished", homeScore: 2, awayScore: 1, timeSegment: null,
  fixtureMeta: { competition: "2026 J1リーグ", roundLabel: "第20節" }, verdyProfile: profile, opponentProfile: profile, matchNotes: [], focusPoints: [],
  strategies: [
    { orderNo: 1, title: "立ち上がりを制し先制点", description: "先に得点を奪う。", result: "miss", resultComment: "前半シュート1対11と押し込まれ、20分と38分に失点した。" },
    { orderNo: 2, title: "レオ・セアラへの供給を断つ", description: "柴崎の配球と前線への供給を制限する。", result: "miss", resultComment: "柴崎のクロスからレオ セアラに決められ、松村にも追加点を許した。" },
    { orderNo: 3, title: "後半の運動量で上回る", description: "運動量を生かし、後半に優位を作る。", result: "partial", resultComment: "試合全体の走行距離121.9対117.5km、スプリント145対130と上回り、1点差に迫ったが同点には届かなかった。" },
  ],
  officialRecord: { kickoff: "15:03", attendance: 56436, weather: "晴れ", temperature: "14.8℃", humidity: "48%", referee: "笠原 寛貴", sourceUrl },
  goals: [{ minute: "20'", scorer: "レオ セアラ", team: homeTeam.name, assist: "柴崎 岳" }, { minute: "38'", scorer: "松村 優太", team: homeTeam.name }, { minute: "65'", scorer: "オウンゴール", team: awayTeam.name }],
  cards: [{ minute: "2'", player: "仲山 獅恩", team: awayTeam.name, type: "yellow" }, { minute: "73'", player: "新井 悠太", team: awayTeam.name, type: "yellow" }],
  substitutions: [
    { minute: "46'", team: awayTeam.name, playerOut: "林 尚輝", playerIn: "鈴木 海音" },
    { minute: "56'", team: awayTeam.name, playerOut: "仲山 獅恩", playerIn: "藤本 寛也" },
    { minute: "56'", team: awayTeam.name, playerOut: "染野 唯月", playerIn: "一美 和成" },
    { minute: "56'", team: awayTeam.name, playerOut: "平尾 勇人", playerIn: "白井 亮丞" },
    { minute: "66'", team: homeTeam.name, playerOut: "柴崎 岳", playerIn: "マテウス ブエノ" },
    { minute: "66'", team: homeTeam.name, playerOut: "ヤン マテウス", playerIn: "チャヴリッチ" },
    { minute: "66'", team: homeTeam.name, playerOut: "吉田 湊海", playerIn: "林 晴己" },
    { minute: "77'", team: awayTeam.name, playerOut: "福田 湧矢", playerIn: "山見 大登" },
    { minute: "82'", team: homeTeam.name, playerOut: "松村 優太", playerIn: "徳田 誉" },
    { minute: "90+1'", team: homeTeam.name, playerOut: "広瀬 陸斗", playerIn: "津久井 佳祐" },
  ],
  actualLineups: { home, away },
  matchStats: { sourceUrl, home: { shots: 19, shotsOnTarget: 9, possession: "59%", passSuccessRate: "81%", distance: "117.5km", sprints: 130, offsides: 2, corners: 10, freeKicks: 16, yellowCards: 0, redCards: 0 }, away: { shots: 8, shotsOnTarget: 2, possession: "41%", passSuccessRate: "72%", distance: "121.9km", sprints: 145, offsides: 2, corners: 4, freeKicks: 8, yellowCards: 2, redCards: 0 } },
} satisfies Match;

function phases(lineup: ActualLineup, list: { label: string; rows: number[][] }[]): { label: string; lineup: PredictedLineup }[] {
  const roster = new Map((["GK", "DF", "MF", "FW"] as const).flatMap(position => [...lineup.starters[position], ...lineup.bench[position]].map(player => {
    const [number, ...name] = player.split(" ");
    return [Number(number), { number: Number(number), name: name.join(" "), position }] as const;
  })));
  return list.map(({ label, rows }) => ({ label, lineup: { formation: "4-4-2", starters: rows.flat().map(number => {
    const player = roster.get(number); if (!player) throw new Error("Unknown player: " + number); return player;
  }) } }));
}
// 現地観戦情報に基づく配置。各行は攻撃方向から見て左から右。
export const kashimaFormationPhases = {
  away: phases(away, [
    { label: "開始", rows: [[1],[40,29,4,22],[24,16,10,14],[9,71]] },
    { label: "46分", rows: [[1],[40,29,15,22],[24,16,10,14],[9,71]] },
    { label: "56分", rows: [[1],[40,29,15,22],[19,16,10,14],[33,27]] },
    { label: "77分", rows: [[1],[40,29,15,22],[19,16,10,11],[33,27]] },
  ]),
  home: phases(home, [
    { label: "開始", rows: [[1],[7,35,55,37],[27,6,10,18],[30,9]] },
    { label: "66分", rows: [[1],[7,35,55,37],[27,6,8,77],[24,9]] },
    { label: "82分", rows: [[1],[7,35,55,37],[34,6,8,77],[24,9]] },
    { label: "90+1分", rows: [[1],[7,35,55,23],[34,6,8,77],[24,9]] },
  ]),
};
