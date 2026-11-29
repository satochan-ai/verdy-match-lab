import type { ActualLineup, MatchGoal, MatchSubstitution, OfficialMatchRecord, Team } from "../../types/domain";
import { belezaTeam } from "./beleza.ts";

// JFA公式記録 https://www.jfa.jp/match/empressscup_2026/schedule_result/pdf/m24.pdf
export const chukyoTeam: Team = { id: "chukyo-university", name: "中京大学", isVerdy: false };
export const chukyoMatch = {
  id: "beleza-empress-2026-2", competition: "皇后杯 JFA 第48回全日本女子サッカー選手権大会 2回戦",
  dateLabel: "11.28 SAT", kickoffAt: "2026-11-28T14:10:00+09:00", scheduledKickoff: "14:00",
  venue: "Axisバードスタジアム", homeTeamName: belezaTeam.name, awayTeamName: chukyoTeam.name,
  homeScore: 8, awayScore: 0, status: "finished",
  sourceUrl: "https://www.jfa.jp/match/empressscup_2026/schedule_result/pdf/m24.pdf",
} as const;
export const chukyoHalfScores = { firstHalf: "3-0", secondHalf: "5-0" };
export const chukyoGoals: MatchGoal[] = [
  ["3'", "北村 菜々美"], ["32'", "松田 紫野"], ["37'", "松岡 瑛茉"], ["53'", "ダネル・タン"],
  ["65'", "式田 和"], ["66'", "ダネル・タン"], ["78'", "式田 和"], ["90+2'", "青木 夕菜"],
].map(([minute, scorer]) => ({ minute, scorer, team: belezaTeam.name }));
export const chukyoSubstitutions: MatchSubstitution[] = [
  ["46*'", belezaTeam.name, "村松 智子", "青木 夕菜"], ["46*'", belezaTeam.name, "塩越 柚歩", "式田 和"],
  ["61'", belezaTeam.name, "松田 紫野", "土光 真代"], ["61'", belezaTeam.name, "北村 菜々美", "氏原 里穂菜"],
  ["72'", belezaTeam.name, "眞城 美春", "須長 穂乃果"],
  ["66'", chukyoTeam.name, "塩川 十鈴星", "纐纈 なぎは"], ["66'", chukyoTeam.name, "宮本 詩子", "渡辺 真由"],
  ["76'", chukyoTeam.name, "中村 なつみ", "藤田 悠希"], ["76'", chukyoTeam.name, "曾根 育美", "伊藤 榛花"],
  ["82'", chukyoTeam.name, "岡本 琉奈", "柴垣 佑果"],
].map(([minute, team, playerOut, playerIn]) => ({ minute, team, playerOut, playerIn }));
export const chukyoBelezaLineup: ActualLineup = {
  starters: { GK: ["1 野田 にな"], DF: ["32 松岡 瑛茉", "3 村松 智子 (Cap.)", "17 朝生 珠実", "5 松田 紫野"], MF: ["6 隅田 凜", "19 塩越 柚歩", "18 松永 未夢", "7 北村 菜々美", "14 眞城 美春"], FW: ["25 ダネル・タン"] },
  bench: { GK: ["21 水口 茉優"], DF: ["2 青木 夕菜", "4 土光 真代"], MF: ["8 猶本 光", "35 須長 穂乃果"], FW: ["13 氏原 里穂菜", "20 小林 里歌子", "38 式田 和"] },
};
export const chukyoOpponentLineup: ActualLineup = {
  starters: { GK: ["1 新美 沙弥"], DF: ["5 岡田 萌衣", "22 野原 実音 (Cap.)", "2 岡本 琉奈", "24 畠山 結佳"], MF: ["8 中村 なつみ", "18 塩川 十鈴星", "11 曾根 育美", "14 野田 夏恋", "16 宮本 詩子"], FW: ["10 中村 優那"] },
  bench: { GK: ["17 今井 詠子"], DF: ["3 江﨑 絢羽", "6 纐纈 なぎは"], MF: ["4 柴垣 佑果", "23 藤田 悠希", "25 柴山 温安", "26 伊藤 榛花"], FW: ["13 山崎 実柚", "19 渡辺 真由"] },
};
export const chukyoOfficialRecord: OfficialMatchRecord = { kickoff: "14:10", attendance: 218, weather: "晴 時々 雨", temperature: "14.2℃", humidity: "77%", sourceUrl: chukyoMatch.sourceUrl };
// PDFのオフサイド欄はFKを得た側の内数として表示する。
export const chukyoStats = [
  ["シュート", 15, 2], ["CK", 5, 0], ["直接FK", 3, 2], ["間接FK", 0, 8], ["オフサイドによる間接FK", 0, 8], ["PK", 0, 0],
] as const;
