import assert from "node:assert/strict";
import test from "node:test";
import { hiroshimaPreMatchStandings, j1Standings } from "./standings.ts";

test("12月19日公式順位表の全20クラブ", () => {
  const expected = [["FC東京", 45, 20, 13, 6, 1, 43, 12, 31], ["サンフレッチェ広島", 38, 20, 11, 5, 4, 44, 19, 25], ["柏レイソル", 38, 20, 12, 2, 6, 35, 27, 8], ["FC町田ゼルビア", 37, 20, 10, 7, 3, 37, 15, 22], ["ヴィッセル神戸", 36, 19, 11, 3, 5, 32, 21, 11], ["川崎フロンターレ", 34, 20, 10, 4, 6, 39, 28, 11], ["横浜F・マリノス", 31, 20, 7, 10, 3, 28, 21, 7], ["鹿島アントラーズ", 31, 20, 9, 4, 7, 37, 33, 4], ["ファジアーノ岡山", 26, 20, 7, 5, 8, 22, 29, -7], ["京都サンガF.C.", 25, 19, 7, 4, 8, 31, 30, 1], ["ガンバ大阪", 25, 20, 6, 7, 7, 21, 26, -5], ["ジェフユナイテッド千葉", 25, 20, 7, 4, 9, 26, 32, -6], ["浦和レッズ", 25, 20, 7, 4, 9, 27, 38, -11], ["名古屋グランパス", 23, 20, 6, 5, 9, 19, 29, -10], ["清水エスパルス", 23, 20, 6, 5, 9, 18, 31, -13], ["水戸ホーリーホック", 21, 20, 5, 6, 9, 18, 29, -11], ["セレッソ大阪", 19, 20, 4, 7, 9, 21, 38, -17], ["東京ヴェルディ", 18, 20, 4, 6, 10, 15, 30, -15], ["V・ファーレン長崎", 16, 20, 3, 7, 10, 21, 29, -8], ["アビスパ福岡", 9, 20, 2, 3, 15, 17, 34, -17]];
  assert.equal(j1Standings.asOfLabel, "2026年12月19日18:33更新（京都・神戸は19試合）");
  assert.equal(j1Standings.sourceUrl, "https://www.jleague.jp/j1/standings/2026-27/");
  assert.deepEqual(j1Standings.entries.map(e => [e.teamName,e.points,e.played,e.wins,e.draws,e.losses,e.goalsFor,e.goalsAgainst,e.goalDifference]), expected);
  assert.deepEqual(j1Standings.entries.map(e => e.rank), Array.from({length:20}, (_,i) => i+1));
  for (const e of j1Standings.entries) { assert.equal(e.wins+e.draws+e.losses,e.played); assert.equal(3*e.wins+e.draws,e.points); assert.equal(e.goalsFor-e.goalsAgainst,e.goalDifference); }
});
test("広島戦の試合前スナップショットを維持", () => {
  assert.deepEqual(hiroshimaPreMatchStandings, {
    competition: "2026／27 明治安田J1リーグ", asOfLabel: "2026年10月9日21:29更新",
    sourceUrl: "https://www.jleague.jp/j1/standings/2026-27/",
    entries: [
      { rank: 3, teamName: "サンフレッチェ広島", played: 8, wins: 5, draws: 2, losses: 1, goalsFor: 20, goalsAgainst: 6, goalDifference: 14, points: 17 },
      { rank: 19, teamName: "東京ヴェルディ", played: 8, wins: 0, draws: 4, losses: 4, goalsFor: 4, goalsAgainst: 12, goalDifference: -8, points: 4 },
    ],
  });
});
