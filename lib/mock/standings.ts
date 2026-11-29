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
/** Jリーグ公式2026/11/29 18:15更新（第17節11月29日開催分の反映時点）を照合。全20クラブを公式順位順で保持。 */
export const j1Standings: LeagueStandings = {
  competition: "2026／27 明治安田J1リーグ", asOfLabel: "2026年11月29日18:15更新",
  sourceUrl: "https://www.jleague.jp/j1/standings/2026-27/",
  entries: [
    { rank: 1, teamName: "FC東京", played: 17, wins: 11, draws: 5, losses: 1, goalsFor: 39, goalsAgainst: 11, goalDifference: 28, points: 38 },
    { rank: 2, teamName: "柏レイソル", played: 16, wins: 11, draws: 1, losses: 4, goalsFor: 34, goalsAgainst: 22, goalDifference: 12, points: 34 },
    { rank: 3, teamName: "FC町田ゼルビア", played: 16, wins: 9, draws: 6, losses: 1, goalsFor: 34, goalsAgainst: 11, goalDifference: 23, points: 33 },
    { rank: 4, teamName: "サンフレッチェ広島", played: 17, wins: 9, draws: 5, losses: 3, goalsFor: 37, goalsAgainst: 17, goalDifference: 20, points: 32 },
    { rank: 5, teamName: "ヴィッセル神戸", played: 16, wins: 9, draws: 3, losses: 4, goalsFor: 27, goalsAgainst: 17, goalDifference: 10, points: 30 },
    { rank: 6, teamName: "川崎フロンターレ", played: 17, wins: 8, draws: 4, losses: 5, goalsFor: 32, goalsAgainst: 27, goalDifference: 5, points: 28 },
    { rank: 7, teamName: "横浜F・マリノス", played: 17, wins: 6, draws: 9, losses: 2, goalsFor: 26, goalsAgainst: 19, goalDifference: 7, points: 27 },
    { rank: 8, teamName: "鹿島アントラーズ", played: 16, wins: 7, draws: 4, losses: 5, goalsFor: 31, goalsAgainst: 26, goalDifference: 5, points: 25 },
    { rank: 9, teamName: "ファジアーノ岡山", played: 17, wins: 7, draws: 3, losses: 7, goalsFor: 20, goalsAgainst: 23, goalDifference: -3, points: 24 },
    { rank: 10, teamName: "浦和レッズ", played: 17, wins: 7, draws: 2, losses: 8, goalsFor: 26, goalsAgainst: 34, goalDifference: -8, points: 23 },
    { rank: 11, teamName: "京都サンガF.C.", played: 16, wins: 6, draws: 4, losses: 6, goalsFor: 25, goalsAgainst: 25, goalDifference: 0, points: 22 },
    { rank: 12, teamName: "名古屋グランパス", played: 17, wins: 6, draws: 3, losses: 8, goalsFor: 18, goalsAgainst: 24, goalDifference: -6, points: 21 },
    { rank: 13, teamName: "水戸ホーリーホック", played: 17, wins: 5, draws: 3, losses: 9, goalsFor: 16, goalsAgainst: 27, goalDifference: -11, points: 18 },
    { rank: 14, teamName: "清水エスパルス", played: 17, wins: 5, draws: 3, losses: 9, goalsFor: 12, goalsAgainst: 26, goalDifference: -14, points: 18 },
    { rank: 15, teamName: "セレッソ大阪", played: 17, wins: 4, draws: 6, losses: 7, goalsFor: 19, goalsAgainst: 34, goalDifference: -15, points: 18 },
    { rank: 16, teamName: "ジェフユナイテッド千葉", played: 17, wins: 4, draws: 4, losses: 9, goalsFor: 19, goalsAgainst: 29, goalDifference: -10, points: 16 },
    { rank: 17, teamName: "ガンバ大阪", played: 16, wins: 3, draws: 6, losses: 7, goalsFor: 18, goalsAgainst: 26, goalDifference: -8, points: 15 },
    { rank: 18, teamName: "東京ヴェルディ", played: 17, wins: 3, draws: 6, losses: 8, goalsFor: 13, goalsAgainst: 27, goalDifference: -14, points: 15 },
    { rank: 19, teamName: "V・ファーレン長崎", played: 17, wins: 3, draws: 5, losses: 9, goalsFor: 18, goalsAgainst: 25, goalDifference: -7, points: 14 },
    { rank: 20, teamName: "アビスパ福岡", played: 17, wins: 2, draws: 2, losses: 13, goalsFor: 15, goalsAgainst: 29, goalDifference: -14, points: 8 },
  ],
};
