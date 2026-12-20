import assert from "node:assert/strict";
import test from "node:test";
import { renderContext } from "./render-context.mjs";

test("鹿島戦は結果・勝利条件・配置と閉じた詳細、保存版を表示", async () => {
  const ctx=renderContext("2026-12-20T12:00:00+09:00");
  const html=await ctx.render("app/matches/[id]/page.tsx", {params:Promise.resolve({id:"sched-kashima-away"})});
  for(const text of ["3達成・2未達・1確認中","Phase 2待ち","フォーメーションの変化","15:03","56,436","/matches/sched-kashima-away/preview"]) assert.ok(html.includes(text),text);
  for(const id of ["kashima-analysis","kashima-stats","kashima-strategies","kashima-record"]) {assert.match(html,new RegExp('<details id="'+id+'"(?![^>]*\\bopen\\b)')); assert.ok(html.includes('href="#'+id+'"'));}
  assert.ok(!html.includes("AIスコア予想"));
  const preview=await ctx.render("app/matches/[id]/preview/page.tsx",{params:Promise.resolve({id:"sched-kashima-away"})});
  assert.ok(preview.includes("鹿島戦プレビュー"));
});
test("皇后杯大宮戦はPK経過と先発控えを示し、未確認の配置は表示しない", async () => {
  const ctx=renderContext("2026-12-20T12:00:00+09:00");
  const html=await ctx.render("app/beleza/matches/[id]/page.tsx",{params:Promise.resolve({id:"beleza-empress-2026-qf"})});
  for(const text of ["PK戦 3-2","15:05","396人","氏原","乗松","布陣と左右順は未確認","ダネル・タン","兼松"]) assert.ok(html.includes(text),text);
  assert.ok(!html.includes("予定KICK OFF"));
  assert.doesNotMatch(html,/FORMATION|スコア予想/);
  for (const position of ["GK", "DF", "MF", "FW"]) assert.ok(html.includes(`<strong>${position}</strong>`), position);
  const list=await ctx.render("app/beleza/page.tsx");
  for(const text of ["02.06 SAT","ジェフ千葉レディース","PK 3-2","DAZN"]) assert.ok(list.includes(text),text);
  assert.match(list.split("LAST MATCH")[1].split("SEASON HISTORY")[0], /PK 3-2[^]*LOSS/);
});
