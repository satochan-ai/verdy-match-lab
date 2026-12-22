import assert from "node:assert/strict";
import test from "node:test";
import { renderContext } from "./render-context.mjs";

test("鹿島戦結果は折りたたみを閉じた状態で保持し、両チーム11人を表示する", async () => {
  const html = await renderContext("2026-12-22T12:00:00+09:00").render("app/matches/[id]/page.tsx", { params: Promise.resolve({ id: "sched-kashima-away" }) });
  for (const id of ["kashima-analysis", "kashima-stats", "kashima-strategies", "kashima-record"]) {
    assert.match(html, new RegExp('<details id="' + id + '"(?![^>]*\\sopen\\b)[^>]*>'));
    assert.ok(html.includes('href="#' + id + '"'), id);
  }
  assert.equal(html.match(/data-on="true"/g)?.length, 22);
});
