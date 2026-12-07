import Link from "next/link";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Sources } from "@/components/match/YokohamaFmPreContent";
import { machidaMinutes, verdyMinutes } from "@/lib/match/machida-emperor-minutes";

const lineup = (rows: string[][], roles: string[][]) => rows.map((row, i) => row.map((name, j) => ({name, role: roles[i][j]})));
const verdy = lineup([["染野唯月", "白井亮丞"],["新井悠太", "平川怜", "齋藤功佑", "松橋優安"],["田邉秀斗", "チョ・ユミン", "鈴木海音", "内田陽介"],["長沢祐弥"]], [["FW", "FW"], ["左MF", "中央MF", "中央MF", "右MF"], ["左SB", "CB", "CB", "右SB"], ["GK"]]);
const machida = lineup([["ミッチェル・デューク"],["松尾佑介", "西村拓真"],["明本考浩", "下田北斗", "仙頭啓矢", "中村帆高"],["昌子源", "三國ケースマンエブス", "岡村大八"],["谷晃生"]], [["FW"], ["シャドー", "シャドー"], ["左WB", "中央MF", "中央MF", "右WB"], ["CB", "CB", "CB"], ["GK"]]);
const conditions = [
 ["最初の15分を無失点で切る", "15分時点のスコア・クロス対応"], ["先制点を取る", "最初の得点チーム"],
 ["決定機を増やす", "xG・エリア内シュート・枠内シュート"], ["失点を1以下に抑える", "90分終了時の失点数"],
 ["セットプレーで失点しない", "CK・FK・ロングスローからの失点"], ["75分以降に失点しない", "終盤の被シュート・失点"],
];
const plans = [
 ["前半0-0", "中央の距離を保ち、相手WBの背後を探る。"], ["東京Vが先制", "中央を締めながら前進の出口を残す。"], ["町田が先制", "慌てず幅を使い、背後の守備も整える。"],
 ["60分時点で同点", "状態とベンチ入りを見て攻守の交代を検討する。"], ["町田が主力を途中投入", "投入選手の位置と受け渡しを確認し、対面の強度を保つ。"],
 ["終盤に東京Vがリード", "クロスとセットプレーに備え、前線で保持する時間も作る。"], ["終盤に東京Vが得点を必要とする", "エリア内の人数を増やし、こぼれ球とカウンターに備える。"],
 ["延長戦", "残る交代枠と選手の状態を確認して配分する。鳥取戦では120分とPK戦を経験したが、優劣は断定できない。"], ["PK戦", "出場選手とキッカーの状態を確認する。鳥取戦ではマテウスが2本を止めた。"],
];
function LineupPitch({rows, opponent = false}: {rows: {name:string; role:string}[][]; opponent?:boolean}) {
 return <div className={`relative overflow-hidden border-2 px-1 py-6 lg:px-3 ${opponent ? "border-purple-800 bg-purple-50" : "border-deep-green bg-surface-tint"}`}>
  <div aria-hidden="true" className="pointer-events-none absolute inset-2 border border-primary-green/30" />
  <div aria-hidden="true" className="pointer-events-none absolute inset-x-2 top-1/2 border-t border-primary-green/30" />
  <div className="relative grid min-h-[480px] content-between gap-6 lg:min-h-[520px]">{rows.map((row,i)=><div key={i} className="grid items-start gap-1" style={{gridTemplateColumns:`repeat(${row.length}, minmax(0, 1fr))`}}>{row.map(player=><div key={player.name} className="min-w-0 text-center"><span className={`mx-auto flex min-h-8 min-w-8 w-fit items-center justify-center rounded-full px-1 text-[9px] font-bold text-white ${opponent ? "bg-purple-700" : "bg-primary-green"}`}>{player.role}</span><p className="mt-1 break-words text-xs font-extrabold leading-snug lg:text-sm">{player.name}</p></div>)}</div>)}</div>
 </div>;
}
function Minutes({title, dates, rows}: {title:string; dates:string[]; rows: typeof machidaMinutes}) {
 return <div className="min-w-0 space-y-2"><h3 className="font-bold">{title}</h3><p className="text-xs">{dates.join('・')}｜先発・途中出場の分数。90分基準、追加時間を除く概算。</p><div className="space-y-2">{rows.map(p => <div key={p.name} className="border-b border-border pb-2 text-sm"><div className="flex flex-wrap justify-between gap-x-2"><strong>{p.name}</strong><span>{p.minutes}分／先発{p.starts}回</span></div><div className="mt-1 h-2 bg-gray-200" role="img" aria-label={`${p.name} 累積${p.minutes}分`}><div className="h-full bg-primary-green" style={{width:`${p.minutes / 270 * 100}%`}} /></div><p className="mt-1 text-xs">{p.games.join(' / ')}{p.note ? `｜${p.note}` : ''}</p></div>)}</div></div>;
}
function Diagram() {
 return <figure><svg viewBox="0 0 320 250" role="img" aria-label="3バックの脇を狙う戦術提案の模式図" className="w-full max-w-md border border-primary-green bg-surface-tint"><defs><marker id="em-move" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="#006b48" /></marker><marker id="em-pass" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="#9a5b00" /></marker></defs><rect x="10" y="20" width="300" height="220" fill="none" stroke="#8ab9a3"/><path d="M55 190 L90 95" stroke="#006b48" strokeWidth="3" markerEnd="url(#em-move)"/><path d="M150 200 L91 100" stroke="#9a5b00" strokeWidth="3" strokeDasharray="6 4" markerEnd="url(#em-pass)"/><circle cx="55" cy="190" r="8" fill="#006b48"/><text x="20" y="220" fontSize="12">新井</text><circle cx="150" cy="200" r="8" fill="#006b48"/><text x="130" y="225" fontSize="12">平川</text><circle cx="110" cy="70" r="8" fill="#6c3c82"/><text x="95" y="55" fontSize="12">CB</text><circle cx="215" cy="70" r="8" fill="#6c3c82"/><text x="200" y="55" fontSize="12">CB</text><text x="160" y="18" textAnchor="middle" fontSize="12">攻撃方向 ↑</text></svg><figcaption className="text-xs">予想布陣に基づく戦術提案の模式図で、実際のプレー記録ではありません。緑の実線＝選手の移動、茶色の破線＝パス。</figcaption></figure>;
}
export function MachidaEmperorPreview() {
 return <div className="space-y-8" aria-label="天皇杯町田戦 MATCH PREVIEW">
 <section className="space-y-3 border-y border-border bg-surface px-4 py-5"><SectionHeader title="天皇杯町田戦 MATCH PREVIEW" eyebrow="MATCH PREVIEW / 2026.12.09"/><h2 className="text-xl font-extrabold">リーグ戦の雪辱へ。総力戦となる天皇杯、ヴェルディは町田をどう攻略するか</h2><p className="font-bold">過密日程とターンオーバーを読み解き、90分で勝ち切るための戦略を考える。</p><p>天皇杯ラウンド16｜12月9日（水）18:30｜町田GIONスタジアム｜FC町田ゼルビア vs 東京ヴェルディ</p><p>90分で決着しなければ延長30分、それでも決まらなければPK戦。通常交代は90分で5人・3回、延長で1人追加の想定です。今大会の運営要項での最終確認はできていません。</p><p>勝者は12月23日の準々決勝で柏対岡山の勝者と対戦します。</p><Link className="font-bold text-deep-green underline" href="/matches/sched-machida-emperor/preview">試合前プレビューの保存版 →</Link></section>
 <section className="space-y-2"><SectionHeader title="天皇杯の勝ち上がり" eyebrow="CUP RUN"/><p>町田：2回戦は岩手に3-0、3回戦は栃木シティに2-1。3回戦は谷・昌子・岡村・西村・デュークを先発に残しながら入れ替えた。相馬勇紀とイェンギは代表活動で不在であり、意図的な温存とは区別する。</p><p>東京V：2回戦は群馬に4-1、3回戦は鳥取と120分0-0の後、PK戦4-3で勝利。ともに選手を入れ替えて臨んだが、前者は城福体制、後者は森下ヘッドコーチの暫定指揮。今回は相馬体制で初の天皇杯。</p></section>
 <section className="space-y-2"><SectionHeader title="両チームの直近成績" eyebrow="RECENT FORM"/><p>町田はリーグ直近4試合で広島0-0、長崎0-0、東京Vに4-1、岡山1-1。17試合9勝7分1敗、勝点34。</p><p>東京Vは名古屋0-0、水戸0-1、町田1-4の後、京都に1-0で勝利。町田とのリーグ戦では3分と15分にクロスから失点した。</p></section>
 <section className="space-y-2"><SectionHeader title="過密日程とターンオーバー" eyebrow="ROTATION"/><p>町田は11/29東京V、12/3 ACL2タンピネス、12/6岡山の後に天皇杯、12/12 C大阪戦。リーグ2試合の先発は同じ11人で、ACL2では7人を変更した。キムと望月は各270分。</p><p>東京Vは11/25水戸、11/29町田、12/5京都の後、12/12にG大阪と対戦する。メンバーの配分は当日の状態と次戦を踏まえた予想である。</p><p>両チームの集計期間は町田8日間、東京V11日間であり単純比較はできない。出場時間は疲労度そのものではなく、短くても健康状態や試合勘は保証されない。</p><p>U-21の出場時間と遠征は別枠。12/6長崎戦で川村・神田・大藤・仲山・山本は90分出場し、12/12に岡山戦を控える。</p></section>
 <section className="space-y-4"><SectionHeader title="選手別累積出場時間" eyebrow="MINUTES PLAYED"/><div className="grid gap-8 lg:grid-cols-2"><Minutes title="町田（11/29〜12/6）" dates={["東京V", "タンピネス", "岡山"]} rows={machidaMinutes}/><Minutes title="東京V（11/25〜12/5）" dates={["水戸", "町田", "京都"]} rows={verdyMinutes}/></div></section>
 <section className="space-y-3"><SectionHeader title="Football LAB データ比較" eyebrow="LEAGUE / LAST 5"/>
  <p className="text-sm">Football LABのリーグ直近5試合の1試合平均。町田：11/1〜12/6（5試合）、東京V：11/7〜12/5（5試合）。カップ戦は含みません。</p>
  <div className="overflow-x-auto"><table className="w-full min-w-[330px] text-left text-sm tabular-nums">
   <caption className="pb-2 text-left font-bold">1試合平均の比較</caption>
   <thead><tr className="border-b border-border"><th scope="col" className="py-2 pr-2">指標（単位）</th><th scope="col" className="px-2 text-right">FC町田ゼルビア</th><th scope="col" className="pl-2 text-right">東京ヴェルディ</th></tr></thead>
   <tbody>
    {[["ゴール期待値（xG／試合）", "1.9072", "0.5332"], ["被ゴール期待値（被xG／試合）", "1.0398", "1.4440"], ["シュート（本／試合）", "17.0", "7.2"], ["枠内シュート（本／試合）", "5.0", "2.4"], ["総移動距離（km／試合）", "116.3688", "116.5660"], ["スプリント（回／試合）", "113.6", "113.2"], ["クロス（本／試合）", "22.6", "12.0"], ["チャンス構築率（％）", "14.26", "6.00"], ["得失点経路", "確認中", "確認中"]].map(([label, machida, verdy]) => <tr key={label} className="border-b border-border"><th scope="row" className="py-2 pr-2 font-normal">{label}</th><td className="px-2 text-right">{machida}</td><td className="pl-2 text-right">{verdy}</td></tr>)}
   </tbody>
  </table></div>
  <p className="text-xs text-text-secondary">出典：Football LABの各試合マッチレポート（ページ末尾にリンク）。平均は掲載済みの試合別値を各5試合で割った単純平均。チャンス構築率は各試合の割合の単純平均です。スプリントは時速25km以上。水戸戦の東京Vは17分に退場者を出しました。</p>
  <details className="text-sm"><summary className="cursor-pointer font-bold text-deep-green">試合別の元データを見る</summary>
   <p className="mt-2 text-xs">各行の順：xG／被xG、シュート／枠内（本）、移動距離（km）、スプリント（回）、クロス（本）、チャンス構築率（％）。</p>
   <div className="mt-2 grid gap-4 lg:grid-cols-2"><div><h3 className="font-bold">東京V（5試合）</h3><ul className="space-y-2 text-sm"><li>11/7 清水：0.346／0.615、6／1、112.805、99、14、4.7%</li><li>11/21 名古屋：0.371／1.170、8／4、117.245、134、13、7.9%</li><li>11/25 水戸：0.409／1.568、6／0、113.166、106、9、5.2%</li><li>11/29 町田：0.654／3.054、8／6、122.388、111、11、6.2%</li><li>12/5 京都：0.886／0.813、8／1、117.226、116、13、6.0%</li></ul></div><div><h3 className="font-bold">町田（5試合）</h3><ul className="space-y-2 text-sm"><li>11/1 G大阪：1.561／1.573、15／5、116.692、130、23、13.6%</li><li>11/8 広島：1.013／1.225、13／5、118.166、123、19、11.2%</li><li>11/21 長崎：1.567／0.867、19／3、111.955、89、31、14.8%</li><li>11/29 東京V：3.054／0.654、22／6、120.773、115、12、17.2%</li><li>12/6 岡山：2.341／0.880、16／6、114.258、111、28、14.5%</li></ul></div></div>
  </details>
 </section>
 <section className="space-y-3"><SectionHeader title="両チーム予想スタメン" eyebrow="PREDICTED LINEUP"/><p>独自予想であり公式発表ではありません。攻撃方向は上、各行はチーム視点の左から右。</p><div className="grid gap-6 lg:grid-cols-2"><article><h3 className="font-bold">東京V｜4-4-2</h3><LineupPitch rows={verdy}/></article><article><h3 className="font-bold">町田｜3-4-2-1</h3><LineupPitch rows={machida} opponent/></article></div><p>GKはマテウスの可能性もある。京都戦から7人変更、長沢なら8人変更。一美はベンチで12/12のG大阪戦に備える想定。</p><p>町田の明本と中村は出場可否未確認。キム・ミンテは直近3試合270分で温存を想定。藤本寛也と小川航基の状態・出場可否も未確認。</p></section>
 <section className="space-y-2"><SectionHeader title="軍師の三策" eyebrow="THREE STRATEGIES"/><ol className="list-decimal space-y-3 pl-5"><li><strong>立ち上がり15分を制し、町田のクロスを封じる。</strong> サイドMFとSBで出どころを抑える。</li><li><strong>京都戦の守備を土台に、町田の3バックの脇を突く。</strong> 奪取後にWBの背後へ運び、2トップと連動する。</li><li><strong>町田の主力投入に備え、90分で勝ち切る交代設計をする。</strong> 状態とベンチ入りを見ながら攻守の強度を維持する。</li></ol></section>
 <section className="space-y-2"><SectionHeader title="ヴェルディが勝つために" eyebrow="KEYS TO VICTORY"/><p>勝利に近づくための独自提案であり、絶対条件ではありません。90分までと延長戦を分けて試合後に検証します。</p><ol className="list-decimal space-y-2 pl-5">{conditions.map(([a,b])=><li key={a}><strong>{a}</strong>（検証：{b}）</li>)}</ol><p>延長戦の失点・シュート・セットプレーは90分終了時の評価とは別に記録します。xGなどの値が未公表の場合は確認中とします。</p></section>
 <section className="space-y-2"><SectionHeader title="攻撃パターン・戦術図" eyebrow="TACTICAL PATTERN"/><p>新井が左で幅を取り、平川からのパスで3バックの脇へ進む。染野と白井は中央と背後で受ける選択肢を作り、反対側は回収と守備に備える。</p><Diagram/></section>
 <section className="space-y-2"><SectionHeader title="展開別プラン・延長戦への備え" eyebrow="GAME PLANS"/><dl className="grid gap-3 sm:grid-cols-2">{plans.map(([a,b])=><div key={a} className="border border-border p-3"><dt className="font-bold">{a}</dt><dd className="text-sm">{b}</dd></div>)}</dl></section>
 <section className="space-y-2"><SectionHeader title="観戦ポイント" eyebrow="WATCHING POINTS"/><p>最初の15分のクロス対応、3バックの脇への進入、セットプレーの守備、町田の交代と東京Vの対応、75分以降の被シュートに注目。</p></section>
 <section className="space-y-2"><SectionHeader title="情報源・未確認事項" eyebrow="SOURCES / UNCONFIRMED"/><p>VAR適用、個別の出場停止の最終通知、明本・中村・小川・藤本らの状態、FLABの得失点経路、今大会の交代規程の明文は確認中。警告は大会内2回で次戦停止。調査資料上、両チームの累積停止対象は見当たらないが、正式通知は未確認。</p><Sources sources={[{label:"JFA 試合情報",url:"https://www.jfa.jp/match/emperorscup_2026/match_page/m77.html"},{label:"JFA 大会規程",url:"https://www.jfa.jp/match/emperorscup_2026/regulations.pdf"},{label:"JFA 日程・結果",url:"https://www.jfa.jp/match/emperorscup_2026/schedule_result/"},{label:"Football LAB 京都戦",url:"https://www.football-lab.jp/tk-v/report?year=2026&month=12&date=05"},{label:"Football LAB 岡山戦",url:"https://www.football-lab.jp/mcd/report?year=2026&month=12&date=06"},{label:"Football LAB リーグ町田戦",url:"https://www.football-lab.jp/tk-v/report?year=2026&month=11&date=29"},{label:"東京V 清水戦",url:"https://www.football-lab.jp/tk-v/report?year=2026&month=11&date=07"},{label:"東京V 名古屋戦",url:"https://www.football-lab.jp/tk-v/report?year=2026&month=11&date=21"},{label:"東京V 水戸戦",url:"https://www.football-lab.jp/tk-v/report?year=2026&month=11&date=25"},{label:"町田 G大阪戦",url:"https://www.football-lab.jp/mcd/report?year=2026&month=11&date=01"},{label:"町田 広島戦",url:"https://www.football-lab.jp/mcd/report?year=2026&month=11&date=08"},{label:"町田 長崎戦",url:"https://www.football-lab.jp/mcd/report?year=2026&month=11&date=21"}]}/></section>
 </div>;
}
