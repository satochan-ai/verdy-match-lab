import { belezaInacLeagueMatch } from "../mock/beleza-inac-league.ts";
import type { CommonFixture } from "../types/fixture";

// 過去時点のセレクターテストでは後から確定した皇后杯結果・次戦を巻き戻す。
export function beforeChukyoResult(fixtures: CommonFixture[]): CommonFixture[] {
  return fixtures.filter((fixture) => fixture.id !== "beleza-empress-2026-3").map((fixture) => fixture.id === "beleza-empress-2026-2" ? {
    ...fixture, kickoffAt: "2026-11-28T14:00:00+09:00", status: "scheduled", score: undefined, detailMatchId: undefined,
  } : fixture);
}

export function beforeBelezaInacResult(fixtures: CommonFixture[]): CommonFixture[] {
  return beforeChukyoResult(fixtures).map((fixture) => fixture.id === belezaInacLeagueMatch.id ? {
    ...fixture,
    kickoffAt: `2026-11-23T${belezaInacLeagueMatch.scheduledKickoff}:00+09:00`,
    status: "scheduled",
    score: undefined,
    detailMatchId: undefined,
  } : fixture);
}
