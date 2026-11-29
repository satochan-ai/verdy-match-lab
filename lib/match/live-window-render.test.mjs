import assert from "node:assert/strict";
import test from "node:test";
import { renderContext } from "./render-context.mjs";

// 町田戦（sched-machida-j1, 2026-11-29 16:00 KO, 公式結果未登録）を用いて、
// LIVE上限（キックオフから150分）の前後でHOME / TOPのカード選定が切り替わることを確認する。
function homeTopCard(html) {
  const match = html.match(/<a[^>]*aria-label="TOP TEAMのページを見る"[\s\S]*?<\/a>/);
  assert.ok(match, "TOP TEAM home card");
  return match[0];
}
function homeNextSection(html) {
  const match = html.match(/<section[^>]*aria-labelledby="home-next-match"[\s\S]*?<\/section>/);
  assert.ok(match, "home NEXT/LIVE section");
  return match[0];
}

test("TOP 町田戦: キックオフ150分以内はHOME / TOPともLIVE", async () => {
  for (const time of ["2026-11-29T16:00:00+09:00", "2026-11-29T18:30:00+09:00"]) {
    const ctx = renderContext(time);
    const home = await ctx.render("app/page.tsx");
    assert.match(homeNextSection(home), /LIVE MATCH/);
    assert.ok(homeNextSection(home).includes("FC町田ゼルビア"));
    assert.match(homeTopCard(home), />LIVE</);
    assert.match(await ctx.render("app/top/page.tsx"), /LIVE MATCH/);
  }
});

test("TOP 町田戦: 150分を超えて結果未登録なら LIVE を外し、京都戦を次戦カードに出す", async () => {
  for (const time of ["2026-11-29T18:30:01+09:00", "2026-11-29T20:30:00+09:00", "2026-12-01T12:00:00+09:00"]) {
    const ctx = renderContext(time);
    const home = await ctx.render("app/page.tsx");
    const section = homeNextSection(home);
    assert.doesNotMatch(section, /LIVE MATCH/, time);
    assert.match(section, /NEXT MATCH/);
    assert.ok(section.includes("京都サンガF.C."));
    assert.ok(!section.includes("FC町田ゼルビア"));
    const card = homeTopCard(home);
    assert.doesNotMatch(card, />LIVE</);
    assert.match(card, />NEXT MATCH</);
    assert.ok(card.includes("京都サンガF.C."));
    const top = await ctx.render("app/top/page.tsx");
    assert.doesNotMatch(top, /LIVE MATCH/);
    // 町田戦は結果未登録のため、スコアを作らずLASTにもならない（直近の結果は水戸戦のまま）。
    assert.doesNotMatch(top, /町田ゼルビア\s*[0-9]+\s*[-–]\s*[0-9]+/);
  }
});
