import assert from "node:assert/strict";
import test from "node:test";
import { kyotoRunning, verdyRunning, mean, runningAverage } from "./kyoto-running-data.ts";

test("10試合の距離・回数はFootball LABの実測値、相手値も保持", () => {
 assert.deepEqual(verdyRunning.map(m => [m.date,m.distanceM,m.sprints,m.opponentDistanceM,m.opponentSprints]), [["2026-11-01",118800,111,113051,108],["2026-11-07",112805,99,110411,106],["2026-11-21",117245,134,112058,127],["2026-11-25",113166,106,119225,122],["2026-11-29",122388,111,120773,115]]);
 assert.deepEqual(kyotoRunning.map(m => [m.date,m.distanceM,m.sprints,m.opponentDistanceM,m.opponentSprints]), [["2026-10-24",112156,116,104839,93],["2026-10-31",117293,144,114245,129],["2026-11-07",113283,114,108576,101],["2026-11-21",117423,125,119594,163],["2026-11-28",119552,130,116598,119]]);
 assert.ok([...verdyRunning,...kyotoRunning].every(m=>m.url.startsWith("https://www.football-lab.jp/")));
});
test("平均は丸め前の値で計算し、欠損をゼロ扱いしない", () => {
 assert.deepEqual(runningAverage(verdyRunning),{distanceM:116880.8,sprints:112.2});
 assert.deepEqual(runningAverage(kyotoRunning),{distanceM:115941.4,sprints:125.8});
 assert.deepEqual(runningAverage(verdyRunning.filter(m=>m.opponent!=="水戸")),{distanceM:117809.5,sprints:113.75});
 assert.deepEqual(runningAverage(kyotoRunning.filter(m=>m.opponent!=="G大阪")),{distanceM:116887.75,sprints:128.25});
 assert.equal(mean([null,10,20]),15); assert.equal(mean([null]),null); assert.equal(mean([]),null);
});
