import assert from "node:assert/strict";
import test from "node:test";
import { renderContext } from "./render-context.mjs";

test("G大阪結果は出典別データ・保存版リンク・レビューを表示", async () => {
  const html = await renderContext("2026-12-13T12:00:00+09:00").render("app/matches/[id]/page.tsx", {params: Promise.resolve({id: "sched-gamba-j1"})});
  for (const text of ["29,114", "16:03", "木村", "G大阪戦のフォーメーション変化", "後半シュート7対0", "DAZN", "Football LAB", "確認中", "1.27", "東京ヴェルディ公式", "/matches/sched-gamba-j1/preview"]) assert.ok(html.includes(text), text);
  assert.ok(!html.includes("AIスコア予想"));
});
