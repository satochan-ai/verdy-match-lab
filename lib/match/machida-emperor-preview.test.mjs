import assert from "node:assert/strict";
import test from "node:test";
import { renderContext } from "./render-context.mjs";
import { machidaMinutes, verdyMinutes } from "./machida-emperor-minutes.ts";

test("出場時間は訂正済みで各試合の合計と先発数が一致", () => {
 for (const p of [...machidaMinutes, ...verdyMinutes]) {
  assert.equal(p.minutes, p.games.reduce((sum, game) => sum + Number(game.match(/\d+/)?.[0] ?? 0), 0), p.name);
  assert.equal(p.starts, p.games.filter(game => game.startsWith("先発")).length, p.name);
 }
 assert.equal(verdyMinutes.find(p => p.name === "内田陽介").starts, 2);
 assert.equal(verdyMinutes.find(p => p.name === "染野唯月").games[0], "先発69");
 assert.equal(machidaMinutes.find(p => p.name === "テテ・イェンギ").minutes, 225);
});
test("天皇杯記事は対象のTOPと保存版だけに表示", async () => {
 const ctx = renderContext("2026-12-07T12:00:00+09:00");
 const html = await ctx.render("app/top/page.tsx");
 const marker = 'aria-label="天皇杯町田戦 MATCH PREVIEW"';
 assert.ok(html.includes(marker));
 for (const text of ["過密日程とターンオーバー", "選手別累積出場時間", "KEYS TO VICTORY", "延長戦", "0.886", "2.341"]) assert.ok(html.includes(text), text);
 assert.ok(!html.includes("AIスコア予想"));
 const archived = await ctx.render("app/matches/[id]/preview/page.tsx", {params: Promise.resolve({id:"sched-machida-emperor"})});
 assert.ok(archived.includes(marker));
 const league = await renderContext("2026-11-27T12:00:00+09:00").render("app/top/page.tsx");
 assert.ok(!league.includes(marker));
 for (const route of ["app/beleza/page.tsx", "app/u21/page.tsx"]) assert.ok(!(await ctx.render(route)).includes(marker));
});
