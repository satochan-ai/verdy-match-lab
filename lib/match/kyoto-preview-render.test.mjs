import assert from "node:assert/strict";
import test from "node:test";
import { renderContext } from "./render-context.mjs";
import { verdyLineup, kyotoLineup, kyotoStrategies, shouldShowKyotoPreview } from "./kyoto-preview.ts";

const marker = 'aria-label="京都戦 MATCH PREVIEW"';
test("指定された左右順と11人、停止選手の除外", () => {
 assert.deepEqual(verdyLineup.map(row => row.map(p => p.number)), [[25,33],[14,16,10,7],[18,29,4,22],[1]]);
 assert.deepEqual(kyotoLineup.map(row => row.map(p => p.number)), [[9],[23,77],[62,6,10,44],[15,50,5],[1]]);
 for (const lineup of [verdyLineup,kyotoLineup]) { assert.equal(lineup.flat().length,11); assert.equal(new Set(lineup.flat().map(p => p.number)).size,11); }
 assert.ok(!verdyLineup.flat().some(p => p.number === 40));
 assert.deepEqual(kyotoStrategies.map(s => s.result), ["pending","pending","pending"]);
});
test("対象試合と状態のみ表示", () => {
 for (const status of ["scheduled","live","half_time"]) assert.equal(shouldShowKyotoPreview({id:"sched-kyoto",status}),true);
 for (const fixture of [undefined,{id:"sched-kyoto",status:"finished"},{id:"sched-machida-j1",status:"scheduled"},{id:"sched-machida-emperor",status:"live"}]) assert.equal(shouldShowKyotoPreview(fixture),false);
});
test("TOPに京都の本文と予想を表示し、町田戦には混入しない", async () => {
 const kyoto = await renderContext("2026-12-02T12:00:00+09:00").render("app/top/page.tsx");
 assert.ok(kyoto.includes(marker));
 for (const text of ["AIスコア予想", "SCORE PREDICTION", "Muse：東京V 1–1 京都", "ChatGPT：東京V 0–2 京都", "確率モデルは使用していません"]) assert.ok(!kyoto.includes(text), text);
 for (const text of ["京都戦 情報源・未確認事項", "選手の出場可否、当日の配置、移動による個々の影響は未確認", "https://www.jleague.jp/match/j1/2026/120504/", "https://www.jleague.jp/match/j1/2026/112807/lineup/", "https://www.football-lab.jp/tk-v/preview", "https://www.football-lab.jp/kyot/preview", "京都戦 軍師の三策", "走行距離・スプリント比較"]) assert.ok(kyoto.includes(text), text);
 for (const text of ["熊取谷一星","一美和成","3.042","6.497","0.7未満"]) assert.ok(kyoto.includes(text),text);
 const machida = await renderContext("2026-11-27T12:00:00+09:00").render("app/top/page.tsx");
 assert.ok(!machida.includes(marker));
});


test("走行データは京都プレビューにのみ表示され、比較条件と分析を明示", async () => {
 const html = await renderContext("2026-12-02T12:00:00+09:00").render("app/top/page.tsx");
 for (const text of ["走行距離・スプリント比較","RUNNING DATA / LAST 5","116.88","115.94","113.75","125.8","時速25km以上","17分以降10人","53分に退場","ブリーラム戦は集計対象外","① 走る量","② 東京V","③ 京都","④ 走行量","football-lab.jp"]) assert.ok(html.includes(text),text);
 assert.ok(html.indexOf("両チームの比較") < html.indexOf("走行距離・スプリント比較"));
 assert.ok(html.indexOf("走行距離・スプリント比較") < html.indexOf("京都戦 軍師の三策"));
 const machida = await renderContext("2026-11-27T12:00:00+09:00").render("app/top/page.tsx");
 assert.ok(!machida.includes("走行距離・スプリント比較"));
});


test("勝利に向けた提案を京都戦だけに表示し、事実と模式図を区別する", async () => {
 const html = await renderContext("2026-12-04T12:00:00+09:00").render("app/top/page.tsx");
 for (const text of ["ヴェルディが勝つために","KEYS TO VICTORY","先制点を取る","失点を１以下に抑える","決定機を増やす","75分以降の失点を防ぐ","過去３勝すべての共通点ではなく","勝利の絶対条件ではない","6.497","実際の配置や観測結果ではなく","緑の実線","茶色の破線","熊取谷が３バックとWBの間へ","一美の落としと３人目","低い折り返しと回収","京都が４バックへ変更","観戦ポイント","攻撃時・守備時の内訳が未取得","京都より先に替えること自体を目的にしない"]) assert.ok(html.includes(text),text);
 assert.ok(html.indexOf("京都戦 軍師の三策") < html.indexOf("ヴェルディが勝つために"));
 assert.ok(html.indexOf("ヴェルディが勝つために") < html.indexOf("両チーム予想スタメン"));
 for (const text of ["AIスコア予想","Muse：東京V 1–1 京都","ChatGPT：東京V 0–2 京都"]) assert.ok(!html.includes(text));
 assert.equal((html.match(/の戦術提案の模式図/g) || []).length,3);
 const machida = await renderContext("2026-11-27T12:00:00+09:00").render("app/top/page.tsx");
 assert.ok(!machida.includes("ヴェルディが勝つために"));
 for (const route of ["app/beleza/page.tsx","app/u21/page.tsx"]) assert.ok(!(await renderContext("2026-12-04T12:00:00+09:00").render(route)).includes("ヴェルディが勝つために"));
});
