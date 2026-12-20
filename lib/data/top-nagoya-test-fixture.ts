import type { CommonFixture } from "../types/fixture";

export function beforeGambaResult(fixtures: readonly CommonFixture[]): CommonFixture[] {
  return fixtures.filter(f => f.id !== "sched-urawa-2027").map(f => f.id === "sched-kashima-away" ? { ...f, kickoffAt: "2026-12-19T15:00:00+09:00", status: "scheduled" as const, score: undefined, detailMatchId: undefined } : f).map(f => f.id === "sched-gamba-j1" ? { ...f, kickoffAt: "2026-12-12T16:00:00+09:00", status: "scheduled", score: undefined, detailMatchId: undefined } : f);
}

export function beforeMachidaEmperorResult(fixtures: readonly CommonFixture[]): CommonFixture[] {
  fixtures = beforeGambaResult(fixtures);
  return fixtures.map(f => f.id === "sched-machida-emperor" ? { ...f, status: "scheduled", score: undefined, detailMatchId: undefined } : f);
}

export function beforeKyotoResult(fixtures: readonly CommonFixture[]): CommonFixture[] {
  return beforeMachidaEmperorResult(fixtures).map(fixture => fixture.id === "sched-kyoto" ? { ...fixture, kickoffAt: "2026-12-05T14:00:00+09:00", status: "scheduled", score: undefined, detailMatchId: undefined } : fixture);
}

// 結果反映前の表示を、当時の予定キックオフで再現する。
export function beforeMachidaResult(fixtures: readonly CommonFixture[]): CommonFixture[] {
  return beforeKyotoResult(fixtures).map((fixture) => fixture.id === "sched-machida-j1"
    ? { ...fixture, kickoffAt: "2026-11-29T16:00:00+09:00", status: "scheduled", score: undefined, detailMatchId: undefined }
    : fixture);
}

export function beforeMitoResult(fixtures: readonly CommonFixture[]): CommonFixture[] {
  return beforeMachidaResult(fixtures).map((fixture) => fixture.id === "sched-mito"
    ? { ...fixture, kickoffAt: "2026-11-25T19:00:00+09:00", status: "scheduled", score: undefined, detailMatchId: undefined }
    : fixture);
}

export function beforeNagoyaResult(fixtures: readonly CommonFixture[]): CommonFixture[] {
  return beforeMitoResult(fixtures).map((fixture) => fixture.id === "sched-nagoya"
    ? { ...fixture, kickoffAt: "2026-11-21T14:00:00+09:00", status: "scheduled", score: undefined, detailMatchId: undefined }
    : fixture);
}
