import assert from "node:assert/strict";
import test from "node:test";
import { hiroshimaPreMatchStandings, j1Standings } from "./standings.ts";

test("12月16日公式順位表の全20クラブ", () => {
  const expected = [
    ["FC東京",44,19,13,5,1,43,12,31], ["柏レイソル",38,19,12,2,5,35,23,12], ["FC町田ゼルビア",37,19,10,7,2,37,14,23],
    ["サンフレッチェ広島",35,19,10,5,4,40,19,21], ["ヴィッセル神戸",33,18,10,3,5,30,20,10], ["横浜F・マリノス",31,19,7,10,2,27,19,8],
    ["川崎フロンターレ",31,19,9,4,6,35,28,7], ["鹿島アントラーズ",28,19,8,4,7,35,32,3], ["ファジアーノ岡山",26,19,7,5,7,21,24,-3],
    ["浦和レッズ",24,19,7,3,9,26,37,-11], ["名古屋グランパス",23,19,6,5,8,19,25,-6], ["京都サンガF.C.",22,18,6,4,8,26,29,-3],
    ["ガンバ大阪",22,19,5,7,7,20,26,-6], ["ジェフユナイテッド千葉",22,19,6,4,9,25,32,-7], ["清水エスパルス",22,19,6,4,9,17,30,-13],
    ["水戸ホーリーホック",20,19,5,5,9,18,29,-11], ["セレッソ大阪",19,19,4,7,8,21,37,-16], ["東京ヴェルディ",18,19,4,6,9,14,28,-14],
    ["V・ファーレン長崎",15,19,3,6,10,20,28,-8], ["アビスパ福岡",8,19,2,2,15,16,33,-17],
  ];
  assert.equal(j1Standings.asOfLabel, "2026年12月16日21:17更新");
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
