import assert from "node:assert/strict";
import test from "node:test";
import { renderContext } from "./render-context.mjs";

const route = "app/u21/matches/[id]/page.tsx";
const team = { id: "verdy-u21", name: "東京ヴェルディU-21", isVerdy: true };
const ordered = (html, texts) => {
  let from = 0;
  for (const text of texts) {
    const at = html.indexOf(text, from);
    assert.ok(at >= 0, `in order: ${text}`);
    from = at + text.length;
  }
};

// FormationPitch は前線→GKの順に描く。各行は左から右。
const expected = {
  "開始": [["山田 剛綺", "神田 奏真"], ["川村 楽人", "山本 丈偉", "食野 壮磨", "仲山 獅恩"], ["今井 健人", "井上 竜太", "松田 陸", "キム ヒョンウ"], ["中村 圭佑"]],
  "46分": [["大藤 颯太", "神田 奏真"], ["川村 楽人", "山本 丈偉", "食野 壮磨", "仲山 獅恩"], ["今井 健人", "井上 竜太", "松田 陸", "キム ヒョンウ"], ["中村 圭佑"]],
  "69分": [["大藤 颯太", "神田 奏真"], ["川村 楽人", "山本 丈偉", "川本 悠祐", "仲山 獅恩"], ["今井 健人", "カマラ シェック セザール", "渡邉 春来", "木下 晴天"], ["中村 圭佑"]],
  "80分": [["大藤 颯太", "神田 奏真"], ["川村 楽人", "山本 丈偉", "川本 悠祐", "下吉 洸平"], ["今井 健人", "カマラ シェック セザール", "渡邉 春来", "木下 晴天"], ["中村 圭佑"]],
};

test("Kobe page shows Tokyo V formation phases (開始/46分/69分/80分) from viewing notes", async () => {
  const ctx = renderContext("2026-11-29T15:30:00+09:00");
  const html = await ctx.render(route, { params: Promise.resolve({ id: "u21-next-7" }) });
  ordered(html, ["公式スタメン", "フォーメーションの変化（観戦メモ）", "観戦メモに基づいて示しています。公式発表のフォーメーションではありません。",
    "木下晴天（登録MF）はDF右で起用", "U-21ヴィッセル神戸の配置は未確認のため掲載していません。",
    ">開始<", ">46分<", ">69分<", ">80分<", "得点経過"]);
  // 初期表示は開始時の配置。
  ordered(html, expected["開始"].flat().map((name) => `>${name}<`));
  // 既存のスタメン見出し・注記は変わらない。
  assert.ok(html.includes("フォーメーション 4-4-2（観戦メモ）"));
  assert.ok(html.includes("U-21ヴィッセル神戸のフォーメーションは公式に確認できないため掲載していません。"));

});

test("each Kobe phase renders the expected lines on the pitch (69分: DF line and 川本's position)", () => {
  const ctx = renderContext("2026-11-29T15:30:00+09:00");
  const { buildU21FormationPhases } = ctx.module("lib/data/u21-formation-phases.ts");
  const { u21KobeHomeOfficialLineup } = ctx.module("lib/mock/u21-kobe-result.ts");
  const phases = buildU21FormationPhases(u21KobeHomeOfficialLineup);
  assert.deepEqual(phases.map((phase) => phase.label), Object.keys(expected));
  for (const { label, lineup } of phases) {
    assert.equal(lineup.formation, "4-4-2", label);
    const html = ctx.renderComponent("components/match/PredictedFormation.tsx", "FormationPitch", { team, lineup, idPrefix: "test" });
    // 前線→GKの行順と、行内の左→右の並びを確認する。
    ordered(html, expected[label].flat().map((name) => `>${name}<`));
    assert.equal((html.match(/max-w-\[5\.5rem\]/g) ?? []).length, 11, `${label}: 11 players`);
  }
  // 69分のDFラインは左から今井・カマラ・渡邉・木下、川本は食野の位置（MF左から3番目）。
  const at69 = phases.find((phase) => phase.label === "69分").lineup.starters.map((player) => player.name);
  assert.deepEqual(at69.slice(1, 5), ["今井 健人", "カマラ シェック セザール", "渡邉 春来", "木下 晴天"]);
  assert.equal(at69[7], "川本 悠祐");
  const atStart = phases[0].lineup.starters.map((player) => player.name);
  assert.equal(atStart[7], "食野 壮磨");
});

test("U-21 matches without formation phase data keep their pages unchanged", async () => {
  const ctx = renderContext("2026-11-29T15:30:00+09:00");
  for (const id of ["u21-next-6", "u21-next-5"]) {
    const html = await ctx.render(route, { params: Promise.resolve({ id }) });
    assert.ok(!html.includes("フォーメーションの変化"), id);
    assert.ok(!html.includes("時間別フォーメーション"), id);
  }
  const { buildU21FormationPhases } = ctx.module("lib/data/u21-formation-phases.ts");
  assert.deepEqual(buildU21FormationPhases({ starters: { GK: [], DF: [], MF: [], FW: [] }, bench: { GK: [], DF: [], MF: [], FW: [] } }), []);
  assert.throws(() => buildU21FormationPhases({
    starters: { GK: ["1 A"], DF: [], MF: [], FW: [] }, bench: { GK: [], DF: [], MF: [], FW: [] },
    formationPhases: { source: "観戦メモ", phases: [{ label: "開始", formation: "4-4-2", rows: [[2]] }] },
  }), /#2 is not in the lineup/);
});
