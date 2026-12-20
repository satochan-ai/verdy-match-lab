import { belezaInacLeagueMatch } from "../mock/beleza-inac-league.ts";
import type { CommonFixture } from "../types/fixture";

// 過去時点のセレクターテストでは後から確定した皇后杯結果・次戦を巻き戻す。
export function beforeChukyoResult(fixtures: CommonFixture[]): CommonFixture[] {
  return fixtures.filter((fixture) => !["beleza-empress-2026-3", "beleza-empress-2026-qf", "beleza-league-2026-13", "beleza-league-2026-14", "beleza-kracie-2026-7", "beleza-kracie-2026-8", ...Array.from({ length: 8 }, (_, i) => `beleza-league-2026-${i + 15}`)].includes(fixture.id)).map((fixture) => fixture.id === "beleza-empress-2026-2" ? {
    ...fixture, kickoffAt: "2026-11-28T14:00:00+09:00", status: "scheduled", score: undefined, detailMatchId: undefined,
  } : fixture.id === "beleza-league-2026-12" ? { ...fixture, opponentName: "ジェフユナイテッド市原・千葉レディース", kickoffAt: undefined, kickoffStatus: "date_range", venue: undefined, broadcast: undefined, kickoffDate: undefined, dateLabel: "2027.02.06 or 02.07（開催日未定）", sourceUrl: "https://www.verdy.co.jp/beleza/news/15003" } : fixture);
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
