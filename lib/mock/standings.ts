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
/** Jリーグ公式2026年12月19日18:33更新。京都と神戸は延期試合が未消化。 */
export const j1Standings: LeagueStandings = {
  competition: "2026／27 明治安田J1リーグ", asOfLabel: "2026年12月19日18:33更新（京都・神戸は19試合）",
  sourceUrl: "https://www.jleague.jp/j1/standings/2026-27/",
  entries: [
    { rank: 1, teamName: "FC東京", played: 20, wins: 13, draws: 6, losses: 1, goalsFor: 43, goalsAgainst: 12, goalDifference: 31, points: 45 },
    { rank: 2, teamName: "サンフレッチェ広島", played: 20, wins: 11, draws: 5, losses: 4, goalsFor: 44, goalsAgainst: 19, goalDifference: 25, points: 38 },
    { rank: 3, teamName: "柏レイソル", played: 20, wins: 12, draws: 2, losses: 6, goalsFor: 35, goalsAgainst: 27, goalDifference: 8, points: 38 },
    { rank: 4, teamName: "FC町田ゼルビア", played: 20, wins: 10, draws: 7, losses: 3, goalsFor: 37, goalsAgainst: 15, goalDifference: 22, points: 37 },
    { rank: 5, teamName: "ヴィッセル神戸", played: 19, wins: 11, draws: 3, losses: 5, goalsFor: 32, goalsAgainst: 21, goalDifference: 11, points: 36 },
    { rank: 6, teamName: "川崎フロンターレ", played: 20, wins: 10, draws: 4, losses: 6, goalsFor: 39, goalsAgainst: 28, goalDifference: 11, points: 34 },
    { rank: 7, teamName: "横浜F・マリノス", played: 20, wins: 7, draws: 10, losses: 3, goalsFor: 28, goalsAgainst: 21, goalDifference: 7, points: 31 },
    { rank: 8, teamName: "鹿島アントラーズ", played: 20, wins: 9, draws: 4, losses: 7, goalsFor: 37, goalsAgainst: 33, goalDifference: 4, points: 31 },
    { rank: 9, teamName: "ファジアーノ岡山", played: 20, wins: 7, draws: 5, losses: 8, goalsFor: 22, goalsAgainst: 29, goalDifference: -7, points: 26 },
    { rank: 10, teamName: "京都サンガF.C.", played: 19, wins: 7, draws: 4, losses: 8, goalsFor: 31, goalsAgainst: 30, goalDifference: 1, points: 25 },
    { rank: 11, teamName: "ガンバ大阪", played: 20, wins: 6, draws: 7, losses: 7, goalsFor: 21, goalsAgainst: 26, goalDifference: -5, points: 25 },
    { rank: 12, teamName: "ジェフユナイテッド千葉", played: 20, wins: 7, draws: 4, losses: 9, goalsFor: 26, goalsAgainst: 32, goalDifference: -6, points: 25 },
    { rank: 13, teamName: "浦和レッズ", played: 20, wins: 7, draws: 4, losses: 9, goalsFor: 27, goalsAgainst: 38, goalDifference: -11, points: 25 },
    { rank: 14, teamName: "名古屋グランパス", played: 20, wins: 6, draws: 5, losses: 9, goalsFor: 19, goalsAgainst: 29, goalDifference: -10, points: 23 },
    { rank: 15, teamName: "清水エスパルス", played: 20, wins: 6, draws: 5, losses: 9, goalsFor: 18, goalsAgainst: 31, goalDifference: -13, points: 23 },
    { rank: 16, teamName: "水戸ホーリーホック", played: 20, wins: 5, draws: 6, losses: 9, goalsFor: 18, goalsAgainst: 29, goalDifference: -11, points: 21 },
    { rank: 17, teamName: "セレッソ大阪", played: 20, wins: 4, draws: 7, losses: 9, goalsFor: 21, goalsAgainst: 38, goalDifference: -17, points: 19 },
    { rank: 18, teamName: "東京ヴェルディ", played: 20, wins: 4, draws: 6, losses: 10, goalsFor: 15, goalsAgainst: 30, goalDifference: -15, points: 18 },
    { rank: 19, teamName: "V・ファーレン長崎", played: 20, wins: 3, draws: 7, losses: 10, goalsFor: 21, goalsAgainst: 29, goalDifference: -8, points: 16 },
    { rank: 20, teamName: "アビスパ福岡", played: 20, wins: 2, draws: 3, losses: 15, goalsFor: 17, goalsAgainst: 34, goalDifference: -17, points: 9 },
  ],
};
