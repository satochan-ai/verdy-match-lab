import assert from "node:assert/strict";
import test from "node:test";
import { renderContext } from "./render-context.mjs";

test("result, review, preview archive and next fixture render without AI score predictions", async () => {
 const ctx = renderContext("2026-12-10T00:00:00+09:00");
 const result = await ctx.render("app/matches/[id]/page.tsx", { params: Promise.resolve({id:"sched-machida-emperor"}) });
 for (const text of ["天皇杯町田戦レビュー", "KEYS TO VICTORY", "3,003", "JFA Official Match Record", "HT直後", "69分", "80分", "87分", "/matches/sched-machida-emperor/preview", "確認中"]) assert.ok(result.includes(text),text);
 assert.ok(!result.includes("AIスコア予想"));
 const preview = await ctx.render("app/matches/[id]/preview/page.tsx", { params: Promise.resolve({id:"sched-machida-emperor"}) });
 assert.ok(preview.includes('href="/matches/sched-machida-emperor"'));
 assert.ok(preview.includes('aria-label="天皇杯町田戦 MATCH PREVIEW"'));
 assert.ok(!preview.includes("AIスコア予想"));
 const top = await ctx.render("app/top/page.tsx");
 assert.ok(top.includes("ガンバ大阪"));
 assert.ok(!top.includes('aria-label="天皇杯町田戦 MATCH PREVIEW"'));
});
