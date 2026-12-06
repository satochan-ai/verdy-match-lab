import assert from "node:assert/strict";
import test from "node:test";
import { belezaFixtures as currentFixtures } from "../data/beleza-fixtures.ts";
import { getLatestFinishedFixture, getNextFixture, getSeasonHistory, getUpcomingFixtures } from "../data/fixture-selectors.ts";
import { getCategoryDetailHref } from "../data/category-match-details.ts";
import { weLeagueStandings } from "./beleza-standings.ts";
import { chukyoMatch, chukyoHalfScores, chukyoGoals, chukyoSubstitutions, chukyoBelezaLineup, chukyoOpponentLineup, chukyoStats } from "./beleza-chukyo-empress.ts";

const belezaFixtures = currentFixtures.filter(f => f.id !== "beleza-empress-2026-qf").map(f => f.id === "beleza-empress-2026-3" ? { ...f, isHome: true, status: "scheduled" as const, score: undefined, detailMatchId: undefined } : f);

test("皇后杯の結果と次戦を既存IDから表示し、リーグ成績と分離する", () => {
  const history = getSeasonHistory(belezaFixtures);
  const match = getLatestFinishedFixture(belezaFixtures)!;
  assert.equal(match.id, chukyoMatch.id);
  assert.equal(history.filter((f) => f.id === chukyoMatch.id).length, 1);
  assert.deepEqual(match.score, { home: 8, away: 0 });
  assert.equal(getCategoryDetailHref("beleza", match.detailMatchId), "/beleza/matches/beleza-empress-2026-2");
  assert.deepEqual(chukyoHalfScores, { firstHalf: "3-0", secondHalf: "5-0" });
  assert.deepEqual(chukyoGoals.map(({ minute, scorer }) => [minute, scorer]), [["3'", "北村 菜々美"], ["32'", "松田 紫野"], ["37'", "松岡 瑛茉"], ["53'", "ダネル・タン"], ["65'", "式田 和"], ["66'", "ダネル・タン"], ["78'", "式田 和"], ["90+2'", "青木 夕菜"]]);
  for (const lineup of [chukyoBelezaLineup, chukyoOpponentLineup]) assert.equal(Object.values(lineup.starters).flat().length, 11);
  assert.equal(Object.values(chukyoBelezaLineup.bench).flat().length, 8);
  assert.equal(Object.values(chukyoOpponentLineup.bench).flat().length, 9);
  assert.equal(chukyoSubstitutions.length, 10);
  assert.deepEqual(chukyoStats.map((row) => [...row]), [["シュート",15,2],["CK",5,0],["直接FK",3,2],["間接FK",0,8],["オフサイドによる間接FK",0,8],["PK",0,0]]);
  const next = getNextFixture(belezaFixtures, new Date("2026-11-29T12:00:00+09:00"))!;
  assert.deepEqual([next.id, next.opponentName, next.kickoffAt, next.venue], ["beleza-empress-2026-3", "セレッソ大阪ヤンマーレディース", "2026-12-06T13:00:00+09:00", "テクノポート福井スタジアム"]);
  assert.deepEqual(getUpcomingFixtures(belezaFixtures, new Date("2026-11-29T12:00:00+09:00"), 5).map((f) => f.id), ["beleza-empress-2026-3", "beleza-league-2026-12", "beleza-league-2026-13", "beleza-league-2026-14", "beleza-kracie-2026-7"]);
  const league = history.filter((f) => f.competition.name === "2026/27 WEリーグ");
  const own = weLeagueStandings.entries.find((e) => e.teamName === match.teamName)!;
  assert.equal(league.length, own.played);
  assert.equal(league.reduce((sum, f) => sum + (f.isHome ? f.score!.home : f.score!.away), 0), own.goalsFor);
  assert.equal(league.reduce((sum, f) => sum + (f.isHome ? f.score!.away : f.score!.home), 0), own.goalsAgainst);
});

test("開始時刻未定の日付は他大会の確定日時と順に並び、日付経過後に除外する", () => {
  const dayOnly = belezaFixtures.find((f) => f.id === "beleza-league-2026-12")!;
  const later = { ...dayOnly, id: "confirmed-later", kickoffStatus: "confirmed" as const, kickoffAt: "2027-02-07T12:00:00+09:00", kickoffDate: undefined };
  assert.equal(getNextFixture([later, dayOnly], new Date("2027-02-06T12:00:00+09:00"))?.id, dayOnly.id);
  assert.equal(getNextFixture([later, dayOnly], new Date("2027-02-07T00:00:00+09:00"))?.id, later.id);
});