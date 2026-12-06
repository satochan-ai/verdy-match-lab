import assert from "node:assert/strict";
import test from "node:test";
import { renderContext } from "./render-context.mjs";

test("京都の結果と保存版を相互に接続し、試合前の戦術図と本文を保持", async () => {
  const ctx = renderContext("2026-12-06T18:00:00+09:00");
  const props = { params: Promise.resolve({ id: "sched-kyoto" }) };
  const result = await ctx.render("app/matches/[id]/page.tsx", props);
  const archive = await ctx.render("app/matches/[id]/preview/page.tsx", props);
  for (const text of ["京都戦レビュー", "判定保留", "確認中", "軍師の三策 答え合わせ", "試合前プレビュー保存版を見る", "京都戦のフォーメーション変化"]) assert.ok(result.includes(text), text);
  for (const text of ["京都戦 MATCH PREVIEW", "ヴェルディが勝つために", "走行距離・スプリント比較", "情報源・未確認事項", "京都戦の結果に戻る"]) assert.ok(archive.includes(text), text);
  assert.equal((archive.match(/の戦術提案の模式図/g) || []).length, 3);
  assert.ok(!archive.includes("AIスコア予想"));
  for (const text of ["DAZN放送データ（参考）", "66回", "35.9m", "33.3m", "選手別走行距離・両チーム上位", "選手別スプリント・両チーム上位", "チャンスクリエイト", "鈴木 義宜", "福田 湧矢"]) assert.ok(result.includes(text), text);
});
