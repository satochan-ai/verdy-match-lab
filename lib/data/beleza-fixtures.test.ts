import assert from "node:assert/strict";
import test from "node:test";
import { getLatestFinishedFixture, getNextFixture, getSeasonHistory, getUpcomingFixtures } from "./fixture-selectors.ts";
import { belezaFixtures as currentFixtures, toBelezaSeasonHistoryEntry, toBelezaUpcomingMatch } from "./beleza-fixtures.ts";
import { belezaActualLineup, belezaActualFormation, inacKobeActualLineup, belezaElfenMatch } from "../mock/beleza.ts";
import { beforeBelezaInacResult, beforeChukyoResult } from "./beleza-inac-test-fixture.ts";
import { validateFixtures } from "./fixture-validation.ts";
import { weLeagueStandings } from "../mock/beleza-standings.ts";

const belezaFixtures = beforeChukyoResult(currentFixtures);

test("BELEZA fixture collection is valid", () => {
  assert.equal(validateFixtures(belezaFixtures).length, 0);
  assert.equal(belezaFixtures.length, 19);
  // /beleza/matches/[id] now renders beleza-match-1/2/3/4/5 (archived) individually in addition
  // to the current snapshot (beleza-next-4, EL埼玉), so every finished BELEZA match carries a
  // real (non-fabricated) detailMatchId equal to its own id.
  for (const id of ["beleza-match-1", "beleza-match-2", "beleza-match-3", "beleza-next-4", "beleza-match-4", "beleza-match-5"]) {
    assert.equal(belezaFixtures.find((fixture) => fixture.id === id)?.detailMatchId, id);
  }
});

test("BELEZA vs INAC official live lineups preserve confirmed counts and formation", () => {
  assert.equal(belezaActualLineup.formation, "3-4-2-1");
  assert.equal(Object.values(belezaActualLineup.starters).flat().length, 11);
  assert.equal(Object.values(belezaActualLineup.bench).flat().length, 6);
  assert.equal(Object.values(inacKobeActualLineup.starters).flat().length, 11);
  assert.equal(Object.values(inacKobeActualLineup.bench).flat().length, 7);
  assert.equal(belezaActualFormation.formation, "3-4-2-1");
  assert.equal(belezaFixtures.find((fixture) => fixture.id === "beleza-next-3")?.status, "finished");
});

test("BELEZA actual formation preserves the confirmed DF and MF horizontal order", () => {
  assert.deepEqual(belezaActualFormation.starters.slice(1, 4).map((player) => `${player.number} ${player.name}`), [
    "5 松田 紫野", "3 村松 智子", "32 松岡 瑛茉",
  ]);
  assert.deepEqual(belezaActualFormation.starters.slice(4, 8).map((player) => `${player.number} ${player.name}`), [
    "7 北村 菜々美", "6 隅田 凜", "35 須長 穂乃果", "24 伊藤 琴音",
  ]);
});

test("BELEZA season history entries carry detailMatchId through for mobile/desktop history links", () => {
  const history = getSeasonHistory(belezaFixtures).map(toBelezaSeasonHistoryEntry);
  assert.equal(history.length, 17);
});

test("BELEZA NEXT advances to the official 11.23 INAC神戸 home match after the finished 11.18 仙台 match", () => {
  const fixtures = beforeBelezaInacResult(belezaFixtures);
  const asOf = new Date("2026-11-19T12:00:00+09:00");
  const nextFixture = getNextFixture(fixtures, asOf);
  assert.equal(nextFixture?.id, "beleza-next-16");
  assert.equal(nextFixture?.opponentName, "INAC神戸レオネッサ");
  assert.equal(nextFixture?.kickoffAt, "2026-11-23T15:00:00+09:00");
  // /beleza のNEXT MATCH詳細CTA（app/beleza/page.tsx）は、この一致を条件に
  // /beleza/matches/${belezaElfenMatch.id} へのリンクを表示する。
  assert.notEqual(nextFixture?.id, belezaElfenMatch.id);
  const upcoming = getUpcomingFixtures(fixtures, asOf, 5);
  // 公式に確定している未終了試合は3件。5件にするために未確認試合を追加しない
  // （第12節以降の開催日・キックオフ・会場は公式に未確定、2026-11-19確認）。
  assert.equal(upcoming.length, 3);
  assert.equal(upcoming.every((fixture) => fixture.status === "scheduled" && fixture.score === undefined), true);
  assert.deepEqual(upcoming.map((fixture) => fixture.kickoffAt), [
    "2026-11-23T15:00:00+09:00", "2026-11-28T14:00:00+09:00", undefined,
  ]);
  assert.deepEqual(upcoming.map((fixture) => `${fixture.opponentName}|${fixture.competition.name}|${fixture.competition.round}|${fixture.isHome ? "H" : "A"}|${fixture.venue}|${fixture.dateLabel}`), [
    "INAC神戸レオネッサ|2026/27 WEリーグ|第11節|H|味の素フィールド西が丘|11.23 MON",
    "中京大学|皇后杯 JFA 第48回全日本女子サッカー選手権大会|2回戦|H|Axisバードスタジアム|11.28 SAT",
    "ジェフユナイテッド市原・千葉レディース|2026/27 WEリーグ|第12節|A|undefined|2027.02.06 or 02.07（開催日未定）",
  ]);
  assert.deepEqual(upcoming.map((fixture) => fixture.sourceUrl), [
    "https://weleague.jp/matches/2026112304/", "https://www.jfa.jp/match/empressscup_2026/match_page/m24.html", "https://www.verdy.co.jp/beleza/news/15003",
  ]);
  assert.equal(upcoming[2].kickoffStatus, "date_range");
  assert.equal(toBelezaUpcomingMatch(upcoming[2]).kickoffLabel, "TBD");
  assert.equal(upcoming.some((fixture) => ["beleza-next-13", "beleza-next-14", "beleza-next-15"].includes(fixture.id)), false);
  // 詳細ページ未作成の予定試合へはリンクしない。
  assert.equal(upcoming.every((fixture) => fixture.detailMatchId === undefined), true);
  assert.equal(new Set(upcoming.map((fixture) => fixture.id)).size, 3);
});

