import assert from "node:assert/strict";
import test from "node:test";
import { formationSlots, initialPlacements, nextPlacements } from "./formation-motion.ts";
import { kashimaFormationPhases } from "../mock/top-kashima-result.ts";

const away = kashimaFormationPhases.away.map(({ lineup }) => formationSlots(lineup));

test("鹿島戦の各フェーズは11人を背番号で配置する", () => {
  for (const { lineup } of [...kashimaFormationPhases.away, ...kashimaFormationPhases.home]) assert.equal(formationSlots(lineup).size, 11);
});

test("残る選手は移動、入る選手は新位置に現れ、退く選手はその場に残る", () => {
  const start = initialPlacements(away, 0);
  const next = nextPlacements(start, away[2]);
  assert.deepEqual(next[14], { ...away[2].get(14), on: true, entering: false });
  assert.notEqual(next[14].x, start[14].x);
  assert.deepEqual(next[19], { ...away[2].get(19), on: true, entering: true });
  assert.deepEqual(next[24], { ...start[24], on: false, entering: false });
  assert.equal(Object.values(next).filter(({ on }) => on).length, 11);
});
