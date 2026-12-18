import type { LeagueStandings } from "@/types/standings";

/** 10/9試合前プレビューの履歴スナップショット。最新順位で過去の見立てを上書きしない。 */
export const hiroshimaPreMatchStandings: LeagueStandings = {
  competition: "2026／27 明治安田J1リーグ", asOfLabel: "2026年10月9日21:29更新",
  sourceUrl: "https://www.jleague.jp/j1/standings/2026-27/",
  entries: [
    { rank: 3, teamName: "サンフレッチェ広島", played: 8, wins: 5, draws: 2, losses: 1, goalsFor: 20, goalsAgainst: 6, goalDifference: 14, points: 17 },
    { rank: 19, teamName: "東京ヴェルディ", played: 8, wins: 0, draws: 4, losses: 4, goalsFor: 4, goalsAgainst: 12, goalDifference: -8, points: 4 },
  ],
};
/** Jリーグ公式2026年12月16日21:17更新の全20クラブ。 */
export const j1Standings: LeagueStandings = {
  competition: "2026／27 明治安田J1リーグ", asOfLabel: "2026年12月16日21:17更新",
  sourceUrl: "https://www.jleague.jp/j1/standings/2026-27/",
  entries: [
    { rank: 1, teamName: "FC東京", played: 19, wins: 13, draws: 5, losses: 1, goalsFor: 43, goalsAgainst: 12, goalDifference: 31, points: 44 },
    { rank: 2, teamName: "柏レイソル", played: 19, wins: 12, draws: 2, losses: 5, goalsFor: 35, goalsAgainst: 23, goalDifference: 12, points: 38 },
    { rank: 3, teamName: "FC町田ゼルビア", played: 19, wins: 10, draws: 7, losses: 2, goalsFor: 37, goalsAgainst: 14, goalDifference: 23, points: 37 },
    { rank: 4, teamName: "サンフレッチェ広島", played: 19, wins: 10, draws: 5, losses: 4, goalsFor: 40, goalsAgainst: 19, goalDifference: 21, points: 35 },
    { rank: 5, teamName: "ヴィッセル神戸", played: 18, wins: 10, draws: 3, losses: 5, goalsFor: 30, goalsAgainst: 20, goalDifference: 10, points: 33 },
    { rank: 6, teamName: "横浜F・マリノス", played: 19, wins: 7, draws: 10, losses: 2, goalsFor: 27, goalsAgainst: 19, goalDifference: 8, points: 31 },
    { rank: 7, teamName: "川崎フロンターレ", played: 19, wins: 9, draws: 4, losses: 6, goalsFor: 35, goalsAgainst: 28, goalDifference: 7, points: 31 },
    { rank: 8, teamName: "鹿島アントラーズ", played: 19, wins: 8, draws: 4, losses: 7, goalsFor: 35, goalsAgainst: 32, goalDifference: 3, points: 28 },
    { rank: 9, teamName: "ファジアーノ岡山", played: 19, wins: 7, draws: 5, losses: 7, goalsFor: 21, goalsAgainst: 24, goalDifference: -3, points: 26 },
    { rank: 10, teamName: "浦和レッズ", played: 19, wins: 7, draws: 3, losses: 9, goalsFor: 26, goalsAgainst: 37, goalDifference: -11, points: 24 },
    { rank: 11, teamName: "名古屋グランパス", played: 19, wins: 6, draws: 5, losses: 8, goalsFor: 19, goalsAgainst: 25, goalDifference: -6, points: 23 },
    { rank: 12, teamName: "京都サンガF.C.", played: 18, wins: 6, draws: 4, losses: 8, goalsFor: 26, goalsAgainst: 29, goalDifference: -3, points: 22 },
    { rank: 13, teamName: "ガンバ大阪", played: 19, wins: 5, draws: 7, losses: 7, goalsFor: 20, goalsAgainst: 26, goalDifference: -6, points: 22 },
    { rank: 14, teamName: "ジェフユナイテッド千葉", played: 19, wins: 6, draws: 4, losses: 9, goalsFor: 25, goalsAgainst: 32, goalDifference: -7, points: 22 },
    { rank: 15, teamName: "清水エスパルス", played: 19, wins: 6, draws: 4, losses: 9, goalsFor: 17, goalsAgainst: 30, goalDifference: -13, points: 22 },
    { rank: 16, teamName: "水戸ホーリーホック", played: 19, wins: 5, draws: 5, losses: 9, goalsFor: 18, goalsAgainst: 29, goalDifference: -11, points: 20 },
    { rank: 17, teamName: "セレッソ大阪", played: 19, wins: 4, draws: 7, losses: 8, goalsFor: 21, goalsAgainst: 37, goalDifference: -16, points: 19 },
    { rank: 18, teamName: "東京ヴェルディ", played: 19, wins: 4, draws: 6, losses: 9, goalsFor: 14, goalsAgainst: 28, goalDifference: -14, points: 18 },
    { rank: 19, teamName: "V・ファーレン長崎", played: 19, wins: 3, draws: 6, losses: 10, goalsFor: 20, goalsAgainst: 28, goalDifference: -8, points: 15 },
    { rank: 20, teamName: "アビスパ福岡", played: 19, wins: 2, draws: 2, losses: 15, goalsFor: 16, goalsAgainst: 33, goalDifference: -17, points: 8 },
  ],
};
