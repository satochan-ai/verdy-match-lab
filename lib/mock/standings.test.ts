import assert from "node:assert/strict";
import test from "node:test";
import { hiroshimaPreMatchStandings, j1Standings } from "./standings.ts";

test("J1 standings hold exactly 20 clubs with unique, sequential ranks 1-20", () => {
  assert.equal(j1Standings.entries.length, 20);
  const ranks = j1Standings.entries.map((entry) => entry.rank);
  assert.deepEqual(ranks, Array.from({ length: 20 }, (_, i) => i + 1));
  assert.equal(new Set(j1Standings.entries.map((entry) => entry.teamName)).size, 20);
});

test("東京ヴェルディの第18節成績", () => {
  assert.deepEqual(j1Standings.entries.find(e => e.teamName === "東京ヴェルディ"), {
    rank: 17, teamName: "東京ヴェルディ", played: 18, wins: 4, draws: 6, losses: 8,
    goalsFor: 14, goalsAgainst: 27, goalDifference: -13, points: 18,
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
  assert.equal(j1Standings.asOfLabel, "2026年12月6日18:10更新");
});

test("J1 standings snapshot reflects the official 12/6 18:10 update (14 clubs at 18 played, 6 at 17) and has balanced totals", () => {
  const entries = j1Standings.entries;
  assert.equal(entries.filter((entry) => entry.played === 18).length, 14);
  assert.equal(entries.filter((entry) => entry.played === 17).length, 6);
  assert.equal(entries.reduce((sum, e) => sum + e.wins, 0), entries.reduce((sum, e) => sum + e.losses, 0));
  assert.equal(entries.reduce((sum, e) => sum + e.goalsFor, 0), entries.reduce((sum, e) => sum + e.goalsAgainst, 0));
  assert.equal(entries.find((entry) => entry.teamName === "横浜F・マリノス")?.rank, 6);
});

test("全20クラブの順位と公式成績", () => {
  assert.deepEqual(j1Standings.entries.map(e => [e.teamName, e.points, e.played, e.wins, e.draws, e.losses, e.goalsFor, e.goalsAgainst, e.goalDifference]), [
  [
    "FC東京",
    41,
    18,
    12,
    5,
    1,
    40,
    11,
    29
  ],
  [
    "柏レイソル",
    37,
    17,
    12,
    1,
    4,
    35,
    22,
    13
  ],
  [
    "FC町田ゼルビア",
    34,
    17,
    9,
    7,
    1,
    35,
    12,
    23
  ],
  [
    "ヴィッセル神戸",
    33,
    17,
    10,
    3,
    4,
    28,
    17,
    11
  ],
  [
    "サンフレッチェ広島",
    32,
    18,
    9,
    5,
    4,
    37,
    18,
    19
  ],
  [
    "横浜F・マリノス",
    28,
    18,
    6,
    10,
    2,
    26,
    19,
    7
  ],
  [
    "川崎フロンターレ",
    28,
    18,
    8,
    4,
    6,
    32,
    28,
    4
  ],
  [
    "鹿島アントラーズ",
    25,
    17,
    7,
    4,
    6,
    33,
    29,
    4
  ],
  [
    "ファジアーノ岡山",
    25,
    18,
    7,
    4,
    7,
    21,
    24,
    -3
  ],
  [
    "浦和レッズ",
    24,
    18,
    7,
    3,
    8,
    26,
    34,
    -8
  ],
  [
    "京都サンガF.C.",
    22,
    17,
    6,
    4,
    7,
    25,
    26,
    -1
  ],
  [
    "名古屋グランパス",
    22,
    18,
    6,
    4,
    8,
    18,
    24,
    -6
  ],
  [
    "ジェフユナイテッド千葉",
    19,
    18,
    5,
    4,
    9,
    22,
    31,
    -9
  ],
  [
    "水戸ホーリーホック",
    19,
    18,
    5,
    4,
    9,
    17,
    28,
    -11
  ],
  [
    "清水エスパルス",
    19,
    18,
    5,
    4,
    9,
    14,
    28,
    -14
  ],
  [
    "セレッソ大阪",
    19,
    18,
    4,
    7,
    7,
    20,
    35,
    -15
  ],
  [
    "東京ヴェルディ",
    18,
    18,
    4,
    6,
    8,
    14,
    27,
    -13
  ],
  [
    "ガンバ大阪",
    16,
    17,
    3,
    7,
    7,
    18,
    26,
    -8
  ],
  [
    "V・ファーレン長崎",
    15,
    18,
    3,
    6,
    9,
    20,
    27,
    -7
  ],
  [
    "アビスパ福岡",
    8,
    18,
    2,
    2,
    14,
    15,
    30,
    -15
  ]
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
