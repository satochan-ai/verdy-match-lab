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
/** Jリーグ公式2026年12月12日18:15更新の全20クラブ。 */
export const j1Standings: LeagueStandings = {
  competition: "2026／27 明治安田J1リーグ", asOfLabel: "2026年12月12日18:15更新",
  sourceUrl: "https://www.jleague.jp/j1/standings/2026-27/",
  entries: [
    { rank: 1, teamName: "FC東京", played: 18, wins: 12, draws: 5, losses: 1, goalsFor: 40, goalsAgainst: 11, goalDifference: 29, points: 41 },
    { rank: 2, teamName: "FC町田ゼルビア", played: 18, wins: 10, draws: 7, losses: 1, goalsFor: 37, goalsAgainst: 13, goalDifference: 24, points: 37 },
    { rank: 3, teamName: "柏レイソル", played: 17, wins: 12, draws: 1, losses: 4, goalsFor: 35, goalsAgainst: 22, goalDifference: 13, points: 37 },
    { rank: 4, teamName: "ヴィッセル神戸", played: 18, wins: 10, draws: 3, losses: 5, goalsFor: 30, goalsAgainst: 20, goalDifference: 10, points: 33 },
    { rank: 5, teamName: "サンフレッチェ広島", played: 18, wins: 9, draws: 5, losses: 4, goalsFor: 37, goalsAgainst: 18, goalDifference: 19, points: 32 },
    { rank: 6, teamName: "横浜F・マリノス", played: 18, wins: 6, draws: 10, losses: 2, goalsFor: 26, goalsAgainst: 19, goalDifference: 7, points: 28 },
    { rank: 7, teamName: "川崎フロンターレ", played: 18, wins: 8, draws: 4, losses: 6, goalsFor: 32, goalsAgainst: 28, goalDifference: 4, points: 28 },
    { rank: 8, teamName: "鹿島アントラーズ", played: 17, wins: 7, draws: 4, losses: 6, goalsFor: 33, goalsAgainst: 29, goalDifference: 4, points: 25 },
    { rank: 9, teamName: "ファジアーノ岡山", played: 18, wins: 7, draws: 4, losses: 7, goalsFor: 21, goalsAgainst: 24, goalDifference: -3, points: 25 },
    { rank: 10, teamName: "浦和レッズ", played: 18, wins: 7, draws: 3, losses: 8, goalsFor: 26, goalsAgainst: 34, goalDifference: -8, points: 24 },
    { rank: 11, teamName: "京都サンガF.C.", played: 17, wins: 6, draws: 4, losses: 7, goalsFor: 25, goalsAgainst: 26, goalDifference: -1, points: 22 },
    { rank: 12, teamName: "名古屋グランパス", played: 18, wins: 6, draws: 4, losses: 8, goalsFor: 18, goalsAgainst: 24, goalDifference: -6, points: 22 },
    { rank: 13, teamName: "清水エスパルス", played: 19, wins: 6, draws: 4, losses: 9, goalsFor: 17, goalsAgainst: 30, goalDifference: -13, points: 22 },
    { rank: 14, teamName: "ガンバ大阪", played: 18, wins: 4, draws: 7, losses: 7, goalsFor: 19, goalsAgainst: 26, goalDifference: -7, points: 19 },
    { rank: 15, teamName: "ジェフユナイテッド千葉", played: 18, wins: 5, draws: 4, losses: 9, goalsFor: 22, goalsAgainst: 31, goalDifference: -9, points: 19 },
    { rank: 16, teamName: "水戸ホーリーホック", played: 18, wins: 5, draws: 4, losses: 9, goalsFor: 17, goalsAgainst: 28, goalDifference: -11, points: 19 },
    { rank: 17, teamName: "セレッソ大阪", played: 19, wins: 4, draws: 7, losses: 8, goalsFor: 21, goalsAgainst: 37, goalDifference: -16, points: 19 },
    { rank: 18, teamName: "東京ヴェルディ", played: 19, wins: 4, draws: 6, losses: 9, goalsFor: 14, goalsAgainst: 28, goalDifference: -14, points: 18 },
    { rank: 19, teamName: "V・ファーレン長崎", played: 18, wins: 3, draws: 6, losses: 9, goalsFor: 20, goalsAgainst: 27, goalDifference: -7, points: 15 },
    { rank: 20, teamName: "アビスパ福岡", played: 18, wins: 2, draws: 2, losses: 14, goalsFor: 15, goalsAgainst: 30, goalDifference: -15, points: 8 },
  ],
};
