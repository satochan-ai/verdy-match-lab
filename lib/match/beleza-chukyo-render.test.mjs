import assert from "node:assert/strict";
import test from "node:test";
import { renderContext } from "./render-context.mjs";

test("中京大学戦の詳細と次戦が公式記録に沿って表示される", async () => {
  const ctx = renderContext("2026-11-29T12:00:00+09:00", undefined, false, { beleza: fixtures => fixtures.filter(f => f.id !== "beleza-empress-2026-qf").map(f => f.id === "beleza-empress-2026-3" ? { ...f, isHome: true, status: "scheduled", score: undefined, detailMatchId: undefined } : f) });
  const detail = await ctx.render("app/beleza/matches/[id]/page.tsx", { params: Promise.resolve({ id: "beleza-empress-2026-2" }) });
  for (const item of ["中京大学", "14:10", "前半 3-0", "後半 5-0", "北村 菜々美", "90+2", "氏原 里穂菜", "13 氏原", "大家 利之", "纐纈 なぎは", "直接FK", "間接FK", "オフサイド", "3回戦へ"]) assert.ok(detail.includes(item), item);
  assert.doesNotMatch(detail, /FORMATION|>HOME<|>AWAY</);
  const overview = await ctx.render("app/beleza/page.tsx");
  assert.match(overview, /beleza-empress-2026-2/);
  assert.match(overview, /セレッソ大阪ヤンマーレディース/);
  assert.match(overview, /テクノポート福井スタジアム/);
});
