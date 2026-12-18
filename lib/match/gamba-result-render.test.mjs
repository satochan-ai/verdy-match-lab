import assert from "node:assert/strict";
import test from "node:test";
import { renderContext } from "./render-context.mjs";

test("G大阪結果は要約と9フェーズを表示し、詳細を閉じた状態で保持する", async () => {
  const html = await renderContext("2026-12-13T12:00:00+09:00").render("app/matches/[id]/page.tsx", {params: Promise.resolve({id: "sched-gamba-j1"})});
  for (const text of ["29,114", "16:03", "木村", "G大阪戦のフォーメーション変化", "後半シュート7対0", "DAZN", "Football LAB", "5達成・1未達", "0.666", "1.27", "東京ヴェルディ公式", "/matches/sched-gamba-j1/preview"]) assert.ok(html.includes(text), text);
  assert.ok(!html.includes("AIスコア予想"));
  for (const id of ["gamba-analysis", "gamba-official-stats", "gamba-dazn", "gamba-rankings", "gamba-strategies", "gamba-record"]) {
    assert.match(html, new RegExp('<details id="' + id + '"(?![^>]*\\bopen\\b)[^>]*>'));
    assert.ok(html.includes('href="#' + id + '"'), id);
  }
  for (const id of ["gamba-score", "gamba-review", "gamba-formation"]) assert.ok(html.includes('href="#' + id + '"'));
  assert.ok(html.indexOf("23&#x27; デニス") < html.indexOf('id="gamba-record"'));
  for (const text of ["後半の攻撃とクロス", "球際と切り替え", "運動量と交代", "予想スタメンとの比較", "セーブ数など", "中積 爲", "寺沼 星文", "軍師の三策 答え合わせ"]) assert.ok(html.includes(text), text);
});
