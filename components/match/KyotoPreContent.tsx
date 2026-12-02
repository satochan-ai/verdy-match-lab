import { KyotoRunningData } from "@/components/match/KyotoRunningData";
import { PredictionPitch } from "@/components/match/PredictionPitch";
import { StrategyList } from "@/components/match/StrategyList";
import { Sources } from "@/components/match/YokohamaFmPreContent";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { kyotoLineup, kyotoStrategies, verdyLineup } from "@/lib/match/kyoto-preview";

export function KyotoPreContent() {
 const numbers = (rows: {number:number;name:string}[][]) => Object.fromEntries(rows.flat().map(p => [p.name,p.number]));
 return <div className="space-y-8" aria-label="京都戦 MATCH PREVIEW">
  <section className="space-y-3 border-y border-border bg-surface px-4 py-5 lg:px-6">
   <SectionHeader title="京都戦 MATCH PREVIEW" eyebrow="MATCH PREVIEW / 2026.12.05" />
   <h3 className="text-xl font-extrabold">好調・京都を迎える味スタ。東京Vは決定機不足を乗り越えられるか</h3>
   <p className="font-bold">熊取谷・一美の2トップと両サイドの連携で、京都の3バック攻略へ。</p>
   <p>J1第18節｜12月5日（土）14:00｜味の素スタジアム</p>
   <p>東京Vは直近4試合すべてFootball LABのxGが0.7未満。水戸戦は17分以降10人で戦った。6試合負けなしの京都を迎え、決定機をどう増やすかが焦点となる。</p>
   <p>京都は3-4-2-1を軸に、得点源のエリアスや新井晴樹を生かす。G大阪戦では試合中に4-2-3-1へ変更した。配置や攻守の動きは当日を見て確認したい。</p>
   <p>注目選手：京都のエリアスは直近5試合5得点、新井晴樹は2得点3アシスト。東京Vは熊取谷の背後への動きと一美の中央での起点に注目する。</p>
  </section>
  <section className="space-y-3"><SectionHeader title="両チームの比較" eyebrow="LAST 5 / FOOTBALL LAB" />
   <p>東京V：2勝1分2敗、4得点6失点、xG 3.042（平均0.608）、被xG 8.476（平均1.695）。</p>
   <p>京都：4勝1分、12得点4失点、xG 6.497（平均1.299）、被xG 5.031（平均1.006）。</p>
   <p>京都の得点はxGを大きく上回るが、今節の決定力低下を意味するものではない。G大阪戦は相手が53分に退場した。</p>
   <p>第17節終了時点の基本データ：東京Vは17試合で勝点15、13得点27失点。京都は16試合で勝点22、25得点25失点。</p>
   <p>京都のシーズン25失点のうちクロス6、こぼれ球6、セットプレー5で計17失点（68%）。残りはドリブル3、その他2、PK・直接FK・スルーパス各1。</p>
   <p className="text-sm text-text-secondary">xGはFootball LABの試合別値の合計。既存の公式・DAZN等の試合データとは集計基準が異なる。</p>
  </section>
  <KyotoRunningData />
  <section><StrategyList strategies={kyotoStrategies} title="京都戦 軍師の三策" /><p className="text-sm">当サイトの独自分析・提案です。</p></section>
  <section className="space-y-3"><SectionHeader title="両チーム予想スタメン" eyebrow="PREDICTED LINEUP" />
   <p>独自予想であり公式スタメンではありません。攻撃方向は上、各行は左から右です。</p>
   <div className="grid gap-6 lg:grid-cols-2">
    <article aria-label="東京ヴェルディ 本命 4-4-2"><h3 className="font-bold">東京ヴェルディ 本命｜4-4-2</h3><PredictionPitch rows={verdyLineup} numbers={numbers(verdyLineup)} tone="verdy" /></article>
    <article aria-label="京都サンガF.C. 3-4-2-1"><h3 className="font-bold">京都サンガF.C.｜3-4-2-1</h3><PredictionPitch rows={kyotoLineup} numbers={numbers(kyotoLineup)} tone="opponent" /></article>
   </div>
   <p>京都はC大阪戦を基準とした予想で、左右の実配置は未確定。新井悠太は出場停止。</p>
   <p>別案：染野唯月が医学的に出場可能と判断された場合は染野・一美の2トップ、熊取谷が右MF。白井亮丞の先発も選択肢。川村楽人はTOPメンバー入りが確認された場合の左MF候補。</p>
  </section>
  <section className="space-y-3"><SectionHeader title="注目マッチアップ" eyebrow="KEY MATCHUPS" /><p>福田・溝口・平川 vs 新井晴樹・佐藤響／熊取谷・一美 vs 京都3バック／林・佐古 vs エリアス</p></section>
  <section className="space-y-3"><SectionHeader title="AIスコア予想" eyebrow="SCORE PREDICTION" />
   <p><strong>Muse：東京V 1–1 京都</strong>｜京都の得点がxGを上回る状況とタイ遠征明けの日程を考慮。</p>
   <p><strong>ChatGPT：東京V 0–2 京都</strong>｜東京Vの決定機不足、京都の得点力、東京Vのクロス対応を重視。</p>
   <p>いずれも独自の見立てで、確率モデルは使用していません。選手の出場可否、当日の配置、移動による個々の影響は未確認です。</p>
   <h3 className="font-bold">情報源・未確認事項</h3><Sources sources={[{label:"Jリーグ公式 試合情報",url:"https://www.jleague.jp/match/j1/2026/120504/"},{label:"Jリーグ公式 京都対C大阪",url:"https://www.jleague.jp/match/j1/2026/112807/lineup/"},{label:"Football LAB 東京V",url:"https://www.football-lab.jp/tk-v/preview"},{label:"Football LAB 京都",url:"https://www.football-lab.jp/kyot/preview"}]} />
  </section>
 </div>;
}
