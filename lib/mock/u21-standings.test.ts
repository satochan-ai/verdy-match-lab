import assert from "node:assert/strict";
import test from "node:test";
import { u21EastStandings, u21WestStandings } from "./u21-standings.ts";

test("12/12 15:08 official combined standings keep EAST/WEST separate", () => {
  assert.equal(u21EastStandings.entries.length, 6);
  assert.equal(u21WestStandings.entries.length, 5);
  assert.deepEqual(u21EastStandings.entries.map(e => [e.rank,e.points,e.played,e.goalsFor,e.goalsAgainst,e.recentForm!.join("")]), [[1,19,10,24,24,"WWWLW"],[2,17,9,17,8,"WDLWW"],[3,16,8,20,7,"WLWWL"],[4,9,8,10,16,"WWWLL"],[5,9,8,13,24,"WLLLW"],[6,6,8,11,16,"LLLWL"]]);
  assert.deepEqual(u21WestStandings.entries.map(e => [e.rank,e.points,e.played,e.goalsFor,e.goalsAgainst,e.recentForm!.join("")]), [[1,21,8,18,5,"WWWWW"],[2,16,8,16,8,"WDWLW"],[3,10,8,14,16,"LLLLW"],[4,8,9,15,18,"LWLWL"],[5,3,8,6,22,"WLLLL"]]);
  assert.equal(u21EastStandings.entries[0].teamName, "U-21 東京ヴェルディ");
});
for (const standings of [u21EastStandings,u21WestStandings]) {
  test(`${standings.competition}: timestamp and arithmetic are consistent`, () => {
    assert.equal(standings.asOfLabel,"2026/12/12 15:08 公式更新・同日照合");
    assert.equal(new Set(standings.entries.map(e => e.teamName)).size,standings.entries.length);
    for (const e of standings.entries) {
      assert.equal(e.wins+e.draws+e.losses,e.played);
      assert.equal(e.wins*3+e.draws,e.points);
      assert.equal(e.goalsFor-e.goalsAgainst,e.goalDifference);
      assert.equal(e.recentForm!.length, 5);
      assert.ok(e.recentForm!.length <= Math.min(5,e.played));
    }
  });
}
