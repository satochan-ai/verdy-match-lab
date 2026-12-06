import type { ActualLineup, MatchCard, MatchGoal, MatchSubstitution, OfficialMatchRecord } from "../../types/domain";
import { belezaTeam, cerezoOsakaYanmarTeam } from "./beleza.ts";

// JFA公式試合ページ: https://www.jfa.jp/match/empressscup_2026/match_page/m36.html
export const empressCerezoMatch = {
  id: "beleza-empress-2026-3", competition: "皇后杯 JFA 第48回全日本女子サッカー選手権大会 3回戦",
  dateLabel: "12.06 SUN", kickoffAt: "2026-12-06T13:00:00+09:00", venue: "テクノポート福井スタジアム",
  homeTeamName: cerezoOsakaYanmarTeam.name, awayTeamName: belezaTeam.name, homeScore: 1, awayScore: 2, status: "finished" as const,
  sourceUrl: "https://www.jfa.jp/match/empressscup_2026/match_page/m36.html",
};
export const empressCerezoHalfScores = { firstHalf: "1-0", secondHalf: "0-1" };
export const empressCerezoGoals: MatchGoal[] = [
  { minute: "28'", scorer: "荻久保 優里", team: cerezoOsakaYanmarTeam.name },
  { minute: "71'", scorer: "塩越 柚歩", team: belezaTeam.name },
  { minute: "107'", scorer: "氏原 里穂菜", team: belezaTeam.name },
];
export const empressCerezoCards: MatchCard[] = [
  { minute: "31'", player: "宝田 沙織", team: cerezoOsakaYanmarTeam.name, type: "yellow" },
  { minute: "62'", player: "眞城 美春", team: belezaTeam.name, type: "yellow" },
];
export const empressCerezoOpponentLineup: ActualLineup = {
  starters: { GK: ["27 西中 麻穂"], DF: ["5 浅山 茉緩", "3 米田 博美", "4 四本 帆夏", "7 荻久保 優里"], MF: ["9 和田 麻希", "11 宝田 沙織", "18 宮本 光梨", "13 百濃 実結香", "10 脇阪 麗奈", "14 高和 芹夏 (Cap.)"], FW: [] },
  bench: { GK: ["21 石田 心菜"], DF: ["6 久保田 晴香", "17 中谷 莉奈"], MF: ["15 米田 エイミー", "26 北原 朱夏", "29 玉村 海乃"], FW: ["16 武内 マイア", "20 田子 夏海", "28 池田 柚葉"] },
};
export const empressCerezoBelezaLineup: ActualLineup = {
  starters: { GK: ["1 野田 にな"], DF: ["2 青木 夕菜", "3 村松 智子 (Cap.)", "4 土光 真代", "32 松岡 瑛茉"], MF: ["6 隅田 凜", "19 塩越 柚歩", "38 式田 和", "7 北村 菜々美"], FW: ["8 猶本 光", "14 眞城 美春"] },
  bench: { GK: ["21 水口 茉優"], DF: ["5 松田 紫野", "17 朝生 珠実", "22 井手 ひなた"], MF: ["18 松永 未夢", "35 須長 穂乃果"], FW: ["11 樋渡 百花", "13 氏原 里穂菜", "20 小林 里歌子"] },
};
export const empressCerezoSubstitutions: MatchSubstitution[] = [
  { minute: "41'", team: belezaTeam.name, playerOut: "村松 智子", playerIn: "松田 紫野" },
  { minute: "HT", team: belezaTeam.name, playerOut: "隅田 凜", playerIn: "氏原 里穂菜" },
  { minute: "66'", team: cerezoOsakaYanmarTeam.name, playerOut: "高和 芹夏", playerIn: "玉村 海乃" },
  { minute: "71'", team: belezaTeam.name, playerOut: "北村 菜々美", playerIn: "松永 未夢" },
  { minute: "71'", team: belezaTeam.name, playerOut: "猶本 光", playerIn: "小林 里歌子" },
  { minute: "81'", team: cerezoOsakaYanmarTeam.name, playerOut: "米田 博美", playerIn: "中谷 莉奈" },
  { minute: "81'", team: cerezoOsakaYanmarTeam.name, playerOut: "宝田 沙織", playerIn: "田子 夏海" },
  { minute: "延長後半開始", team: cerezoOsakaYanmarTeam.name, playerOut: "田子 夏海", playerIn: "池田 柚葉" },
  { minute: "108'", team: belezaTeam.name, playerOut: "小林 里歌子", playerIn: "樋渡 百花" },
  { minute: "110'", team: cerezoOsakaYanmarTeam.name, playerOut: "浅山 茉緩", playerIn: "久保田 晴香" },
  { minute: "110'", team: cerezoOsakaYanmarTeam.name, playerOut: "百濃 実結香", playerIn: "北原 朱夏" },
  { minute: "113'", team: belezaTeam.name, playerOut: "塩越 柚歩", playerIn: "須長 穂乃果" },
];
// 観衆はJFA公式記録PDFに基づく。実際のキックオフは未確認。
export const empressCerezoOfficialRecord: OfficialMatchRecord = { attendance: 301, sourceUrl: "https://www.jfa.jp/match/empressscup_2026/schedule_result/pdf/m36.pdf" };
export const empressCerezoStats = [["シュート", 6, 14], ["CK", 2, 3], ["直接FK", 10, 12], ["間接FK", 0, 1], ["オフサイドによる間接FK", 0, 1], ["PK", 0, 0]] as const;
