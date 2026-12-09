import type { ActualLineup, Match, PredictedLineup } from "@/types/domain";

// JFA公式記録 https://www.jfa.jp/match/emperorscup_2026/match_page/m77.html
const homeTeam = { id: "machida", name: "FC町田ゼルビア", isVerdy: false };
const awayTeam = { id: "verdy", name: "東京ヴェルディ", isVerdy: true };
const profile = { formation: "", characteristics: { attack: "", defense: "" }, keyPlayers: [], recentTrend: "" };
const home: ActualLineup = {
  starters: { GK: ["1 谷 晃生"], DF: ["3 昌子 源", "24 キム ミンテ", "6 望月 ヘンリー海輝"], MF: ["7 相馬 勇紀", "18 下田 北斗", "31 ネタ ラヴィ", "34 徳村 楓大"], FW: ["8 仙頭 啓矢", "23 白崎 凌兵", "99 テテ イェンギ"] },
  bench: { GK: ["13 守田 達弥", "66 コッホ アキ"], DF: ["4 菊池 ダビド流帆", "50 岡村 大八"], MF: ["14 松尾 佑介", "16 前 寛之"], FW: ["15 ミッチェル デューク", "20 西村 拓真"] }, manager: "黒田 剛",
};
const away: ActualLineup = {
  starters: { GK: ["21 長沢 祐弥"], DF: ["40 新井 悠太", "96 チョ ユミン", "36 松田 陸", "15 鈴木 海音"], MF: ["24 仲山 獅恩", "2 柴戸 海", "8 齋藤 功佑", "7 松橋 優安"], FW: ["11 山見 大登", "45 寺沼 星文"] },
  bench: { GK: ["41 中村 圭佑"], DF: ["29 佐古 真礼"], MF: ["28 山本 丈偉", "30 川村 楽人", "42 今井 健人"], FW: ["13 山田 剛綺", "27 白井 亮丞", "38 神田 奏真", "51 大藤 颯太"] }, manager: "相馬 直樹",
};
const sourceUrl = "https://www.jfa.jp/match/emperorscup_2026/match_page/m77.html";
export const machidaEmperorResult = {
  id: "sched-machida-emperor", homeTeam, awayTeam, isVerdyHome: false,
  kickoffAt: "2026-12-09T18:30:00+09:00", venue: "町田GIONスタジアム", status: "finished", homeScore: 3, awayScore: 2, timeSegment: null,
  fixtureMeta: { competition: "天皇杯 JFA 第106回全日本サッカー選手権大会", roundLabel: "ラウンド16" },
  verdyProfile: profile, opponentProfile: profile, matchNotes: [], focusPoints: [],
  strategies: [
    { orderNo: 1, title: "立ち上がり15分を制し、町田のクロスを封じる", description: "サイドMFとSBで出どころを抑える。", result: "partial", resultComment: "最初の15分は無失点で6分に先制したが、44分にクロスから同点に追いつかれた。" },
    { orderNo: 2, title: "京都戦の守備を土台に、町田の3バックの脇を突く", description: "奪取後にWBの背後へ運び、2トップと連動する。", result: "partial", resultComment: "6分に先制したが、3失点で守備の土台を保てなかった。" },
    { orderNo: 3, title: "町田の主力投入に備え、90分で勝ち切る交代設計をする", description: "状態とベンチ入りを見ながら攻守の強度を維持する。", result: "miss", resultComment: "町田はHTの2枚替えと配置変更で流れを変え、投入された松尾が53分に得点。東京Vも60分と69分に交代し、神田が87分に得点したが及ばなかった。" },
  ],
  officialRecord: { kickoff: "18:30", attendance: 3003, weather: "雨のち曇", temperature: "9.9℃", humidity: "90%", referee: "山下 良美", assistantReferees: ["坂本 晋悟", "坊薗 真琴"], fourthOfficial: "川俣 秀", sourceUrl },
  goals: [
    { minute: "6'", scorer: "松橋 優安", team: awayTeam.name }, { minute: "44'", scorer: "白崎 凌兵", team: homeTeam.name },
    { minute: "53'", scorer: "松尾 佑介", team: homeTeam.name }, { minute: "66'", scorer: "昌子 源", team: homeTeam.name }, { minute: "87'", scorer: "神田 奏真", team: awayTeam.name },
  ],
  cards: [{ minute: "7'", player: "テテ イェンギ", team: homeTeam.name, type: "yellow" }, { minute: "55'", player: "柴戸 海", team: awayTeam.name, type: "yellow" }],
  substitutions: [
    { minute: "HT", team: homeTeam.name, playerOut: "ネタ ラヴィ", playerIn: "岡村 大八" }, { minute: "HT", team: homeTeam.name, playerOut: "徳村 楓大", playerIn: "松尾 佑介" },
    { minute: "60'", team: awayTeam.name, playerOut: "松橋 優安", playerIn: "今井 健人" }, { minute: "60'", team: awayTeam.name, playerOut: "チョ ユミン", playerIn: "佐古 真礼" }, { minute: "60'", team: awayTeam.name, playerOut: "山見 大登", playerIn: "神田 奏真" },
    { minute: "69'", team: homeTeam.name, playerOut: "テテ イェンギ", playerIn: "ミッチェル デューク" }, { minute: "69'", team: awayTeam.name, playerOut: "柴戸 海", playerIn: "白井 亮丞" }, { minute: "69'", team: awayTeam.name, playerOut: "仲山 獅恩", playerIn: "川村 楽人" },
    { minute: "80'", team: homeTeam.name, playerOut: "仙頭 啓矢", playerIn: "西村 拓真" }, { minute: "87'", team: homeTeam.name, playerOut: "昌子 源", playerIn: "菊池 ダビド流帆" },
  ], actualLineups: { home, away },
} satisfies Match;

