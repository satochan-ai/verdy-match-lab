import assert from "node:assert/strict";
import test from "node:test";
import { getArchiveMatches, getRecentFinishedMatch, matches } from "../mock/matches.ts";
import { machidaExtraStats, machidaFormationPhases, machidaResult } from "../mock/top-machida-result.ts";
import { scheduleMatches } from "../mock/schedule.ts";
import { getMatchResult } from "../match/result.ts";
import { getLatestFinishedFixture, getUpcomingFixtures } from "./fixture-selectors.ts";
import { validateTopFixtureConsistency } from "./top-fixture-consistency.ts";
import { beforeKyotoResult } from "./top-nagoya-test-fixture.ts";
import { topFixtures } from "./top-fixtures.ts";

test("町田戦は既存IDで一度だけ公開し、京都戦からのNEXT 5を表示する", () => {
  const id = "sched-machida-j1";
  assert.equal(machidaResult.id, id);
  assert.equal(matches.filter((match) => match.id === id).length, 1);
  assert.equal(getRecentFinishedMatch().id, "sched-machida-emperor");
  assert.equal(getArchiveMatches().filter((match) => match.id === id).length, 1);
  assert.deepEqual([machidaResult.status, machidaResult.homeScore, machidaResult.awayScore, getMatchResult(machidaResult)], ["finished", 4, 1, "loss"]);
  const historicalFixtures = beforeKyotoResult(topFixtures);
  const latest = getLatestFinishedFixture(historicalFixtures);
  assert.deepEqual([latest?.id, latest?.detailMatchId, latest?.score], [id, id, { home: 4, away: 1 }]);
  assert.deepEqual(getUpcomingFixtures(historicalFixtures, new Date("2026-11-29T19:00:00+09:00")).map((fixture) => fixture.id), [
    "sched-kyoto", "sched-machida-emperor", "sched-gamba-j1", "sched-kashima-away",
  ]);
  assert.deepEqual(validateTopFixtureConsistency(scheduleMatches, matches), []);
});

test("得点は5件で、アシストと所属を保持する", () => {
  assert.deepEqual(machidaResult.goals.map(({ minute, scorer, assist, team }) => [minute, scorer, assist, team]), [
    ["3'", "西村 拓真", "望月 ヘンリー海輝", "FC町田ゼルビア"],
    ["15'", "ミッチェル デューク", "望月 ヘンリー海輝", "FC町田ゼルビア"],
    ["50'", "白井 亮丞", "溝口 修平", "東京ヴェルディ"],
    ["60'", "テテ イェンギ", "相馬 勇紀", "FC町田ゼルビア"],
    ["89'", "テテ イェンギ", "仙頭 啓矢", "FC町田ゼルビア"],
  ]);
  const byTeam = (name: string) => machidaResult.goals.filter((goal) => goal.team === name).length;
  assert.deepEqual([byTeam(machidaResult.homeTeam.name), byTeam(machidaResult.awayTeam.name)], [machidaResult.homeScore, machidaResult.awayScore]);
  assert.deepEqual(machidaResult.goals.filter((goal) => Number.parseInt(goal.minute, 10) < 46).length, 2);
});

test("警告は東京Vの2件のみ。交代は町田4人・東京V6人", () => {
  assert.deepEqual(machidaResult.cards.map(({ minute, player, team, type }) => [minute, player, team, type]), [
    ["64'", "染野 唯月", "東京ヴェルディ", "yellow"], ["70'", "福田 湧矢", "東京ヴェルディ", "yellow"],
  ]);
  const minutes = (team: string) => machidaResult.substitutions.filter((s) => s.team === team).map((s) => s.minute);
  assert.deepEqual(minutes(machidaResult.homeTeam.name), ["61'", "82'", "82'", "90+1'"]);
  assert.deepEqual(minutes(machidaResult.awayTeam.name), ["45'", "45'", "45'", "66'", "73'", "90+3'"]);
});

test("公式記録の運営情報と通算スタッツを保持する", () => {
  assert.deepEqual(machidaResult.officialRecord, {
    kickoff: "16:03", attendance: 11062, weather: "晴れ", temperature: "10.3℃", humidity: "34%",
    referee: "福島 孝一郎", assistantReferees: ["三原 純", "津野 洋平"], fourthOfficial: "谷本 涼",
    varReferee: "荒木 友輔", assistantVarReferee: "安藤 康平",
    sourceUrl: "https://www.jleague.jp/match/j1/2026/112927/",
  });
  assert.deepEqual(machidaResult.matchStats.home, {
    shots: 21, shotsOnTarget: 6, possession: "54%", passSuccessRate: "82.5%", distance: "120.77km", sprints: 115,
    offsides: 0, corners: 2, freeKicks: 8, yellowCards: 0, redCards: 0,
  });
  assert.deepEqual(machidaResult.matchStats.away, {
    shots: 8, shotsOnTarget: 5, possession: "46%", passSuccessRate: "78.4%", distance: "122.39km", sprints: 111,
    offsides: 4, corners: 5, freeKicks: 15, yellowCards: 2, redCards: 0,
  });
  assert.deepEqual(machidaExtraStats.fullTime.home.xg, 3.0);
  assert.deepEqual(machidaExtraStats.fullTime.away.xg, 0.58);
  assert.deepEqual(machidaExtraStats.firstHalf, {
    home: { xg: 1.92, shots: 12, shotsOnTarget: 3, possession: "55%" },
    away: { xg: 0.21, shots: 4, shotsOnTarget: 2, possession: "45%" },
  });
});

