import assert from "node:assert/strict";
import test from "node:test";
import { renderContext } from "./render-context.mjs";

test("G大阪戦は次戦と個別プレビューに表示し、全22人と平均値を含む", async () => {
 const ctx = renderContext("2026-12-10T12:00:00+09:00");
 const html = await ctx.render("app/top/page.tsx");
 const preview = await ctx.render("app/matches/[id]/preview/page.tsx", {params: Promise.resolve({id:"sched-gamba-j1"})});
 for (const text of ["G大阪戦プレビュー", "0.5332", "1.4494", "1.0940", "114.7956", "マテウス", "溝口修平", "佐古真礼", "林尚輝", "鈴木海音", "新井悠太", "平川怜", "森田晃樹", "藤本寛也", "一美和成", "熊取谷一星", "一森純", "藤原奏哉", "中谷進之介", "佐々木翔悟", "中野伸哉", "フアンペ", "安部柊斗", "美藤倫", "山下諒也", "デニス・ヒュメット", "食野亮太郎", "チョ・ユミン", "福田湧矢", "ジェバリ"]) {
  assert.ok(html.includes(text), text); assert.ok(preview.includes(text), text);
 }
 assert.ok(!preview.includes("AIスコア予想"));
 assert.ok(!(await renderContext("2026-12-07T12:00:00+09:00").render("app/top/page.tsx")).includes('aria-label="G大阪戦プレビュー"'));
});
