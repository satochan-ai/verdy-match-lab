import type { ActualLineup, MatchCard, MatchGoal, MatchSubstitution, OfficialMatchRecord } from "../../types/domain";
import { belezaTeam } from "./beleza.ts";

// JFA公式試合ページと本人提供の試合記録。
export const omiyaEmpressTeam = { id: "omiya-women", name: "RB大宮アルディージャWOMEN", isVerdy: false };
export const omiyaEmpressMatch = { id: "beleza-empress-2026-qf", competition: "皇后杯 JFA 第48回全日本女子サッカー選手権大会 準々決勝", dateLabel: "12.13 SUN", kickoffAt: "2026-12-13T15:05:00+09:00", venue: "兵庫県立三木総合防災公園陸上競技場", homeTeamName: omiyaEmpressTeam.name, awayTeamName: belezaTeam.name, homeScore: 1, awayScore: 1, status: "finished" as const, sourceUrl: "https://www.jfa.jp/match/empressscup_2026/match_page/m42.html" };
export const omiyaEmpressGoals: MatchGoal[] = [{ minute: "105+1'", scorer: "氏原 里穂菜", team: belezaTeam.name }, { minute: "107'", scorer: "乗松 瑠華（PK）", team: omiyaEmpressTeam.name }];
export const omiyaEmpressCards: MatchCard[] = [{ minute: "42'", player: "浜田 芽来", team: omiyaEmpressTeam.name, type: "yellow" }];
export const omiyaEmpressOpponentLineup: ActualLineup = {
  starters: { GK: ["22 今村 南海"], DF: ["33 佐藤 百音", "10 乗松 瑠華", "3 金平 莉紗", "5 岩下 綺良々"], MF: ["4 髙橋 美紀 (Cap.)", "27 牧野 美優", "14 宗形 みなみ", "34 浜田 芽来"], FW: ["9 西尾 葉音", "20 門脇 真依"] },
  bench: { GK: ["1 伊藤 有里彩"], DF: ["2 落合 依和", "6 杉澤 海星", "7 西澤 日菜乃"], MF: ["8 阪口 萌乃", "11 大島 暖菜", "13 仲田 歩夢"], FW: ["18 髙橋 佑奈", "19 辻 あみる"] }, manager: "柳井 里奈",
};
export const omiyaEmpressBelezaLineup: ActualLineup = {
  starters: { GK: ["1 野田 にな"], DF: ["2 青木 夕菜", "3 村松 智子 (Cap.)", "4 土光 真代", "5 松田 紫野"], MF: ["14 眞城 美春", "19 塩越 柚歩", "8 猶本 光", "18 松永 未夢", "7 北村 菜々美"], FW: ["11 樋渡 百花"] },
  bench: { GK: ["21 水口 茉優"], DF: ["17 朝生 珠実", "22 井手 ひなた", "32 松岡 瑛茉"], MF: ["6 隅田 凜", "35 須長 穂乃果"], FW: ["13 氏原 里穂菜", "25 ダネル・タン", "40 安藤 梢"] }, manager: "楠瀬 直木",
};
export const omiyaEmpressSubstitutions: MatchSubstitution[] = [
  { minute: "59'", team: omiyaEmpressTeam.name, playerOut: "宗形 みなみ", playerIn: "髙橋 佑奈" }, { minute: "64'", team: belezaTeam.name, playerOut: "樋渡 百花", playerIn: "氏原 里穂菜" },
  { minute: "73'", team: omiyaEmpressTeam.name, playerOut: "牧野 美優", playerIn: "阪口 萌乃" }, { minute: "73'", team: omiyaEmpressTeam.name, playerOut: "浜田 芽来", playerIn: "大島 暖菜" },
  { minute: "73'", team: belezaTeam.name, playerOut: "猶本 光", playerIn: "松岡 瑛茉" }, { minute: "73'", team: belezaTeam.name, playerOut: "松永 未夢", playerIn: "須長 穂乃果" },
  { minute: "延長前半開始", team: belezaTeam.name, playerOut: "北村 菜々美", playerIn: "安藤 梢" }, { minute: "延長前半開始", team: belezaTeam.name, playerOut: "須長 穂乃果", playerIn: "隅田 凜" },
  { minute: "102'", team: omiyaEmpressTeam.name, playerOut: "西尾 葉音", playerIn: "辻 あみる" },
  { minute: "延長後半開始", team: omiyaEmpressTeam.name, playerOut: "佐藤 百音", playerIn: "杉澤 海星" }, { minute: "延長後半開始", team: omiyaEmpressTeam.name, playerOut: "髙橋 美紀", playerIn: "落合 依和" },
  { minute: "120+2'", team: belezaTeam.name, playerOut: "松田 紫野", playerIn: "ダネル・タン" },
];
export const omiyaEmpressOfficialRecord: OfficialMatchRecord = { kickoff: "15:05", attendance: 396, referee: "兼松 春奈", sourceUrl: "https://www.jfa.jp/match/empressscup_2026/schedule_result/pdf/m42.pdf" };
