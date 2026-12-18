import assert from "node:assert/strict";
import test from "node:test";
import { renderContext } from "./render-context.mjs";

test("鹿島戦の指定IDでプレビューとデータを表示し他試合には出さない", async () => {
 const ctx = renderContext("2026-12-18T12:00:00+09:00");
 const top = await ctx.render("app/top/page.tsx");
 const html = await ctx.render("app/matches/[id]/preview/page.tsx", {params: Promise.resolve({id:"sched-kashima-away"})});
 for (const text of ["鹿島戦プレビュー","0.7140","7.10","G大阪戦前の直近5試合平均6.00%","鈴木優磨","チョ・ユミン","試合別の元データを見る","1.25／0.666"]) { assert.ok(html.includes(text),text); assert.ok(top.includes(text),text); }
 assert.ok(!html.includes("AIスコア予想"));
 assert.ok(!(await renderContext("2026-12-07T12:00:00+09:00").render("app/top/page.tsx")).includes('aria-label="鹿島戦プレビュー"'));
});
