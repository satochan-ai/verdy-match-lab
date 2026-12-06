import assert from "node:assert/strict";
import test from "node:test";
import { renderContext } from "./render-context.mjs";
test("皇后杯C大阪戦と次戦を表示し未確認の布陣を表示しない", async () => {
  const ctx = renderContext("2026-12-07T12:00:00+09:00");
  const detail = await ctx.render("app/beleza/matches/[id]/page.tsx", { params: Promise.resolve({ id: "beleza-empress-2026-3" }) });
  for (const text of ["皇后杯", "延長戦", "荻久保 優里", "塩越 柚歩", "氏原 里穂菜", "前半 1-0", "後半 0-1", "延長後半 0-1", "猶本 光", "小林 里歌子", "眞城 美春", "試合スタッツ", "301人", "JFA公式記録PDF"]) assert.ok(detail.includes(text), text);
  assert.doesNotMatch(detail, /FORMATION|スコア予想|>HOME<|>AWAY</);
  const page = await ctx.render("app/beleza/page.tsx");
  for (const text of ["皇后杯 3回戦", "準々決勝", "RB大宮", "14:30", "三木総合防災公園陸上競技場", "beleza-empress-2026-3"]) assert.ok(page.includes(text), text);
});