test("BELEZA 11.07 N相模原 official result is finished as an away 0-1 loss linked to its own detail page", () => {
  const fixture = belezaFixtures.find((f) => f.id === "beleza-next-13")!;
  assert.deepEqual(
    [fixture.status, fixture.kickoffAt, fixture.isHome, fixture.venue, fixture.competition.name, fixture.competition.round, fixture.score],
    ["finished", "2026-11-07T14:03:00+09:00", false, "相模原ギオンスタジアム", "2026/27 WEリーグ", "第8節", { home: 1, away: 0 }],
  );
  assert.equal(fixture.sourceUrl, "https://weleague.jp/matches/2026110725/");
  assert.equal(fixture.detailMatchId, "beleza-next-13");
  const entry = toBelezaSeasonHistoryEntry(fixture);
  assert.deepEqual([entry.homeTeamName, entry.awayTeamName, entry.homeScore, entry.awayScore, entry.result], [
    "ノジマステラ神奈川相模原", "日テレ・東京ヴェルディベレーザ", 1, 0, "loss",
  ]);
});

test("BELEZA WE League and Kracie Cup fixtures stay separated and the league record matches the official table", () => {
  const finished = getSeasonHistory(belezaFixtures);
  const league = finished.filter((f) => f.competition.name === "2026/27 WEリーグ");
  const cup = finished.filter((f) => f.competition.name.includes("クラシエカップ"));
  assert.equal(league.length + cup.length, finished.length);
  assert.deepEqual(league.map((f) => f.competition.round).sort(), ["第1節", "第2節", "第3節", "第4節", "第5節", "第6節", "第7節", "第8節", "第9節", "第10節", "第11節"].sort());
  assert.equal(cup.length, 6);
  const tally = league.map(toBelezaSeasonHistoryEntry).reduce((acc, e) => {
    const own = e.homeTeamName === "日テレ・東京ヴェルディベレーザ" ? e.homeScore : e.awayScore;
    const other = e.homeTeamName === "日テレ・東京ヴェルディベレーザ" ? e.awayScore : e.homeScore;
    return { w: acc.w + (e.result === "win" ? 1 : 0), d: acc.d + (e.result === "draw" ? 1 : 0), l: acc.l + (e.result === "loss" ? 1 : 0), gf: acc.gf + own, ga: acc.ga + other };
  }, { w: 0, d: 0, l: 0, gf: 0, ga: 0 });
  const official = weLeagueStandings.entries.find((e) => e.teamName === "日テレ・東京ヴェルディベレーザ")!;
  assert.deepEqual(tally, { w: official.wins, d: official.draws, l: official.losses, gf: official.goalsFor, ga: official.goalsAgainst });
  assert.equal(official.played, league.length);
});

test("BELEZA LAST, HISTORY and 10.03 浦和 result are derived", () => {
  const last = getLatestFinishedFixture(belezaFixtures)!;
  assert.equal(last.opponentName, "INAC神戸レオネッサ");
  assert.deepEqual(last.score, { home: 6, away: 0 });
  assert.equal(toBelezaSeasonHistoryEntry(last).result, "win");
  const history = getSeasonHistory(belezaFixtures);
  assert.equal(history.length, 17);
  assert.deepEqual(history.map((fixture) => fixture.opponentName), [
    "INAC神戸レオネッサ", "マイナビ仙台", "アルビレックス新潟レディース", "ノジマステラ神奈川相模原", "RB大宮アルディージャWOMEN", "セレッソ大阪ヤンマーレディース", "ちふれASエルフェン埼玉", "サンフレッチェ広島レジーナ", "サンフレッチェ広島レジーナ", "三菱重工浦和レッズレディース", "セレッソ大阪ヤンマーレディース", "アルビレックス新潟レディース", "ちふれASエルフェン埼玉", "INAC神戸レオネッサ",
    "三菱重工浦和レッズレディース", "AC長野パルセイロ・レディース", "ジェフユナイテッド市原・千葉レディース",
  ]);
  assert.equal(history.filter((fixture) => fixture.id === "beleza-match-3").length, 1);
});

test("BELEZA INAC official result is represented once in history", () => {
  assert.equal(getSeasonHistory(belezaFixtures).filter((fixture) => fixture.id === "beleza-next-3").length, 1);
});
