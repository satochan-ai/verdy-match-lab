import assert from "node:assert/strict";
import test from "node:test";
import { renderContext } from "./render-context.mjs";

test("Kobe detail renders the 1-3 result, lineups, timeline and review; /u21 has no LIVE", async () => {
  const ctx = renderContext("2026-11-29T15:30:00+09:00");
  const html = await ctx.render("app/u21/matches/[id]/page.tsx", { params: Promise.resolve({ id: "u21-next-7" }) });
  for (const text of [
    "1 - 3", "LOSS", "公式スタメン", "得点経過", "山田 剛綺", "アシスト：浦 十藏", "試合レビュー", "編集部の見方",
    "13:03", "562", "13.5℃", "23%", "美川 笙乃", "試合終了",
  ]) assert.ok(html.includes(text), text);
  assert.doesNotMatch(html, /LIVE Score|予想フォーメーション候補/);

  const page = await ctx.render("app/u21/page.tsx");
  assert.ok(page.includes('href="/u21/matches/u21-next-7"'));
  assert.doesNotMatch(page, /LIVE/);
  assert.match(page, /12\.06 SUN/);
});