test("先発は各11人。ベンチは町田6人・東京V9人で、メモの左→右の並びを保つ", () => {
  const names = (group: Record<string, string[]>) => Object.values(group).flat();
  assert.equal(names(machidaResult.actualLineups.home.starters).length, 11);
  assert.equal(names(machidaResult.actualLineups.away.starters).length, 11);
  assert.equal(names(machidaResult.actualLineups.home.bench).length, 6);
  assert.equal(names(machidaResult.actualLineups.away.bench).length, 9);
  assert.deepEqual(machidaResult.actualLineups.home.starters.MF, ["7 相馬 勇紀", "31 ネタ ラヴィ", "16 前 寛之", "6 望月 ヘンリー海輝"]);
  assert.deepEqual(machidaResult.actualLineups.away.starters.DF, ["18 溝口 修平", "29 佐古 真礼", "4 林 尚輝", "22 内田 陽介"]);
  assert.deepEqual(machidaResult.actualLineups.away.starters.MF, ["14 福田 湧矢", "10 森田 晃樹", "16 平川 怜", "7 松橋 優安"]);
});

const expectedPhases = {
  home: [
    ["開始", "3-4-2-1", [[1], [3, 24, 50], [7, 31, 16, 6], [20, 99], [15]]],
    ["61分", "3-4-2-1", [[1], [3, 24, 50], [7, 31, 16, 6], [34, 99], [15]]],
    ["82分", "3-4-2-1", [[1], [3, 24, 50], [7, 18, 16, 6], [34, 8], [99]]],
    ["90+1分", "3-4-2-1", [[1], [3, 24, 50], [7, 18, 23, 6], [34, 8], [99]]],
  ],
  away: [
    ["開始", "4-4-2", [[1], [18, 29, 4, 22], [14, 10, 16, 7], [33, 9]]],
    ["45分", "4-4-2", [[1], [18, 29, 4, 35], [14, 10, 16, 25], [27, 9]]],
    ["66分", "4-4-2", [[1], [18, 29, 4, 35], [14, 10, 8, 25], [27, 9]]],
    ["73分", "4-4-2", [[1], [18, 29, 4, 35], [11, 10, 8, 25], [27, 9]]],
    ["90+3分", "4-4-2", [[1], [18, 29, 4, 35], [11, 10, 8, 25], [27, 45]]],
  ],
} as const;

test("全9段階で、配置順と在場選手が公式の交代と一致し、全員11人", () => {
  for (const side of ["home", "away"] as const) {
    const team = side === "home" ? machidaResult.homeTeam : machidaResult.awayTeam;
    const official = machidaResult.actualLineups[side];
    const starters = Object.values(official.starters).flat().map((player) => player.slice(player.indexOf(" ") + 1));
    assert.equal(machidaFormationPhases[side].length, expectedPhases[side].length);

    machidaFormationPhases[side].forEach(({ label, lineup }, i) => {
      const [expectedLabel, formation, rows] = expectedPhases[side][i];
      const minute = Number.parseInt(label, 10);
      const expectedPlayers = new Set(starters);
      for (const change of machidaResult.substitutions) {
        // "90+1'" は90として扱い、同じ分の交代は同じ段階に含める。
        if (change.team === team.name && Number.parseInt(change.minute, 10) <= minute) {
          assert.ok(expectedPlayers.delete(change.playerOut), `${change.playerOut}は在場`);
          expectedPlayers.add(change.playerIn);
        }
      }
      assert.equal(label, expectedLabel);
      assert.equal(lineup.formation, formation);
      assert.deepEqual(lineup.starters.map((player) => player.number), rows.flat());
      assert.equal(lineup.starters.length, 11);
      assert.deepEqual(new Set(lineup.starters.map((player) => player.name)), expectedPlayers);
    });
  }
});

test("三策の答え合わせと、公開時プレビュー内容の保持", () => {
  assert.deepEqual(machidaResult.strategies.map((s) => s.result), ["miss", "partial", "partial"]);
  assert.ok(machidaResult.strategies.every((s) => s.resultComment && s.description.includes("狙い")));
});