function phases(lineup: ActualLineup, list: { label: string; formation: string; rows: number[][] }[]): { label: string; lineup: PredictedLineup }[] {
  const roster = new Map((["GK", "DF", "MF", "FW"] as const).flatMap(position => [...lineup.starters[position], ...lineup.bench[position]].map(player => {
    const [number, ...name] = player.split(" ");
    return [Number(number), { number: Number(number), name: name.join(" "), position }] as const;
  })));
  return list.map(({ label, formation, rows }) => ({ label, lineup: { formation, starters: rows.flat().map(number => {
    const player = roster.get(number); if (!player) throw new Error(`Unknown player: ${number}`); return player;
  }) } }));
}
// 各行は観戦者記録によるチーム視点の左から右。町田のHT図はHT直後の状態。
export const machidaEmperorPhases = {
  away: phases(away, [
    { label: "開始", formation: "4-4-2", rows: [[21], [40,96,36,15], [24,2,8,7], [11,45]] },
    { label: "60分", formation: "4-4-2", rows: [[21], [40,29,36,15], [24,2,8,42], [38,45]] },
    { label: "69分", formation: "4-4-2", rows: [[21], [40,29,36,15], [30,42,8,38], [45,27]] },
  ]),
  home: phases(home, [
    { label: "開始", formation: "3-4-2-1", rows: [[1], [3,24,6], [7,18,31,34], [8,23], [99]] },
    { label: "HT直後", formation: "3-4-2-1", rows: [[1], [3,24,50], [7,18,23,6], [8,14], [99]] },
    { label: "69分", formation: "3-4-2-1", rows: [[1], [3,24,50], [7,18,23,6], [8,14], [15]] },
    { label: "80分", formation: "3-4-2-1", rows: [[1], [3,24,50], [7,18,23,6], [20,14], [15]] },
    { label: "87分", formation: "3-4-2-1", rows: [[1], [4,24,50], [7,18,23,6], [20,14], [15]] },
  ]),
};
