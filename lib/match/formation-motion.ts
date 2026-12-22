import type { PredictedLineup } from "@/types/domain";

/** x は列の左端（ピッチ幅に対する%）、y は上段0〜GK段1。 */
export type Slot = { x: number; y: number };
export type Placement = Slot & { on: boolean; entering: boolean };

/** 全選手を同じ幅（最大4列＝25%）で扱い、列の中心だけを動かす。 */
export const SLOT_WIDTH = 25;

/** 背番号ごとの配置。startersは先頭がGK、以降はDF→FWの行順。 */
export function formationSlots({ formation, starters }: PredictedLineup): Map<number, Slot> {
  const rows = formation.split("-").map(Number);
  const slots = new Map<number, Slot>();
  let index = 1;
  rows.forEach((count, rowIndex) => {
    for (let column = 0; column < count; column += 1, index += 1) {
      slots.set(starters[index].number!, { x: ((column + 0.5) / count) * 100 - SLOT_WIDTH / 2, y: (rows.length - 1 - rowIndex) / rows.length });
    }
  });
  slots.set(starters[0].number!, { x: 50 - SLOT_WIDTH / 2, y: 1 });
  return slots;
}

/** 出場しない選手は、最初に出場する段階の位置で非表示にしておく。 */
export function initialPlacements(phases: Map<number, Slot>[], index: number): Record<number, Placement> {
  const result: Record<number, Placement> = {};
  for (const slots of [phases[index], ...phases]) {
    for (const [number, slot] of slots) {
      result[number] ??= { ...slot, on: phases[index].has(number), entering: false };
    }
  }
  return result;
}

/** 残る選手は移動、退く選手はその場で消え、入る選手は移動せず新位置に現れる。 */
export function nextPlacements(previous: Record<number, Placement>, slots: Map<number, Slot>): Record<number, Placement> {
  return Object.fromEntries(Object.entries(previous).map(([key, placement]) => {
    const slot = slots.get(Number(key));
    return [key, slot ? { ...slot, on: true, entering: !placement.on } : { ...placement, on: false, entering: false }];
  }));
}
