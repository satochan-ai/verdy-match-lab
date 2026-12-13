import assert from "node:assert/strict";
import test from "node:test";
import { hiroshimaPreMatchStandings, j1Standings } from "./standings.ts";

test("12月12日公式順位表の全20クラブ", () => {
  const expected = [
    ["FC東京",41,18,12,5,1,40,11,29], ["FC町田ゼルビア",37,18,10,7,1,37,13,24], ["柏レイソル",37,17,12,1,4,35,22,13],
    ["ヴィッセル神戸",33,18,10,3,5,30,20,10], ["サンフレッチェ広島",32,18,9,5,4,37,18,19], ["横浜F・マリノス",28,18,6,10,2,26,19,7],
    ["川崎フロンターレ",28,18,8,4,6,32,28,4], ["鹿島アントラーズ",25,17,7,4,6,33,29,4], ["ファジアーノ岡山",25,18,7,4,7,21,24,-3],
    ["浦和レッズ",24,18,7,3,8,26,34,-8], ["京都サンガF.C.",22,17,6,4,7,25,26,-1], ["名古屋グランパス",22,18,6,4,8,18,24,-6],
    ["清水エスパルス",22,19,6,4,9,17,30,-13], ["ガンバ大阪",19,18,4,7,7,19,26,-7], ["ジェフユナイテッド千葉",19,18,5,4,9,22,31,-9],
    ["水戸ホーリーホック",19,18,5,4,9,17,28,-11], ["セレッソ大阪",19,19,4,7,8,21,37,-16], ["東京ヴェルディ",18,19,4,6,9,14,28,-14],
    ["V・ファーレン長崎",15,18,3,6,9,20,27,-7], ["アビスパ福岡",8,18,2,2,14,15,30,-15],
  ];
  assert.equal(j1Standings.asOfLabel, "2026年12月12日18:15更新");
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
