import assert from "node:assert/strict";
import test from "node:test";
import { hiroshimaPreMatchStandings, j1Standings } from "./standings.ts";

test("J1 standings hold exactly 20 clubs with unique, sequential ranks 1-20", () => {
  assert.equal(j1Standings.entries.length, 20);
  const ranks = j1Standings.entries.map((entry) => entry.rank);
  assert.deepEqual(ranks, Array.from({ length: 20 }, (_, i) => i + 1));
  assert.equal(new Set(j1Standings.entries.map((entry) => entry.teamName)).size, 20);
});

test("東京ヴェルディの第17節成績", () => {
  assert.deepEqual(j1Standings.entries.find(e => e.teamName === "東京ヴェルディ"), {
    rank: 18, teamName: "東京ヴェルディ", played: 17, wins: 3, draws: 6, losses: 8,
    goalsFor: 13, goalsAgainst: 27, goalDifference: -14, points: 15,
  });
});

test("J1 standings entries are internally consistent (points and goal difference derive from played record)", () => {
  for (const entry of j1Standings.entries) {
    assert.equal(entry.wins + entry.draws + entry.losses, entry.played);
    assert.equal(entry.wins * 3 + entry.draws, entry.points);
    assert.equal(entry.goalsFor - entry.goalsAgainst, entry.goalDifference);
  }
});

test("J1 standings expose the official source and as-of label", () => {
  assert.equal(j1Standings.sourceUrl, "https://www.jleague.jp/j1/standings/2026-27/");
  assert.equal(j1Standings.asOfLabel, "2026年11月29日18:15更新");
});

test("J1 standings snapshot reflects the official 11/29 18:15 update (14 clubs at 17 played, 6 at 16) and has balanced totals", () => {
  const entries = j1Standings.entries;
  assert.equal(entries.filter((entry) => entry.played === 17).length, 14);
  assert.equal(entries.filter((entry) => entry.played === 16).length, 6);
  assert.equal(entries.reduce((sum, e) => sum + e.wins, 0), entries.reduce((sum, e) => sum + e.losses, 0));
  assert.equal(entries.reduce((sum, e) => sum + e.goalsFor, 0), entries.reduce((sum, e) => sum + e.goalsAgainst, 0));
  assert.equal(entries.find((entry) => entry.teamName === "横浜F・マリノス")?.rank, 7);
});

test("全20クラブの順位と公式成績", () => {
  assert.deepEqual(j1Standings.entries.map(e => [e.teamName, e.points, e.played, e.wins, e.draws, e.losses, e.goalsFor, e.goalsAgainst, e.goalDifference]), [
    ["FC東京", 38, 17, 11, 5, 1, 39, 11, 28],
    ["柏レイソル", 34, 16, 11, 1, 4, 34, 22, 12],
    ["FC町田ゼルビア", 33, 16, 9, 6, 1, 34, 11, 23],
    ["サンフレッチェ広島", 32, 17, 9, 5, 3, 37, 17, 20],
    ["ヴィッセル神戸", 30, 16, 9, 3, 4, 27, 17, 10],
    ["川崎フロンターレ", 28, 17, 8, 4, 5, 32, 27, 5],
    ["横浜F・マリノス", 27, 17, 6, 9, 2, 26, 19, 7],
    ["鹿島アントラーズ", 25, 16, 7, 4, 5, 31, 26, 5],
    ["ファジアーノ岡山", 24, 17, 7, 3, 7, 20, 23, -3],
    ["浦和レッズ", 23, 17, 7, 2, 8, 26, 34, -8],
    ["京都サンガF.C.", 22, 16, 6, 4, 6, 25, 25, 0],
    ["名古屋グランパス", 21, 17, 6, 3, 8, 18, 24, -6],
    ["水戸ホーリーホック", 18, 17, 5, 3, 9, 16, 27, -11],
    ["清水エスパルス", 18, 17, 5, 3, 9, 12, 26, -14],
    ["セレッソ大阪", 18, 17, 4, 6, 7, 19, 34, -15],
    ["ジェフユナイテッド千葉", 16, 17, 4, 4, 9, 19, 29, -10],
    ["ガンバ大阪", 15, 16, 3, 6, 7, 18, 26, -8],
    ["東京ヴェルディ", 15, 17, 3, 6, 8, 13, 27, -14],
    ["V・ファーレン長崎", 14, 17, 3, 5, 9, 18, 25, -7],
    ["アビスパ福岡", 8, 17, 2, 2, 13, 15, 29, -14],
  ]);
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
