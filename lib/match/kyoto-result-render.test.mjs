import assert from "node:assert/strict";
import test from "node:test";
import { renderContext } from "./render-context.mjs";

test("京都の結果と保存版を相互に接続し、試合前の戦術図と本文を保持", async () => {
  const ctx = renderContext("2026-12-06T18:00:00+09:00");
  const props = { params: Promise.resolve({ id: "sched-kyoto" }) };
  const result = await ctx.render("app/matches/[id]/page.tsx", props);
  const archive = await ctx.render("app/matches/[id]/preview/page.tsx", props);
  for (const text of ["京都戦レビュー", "決定機の増加：一部達成", "0.886", "0.813", "117.226km", "112.059km", "軍師の三策 答え合わせ", "試合前プレビュー保存版を見る", "京都戦のフォーメーション変化"]) assert.ok(result.includes(text), text);
  for (const text of ["京都戦 MATCH PREVIEW", "ヴェルディが勝つために", "走行距離・スプリント比較", "情報源・未確認事項", "京都戦の結果に戻る"]) assert.ok(archive.includes(text), text);
  assert.equal((archive.match(/の戦術提案の模式図/g) || []).length, 3);
  assert.ok(!archive.includes("AIスコア予想"));
  for (const text of ["0.346", "0.371", "0.409", "0.654", "112.2回", "123.8回", "125.8回", "115.94km", "疲労の有無もこの数値だけでは判断できない", "football-lab.jp/tk-v/report?date=05", "Jリーグ公式アプリ", "117.2km", "112.1km"]) assert.ok(result.includes(text), text);
  assert.ok(!result.includes("判定保留"));
  for (const text of ["116.88", "115.94", "当日の配置、移動による個々の影響は未確認"]) assert.ok(archive.includes(text), text);
  for (const text of ["DAZN放送データ（参考）", "66回", "35.9m", "33.3m", "選手別走行距離・両チーム上位", "選手別スプリント・両チーム上位", "チャンスクリエイト", "鈴木 義宜", "福田 湧矢"]) assert.ok(result.includes(text), text);
});
