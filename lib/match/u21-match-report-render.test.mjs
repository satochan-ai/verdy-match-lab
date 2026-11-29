import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { renderContext } from "./render-context.mjs";

const route = "app/u21/matches/[id]/page.tsx";
const ordered = (html, texts) => {
  let from = 0;
  for (const text of texts) {
    const at = html.indexOf(text, from);
    assert.ok(at >= 0, `in order: ${text}`);
    from = at + text.length;
  }
};
const count = (html, text) => html.split(text).length - 1;

test("U21MatchReport renders Kobe and G Osaka reports from data only", async () => {
  const ctx = renderContext("2026-11-29T15:30:00+09:00");

  const kobe = await ctx.render(route, { params: Promise.resolve({ id: "u21-next-7" }) });
  ordered(kobe, [
    "得点経過", "2&#x27;", "山田 剛綺", "1–0", "51&#x27;", "濵﨑 健斗", "アシスト：浦 十藏", "1–1",
    "64&#x27;", "アシスト：伊藤 湊太", "1–2", "86&#x27;", "アシスト：大西 湊太", "1–3",
    "スタッツ（観戦メモ）", "東京V</th><th scope=\"col\">項目</th><th scope=\"col\">神戸",
    "前半（シュート・オフサイド・CK）は東京V 2・2・0、神戸 3・0・1。",
    "試合レビュー", "開始2分に先制も、後半に神戸が3得点。1-3で逆転負け", "編集部の見方",
    "公式資料と記録の補足", "Jリーグ公式試合ページ",
  ]);
  assert.equal(count(kobe, "アシスト："), 3);
  assert.ok(!kobe.includes("公式スタッツ"));
  // 神戸戦のフォーメーション見出し・神戸側だけの注記（U21OfficialLineups側）は従来どおり。
  assert.ok(kobe.includes("フォーメーション 4-4-2（観戦メモ）"));
  assert.ok(kobe.includes("神戸のフォーメーションは公式に確認できないため掲載していません"));

  const gamba = await ctx.render(route, { params: Promise.resolve({ id: "u21-next-6" }) });
  ordered(gamba, [
    "得点経過", "加賀野 統", "1–0", "川村 楽人", "1–1", "川村 楽人", "1–2", "中積 爲", "2–2", "90+5&#x27;", "仲山 獅恩", "2–3",
    "公式スタッツ", "G大阪</th><th scope=\"col\">項目</th><th scope=\"col\">東京V",
    "試合レビュー", "川村楽人が前半2得点。仲山獅恩の90+5分弾でガンバ大阪に競り勝つ", "編集部の見方",
    "公式資料と記録の補足", "東京Vの交代・警告・退場は各0件。", "城阪光喜から林大地への交代",
    "Jリーグ公式試合ページ", "Data Site 公式記録", "ガンバ大阪公式速報",
  ]);
  // データにアシスト・前半スタッツ注記が無い試合では表示しない。
  assert.ok(!gamba.includes("アシスト："));
  assert.ok(!gamba.includes("前半（シュート"));
  assert.ok(!gamba.includes("スタッツ（観戦メモ）"));

  // 名古屋戦は旧形式の専用部品のまま（対象外）。
  const nagoya = await ctx.render(route, { params: Promise.resolve({ id: "u21-next-5" }) });
  assert.ok(nagoya.includes("観戦者の所感（追記欄）"));
  assert.ok(!nagoya.includes("公式資料と記録の補足"));
});

test("U-21 report component has no per-match branches and the dedicated components are gone", () => {
  const root = new URL("../../", import.meta.url);
  assert.ok(!existsSync(new URL("components/match/U21KobeReport.tsx", root)));
  assert.ok(!existsSync(new URL("components/match/U21GambaReport.tsx", root)));
  const source = readFileSync(new URL("components/match/U21MatchReport.tsx", root), "utf8");
  assert.doesNotMatch(source, /u21-next|Kobe|Gamba|神戸|G大阪|ガンバ|東京V/);
});
