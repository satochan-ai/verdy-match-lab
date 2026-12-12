import type { LeagueStandings } from "@/types/standings";

// Jリーグ公式順位表（2026/12/12 15:08更新）の全11チームを照合。順位・直近成績も掲載順をそのまま採用。
// https://www.jleague.jp/u-21/standings/
export const u21StandingsUpdatedAt = "2026/12/12 15:08";
const asOfLabel = `${u21StandingsUpdatedAt} 公式更新・同日照合`;

export const u21EastStandings: LeagueStandings = {
  competition: "2026/27 U-21 Jリーグ 東西リーグラウンド・交流戦ラウンド（EAST）",
  asOfLabel,
  entries: [
    { rank: 1, teamName: "U-21 東京ヴェルディ", played: 10, wins: 6, draws: 1, losses: 3, goalsFor: 24, goalsAgainst: 24, goalDifference: 0, points: 19, recentForm: ["W", "W", "W", "L", "W"] },
    { rank: 2, teamName: "U-21 FC東京", played: 9, wins: 5, draws: 2, losses: 2, goalsFor: 17, goalsAgainst: 8, goalDifference: 9, points: 17, recentForm: ["W", "D", "L", "W", "W"] },
    { rank: 3, teamName: "U-21 川崎フロンターレ", played: 8, wins: 5, draws: 1, losses: 2, goalsFor: 20, goalsAgainst: 7, goalDifference: 13, points: 16, recentForm: ["W", "L", "W", "W", "L"] },
    { rank: 4, teamName: "U-21 浦和レッズ", played: 8, wins: 3, draws: 0, losses: 5, goalsFor: 10, goalsAgainst: 16, goalDifference: -6, points: 9, recentForm: ["W", "W", "W", "L", "L"] },
    { rank: 5, teamName: "U-21 清水エスパルス", played: 8, wins: 3, draws: 0, losses: 5, goalsFor: 13, goalsAgainst: 24, goalDifference: -11, points: 9, recentForm: ["W", "L", "L", "L", "W"] },
    { rank: 6, teamName: "U-21 ジュビロ磐田", played: 8, wins: 2, draws: 0, losses: 6, goalsFor: 11, goalsAgainst: 16, goalDifference: -5, points: 6, recentForm: ["L", "L", "L", "W", "L"] },
  ],
};

export const u21WestStandings: LeagueStandings = {
  competition: "2026/27 U-21 Jリーグ 東西リーグラウンド・交流戦ラウンド（WEST）",
  asOfLabel,
  entries: [
    { rank: 1, teamName: "U-21 ヴィッセル神戸", played: 8, wins: 7, draws: 0, losses: 1, goalsFor: 18, goalsAgainst: 5, goalDifference: 13, points: 21, recentForm: ["W", "W", "W", "W", "W"] },
    { rank: 2, teamName: "U-21 ガンバ大阪", played: 8, wins: 5, draws: 1, losses: 2, goalsFor: 16, goalsAgainst: 8, goalDifference: 8, points: 16, recentForm: ["W", "D", "W", "L", "W"] },
    { rank: 3, teamName: "U-21 名古屋グランパス", played: 8, wins: 3, draws: 1, losses: 4, goalsFor: 14, goalsAgainst: 16, goalDifference: -2, points: 10, recentForm: ["L", "L", "L", "L", "W"] },
    { rank: 4, teamName: "U-21 ファジアーノ岡山", played: 9, wins: 2, draws: 2, losses: 5, goalsFor: 15, goalsAgainst: 18, goalDifference: -3, points: 8, recentForm: ["L", "W", "L", "W", "L"] },
    { rank: 5, teamName: "U-21 V・ファーレン長崎", played: 8, wins: 1, draws: 0, losses: 7, goalsFor: 6, goalsAgainst: 22, goalDifference: -16, points: 3, recentForm: ["W", "L", "L", "L", "L"] },
  ],
};
