import { SectionHeader } from "@/components/ui/SectionHeader";

// Football LABの各試合レポート。順序：xG、被xG、シュート、枠内、移動距離km、スプリント、クロス、チャンス構築率。
type Row = readonly [string, number, number, number, number, number, number, number, number];
const verdy: readonly Row[] = [
  ["11/7 清水", 0.346, 0.615, 6, 1, 112.805, 99, 14, 4.7],
  ["11/21 名古屋", 0.371, 1.170, 8, 4, 117.245, 134, 13, 7.9],
  ["11/25 水戸", 0.409, 1.568, 6, 0, 113.166, 106, 9, 5.2],
  ["11/29 町田", 0.654, 3.054, 8, 6, 122.388, 111, 11, 6.2],
  ["12/5 京都", 0.886, 0.813, 8, 1, 117.226, 116, 13, 6.0],
] as const;
const gamba: readonly Row[] = [
  ["11/1 町田", 1.573, 1.561, 21, 9, 113.812, 116, 15, 20.0],
  ["11/8 C大阪", 1.532, 1.400, 19, 4, 115.851, 116, 15, 14.6],
  ["11/21 岡山", 1.565, 0.647, 14, 3, 111.981, 93, 22, 12.2],
  ["11/29 川崎F", 1.031, 0.888, 12, 4, 114.311, 99, 16, 10.6],
  ["12/6 横浜FM", 1.546, 0.974, 15, 4, 118.023, 133, 12, 11.6],
] as const;
const metrics = ["ゴール期待値（xG／試合）", "被ゴール期待値（被xG／試合）", "シュート（本／試合）", "枠内シュート（本／試合）", "総移動距離（km／試合）", "スプリント（回／試合）", "クロス（本／試合）", "チャンス構築率（％／試合）"];
const mean = (rows: readonly (readonly [string, ...number[]])[], index: number) => (rows.reduce((sum, row) => sum + Number(row[index + 1]), 0) / rows.length).toFixed(index < 2 || index === 4 ? 4 : index === 7 ? 2 : 1);

const verdyLines = [["FW 一美和成", "FW 熊取谷一星"], ["左MF 新井悠太", "中央MF 平川怜", "中央MF 森田晃樹", "右MF 藤本寛也"], ["左SB 溝口修平", "CB 佐古真礼", "CB 林尚輝", "右SB 鈴木海音"], ["GK マテウス"]];
const gambaLines = [["左FW 山下諒也", "CF デニス・ヒュメット", "右FW 食野亮太郎"], ["MF フアンペ", "MF 安部柊斗", "MF 美藤倫"], ["左SB 藤原奏哉", "CB 中谷進之介", "CB 佐々木翔悟", "右SB 中野伸哉"], ["GK 一森純"]];
function Pitch({ lines }: { lines: string[][] }) {
  return <div className="relative grid min-h-[460px] content-between gap-6 border-2 border-deep-green bg-surface-tint px-1 py-6">{lines.map((line, i) => <div key={i} className="grid gap-1" style={{ gridTemplateColumns: `repeat(${line.length}, minmax(0, 1fr))` }}>{line.map((player) => { const [role, name] = player.split(" "); return <div key={player} className="min-w-0 text-center"><span className="inline-block rounded-full bg-primary-green px-2 py-1 text-[10px] font-bold text-white">{role}</span><p className="break-words text-xs font-bold lg:text-sm">{name}</p></div>; })}</div>)}</div>;
}
const minutes = ["一森純 120分", "中谷進之介 120分", "安部柊斗 120分", "岸本武流 120分", "池谷銀姿郎 120分", "ジェバリ 90分", "鈴木徳真 90分", "食野亮太郎 87分", "初瀬亮 79分", "中積爲 79分", "山下諒也 65分", "倉田秋 55分", "中野伸哉 41分", "美藤倫 41分", "當野泰生 33分", "吉原優輝 30分", "ヒュメット 30分"];
const sources = [
  ["東京V 清水", "tk-v", "11", "07"], ["東京V 名古屋", "tk-v", "11", "21"], ["東京V 水戸", "tk-v", "11", "25"], ["東京V 町田", "tk-v", "11", "29"], ["東京V 京都", "tk-v", "12", "05"],
  ["G大阪 町田", "g-os", "11", "01"], ["G大阪 C大阪", "g-os", "11", "08"], ["G大阪 岡山", "g-os", "11", "21"], ["G大阪 川崎F", "g-os", "11", "29"], ["G大阪 横浜FM", "g-os", "12", "06"],
];
export function GambaPreview() {
 return <article className="space-y-8 pb-8" aria-label="G大阪戦プレビュー">
  <header className="space-y-3 border-y border-border bg-surface px-4 py-5"><SectionHeader title="G大阪戦 MATCH PREVIEW" eyebrow="J1 / 2026.12.12"/><h1 className="text-xl font-extrabold">勝点差2の残留争い直接対決。ヴェルディは吹田で生き残りを懸ける</h1><p>120分を戦ったガンバと、主力が休めたヴェルディ。中2日の一戦を読み解く。</p><p>2026/27 明治安田J1リーグ 第19節｜12月12日（土）16:00｜パナソニック スタジアム 吹田｜G大阪 vs 東京V</p><p>東京Vは18試合で勝点18の17位、G大阪は17試合で勝点16の18位。G大阪は柏戦の延期により1試合消化が少ない。東京Vが勝てば勝点差を5に広げられる。</p></header>
  <section className="space-y-2"><SectionHeader title="両チームの直近成績" eyebrow="RECENT FORM"/><p>東京V：清水1-0、名古屋0-0、水戸0-1、町田1-4、京都1-0。京都戦で連敗を止めた。</p><p>G大阪：町田0-0、C大阪2-3、岡山0-1、川崎F 2-1、横浜FM 0-0。直近2試合は負けなし。</p></section>
  <section className="space-y-2"><SectionHeader title="過密日程とターンオーバー" eyebrow="ROTATION"/><p>G大阪は12月2日に韓国でACLE全北戦、6日に横浜FM戦、9日に天皇杯浦和戦を120分戦い、中2日で東京Vを迎える。その後は16日に柏戦、19日に町田戦。浦和戦からホーム4連戦で移動は少ない。</p><p>東京Vは京都戦から天皇杯町田戦の先発11人を入れ替えた。京都戦先発組の天皇杯出場は佐古30分、白井21分で、残る9人はメンバー外。出場時間は疲労そのものを示すものではない。</p></section>
  <section className="space-y-2"><SectionHeader title="天皇杯の選手別出場時間" eyebrow="MINUTES PLAYED"/><p>G大阪の浦和戦（延長120分、追加時間を除く概算）</p><ul className="grid gap-1 sm:grid-cols-2">{minutes.map(x=><li key={x} className="border-b border-border py-1">{x}</li>)}</ul><p>藤原・佐々木・フアンペはメンバー外。東京Vは京都戦先発の佐古30分、白井21分、他の9人はメンバー外。</p></section>
  <section className="space-y-3"><SectionHeader title="Football LAB データ比較" eyebrow="LEAGUE / LAST 5"/><p>リーグ直近5試合の1試合平均。東京V：11/7〜12/5、G大阪：11/1〜12/6。各5試合を単純平均し、カップ戦は含めない。チャンス構築率も各試合の割合の単純平均。</p><div className="overflow-x-auto"><table className="w-full min-w-[330px] text-sm tabular-nums"><thead><tr><th className="text-left">指標（単位）</th><th>東京V</th><th>G大阪</th></tr></thead><tbody>{metrics.map((label,i)=><tr key={label} className="border-b border-border"><th scope="row" className="py-2 text-left font-normal">{label}</th><td className="text-right">{mean(verdy,i)}</td><td className="text-right">{mean(gamba,i)}</td></tr>)}</tbody></table></div><p className="text-xs">被xGは相手のゴール期待値。スプリントは時速25km以上。水戸戦の東京Vは17分に退場者を出した。</p><details><summary className="cursor-pointer font-bold">試合別の元データを見る</summary><p className="text-xs">順序：xG／被xG、シュート／枠内（本）、移動距離（km）、スプリント（回）、クロス（本）、チャンス構築率（％）</p>{[["東京V",verdy],["G大阪",gamba]].map(([name,rows])=><div key={name as string}><h3 className="mt-3 font-bold">{name as string}</h3><ul>{(rows as readonly Row[]).map(row=><li key={row[0]}>{row[0]}：{row[1]}／{row[2]}、{row[3]}／{row[4]}、{row[5]}、{row[6]}、{row[7]}、{row[8]}%</li>)}</ul></div>)}</details></section>
  <section className="space-y-3"><SectionHeader title="両チーム予想スタメン" eyebrow="PREDICTED LINEUP"/><p>独自予想であり公式発表ではありません。攻撃方向は上、各列は左から右。</p><div className="grid gap-6 lg:grid-cols-2"><div><h3 className="font-bold">東京V｜4-4-2</h3><Pitch lines={verdyLines}/><p>佐古の位置はチョ・ユミンも候補。藤本はクラブ間の調整がつけば先発、つかない場合は福田湧矢が右MF。福田と白井亮丞はベンチ想定。</p></div><div><h3 className="font-bold">G大阪｜4-3-3</h3><Pitch lines={gambaLines}/><p>CFはヒュメットが本命、天皇杯で先発し得点したジェバリも候補。一森・中谷・安部は天皇杯120分出場から中2日。</p></div></div><p>内田陽介は京都戦で負傷交代し不在を想定。負傷の程度は未確認。藤本の出場可否も未確認。</p></section>
  <section className="space-y-2"><SectionHeader title="軍師の三策" eyebrow="THREE STRATEGIES"/><ol className="list-decimal space-y-2 pl-5"><li><strong>立ち上がりを制し、先制点を奪う。</strong> 京都戦の先制して守り切る形を再現する。</li><li><strong>ガンバの保持を寸断し、球際で上回る。</strong> 4-4-2で中央を閉じ、セカンドボールを回収する。</li><li><strong>終盤の交代設計で逃げ切る。</strong> 相手の途中投入に備え、攻守の強度を維持する。</li></ol></section>
  <section className="space-y-2"><SectionHeader title="ヴェルディが勝つために" eyebrow="KEYS TO VICTORY"/><p>勝利に近づくための独自提案で、絶対条件ではありません。</p><ol className="list-decimal space-y-1 pl-5"><li>最初の15分を無失点で切る</li><li>先制点を取る</li><li>決定機を増やす：Football LABのxGが東京Vの直近5試合平均0.5332を上回る</li><li>失点を1以下に抑える</li><li>セットプレーで失点しない</li><li>75分以降に失点しない</li></ol></section>
  <section className="space-y-2"><SectionHeader title="攻撃パターン・戦術図" eyebrow="TACTICAL PATTERN"/><p>新井が左で幅を取り、平川からのパスで前進。一美と熊取谷が中央と背後へ動き、反対側は回収と守備に備える。</p><figure className="max-w-lg border border-deep-green bg-surface-tint p-5 text-center"><p>攻撃方向 ↑</p><p className="py-4">一美　↗　　　熊取谷</p><p className="py-4">新井　→　平川　→　藤本</p><p>奪取 → 左サイドへ展開 → 中央・背後へ</p><figcaption className="mt-4 text-xs">予想に基づく戦術提案の模式図。</figcaption></figure></section>
  <section className="space-y-2"><SectionHeader title="展開別プラン" eyebrow="GAME PLANS"/><p><strong>序盤：</strong>中央を締め、相手の保持を分断する。<strong>リード時：</strong>前線に出口を残し、セットプレーを警戒する。<strong>得点が必要な場合：</strong>幅を使ってエリア内の人数を増やし、カウンターにも備える。<strong>終盤：</strong>状態とベンチ入りを見て交代し、75分以降の守備強度を保つ。</p></section>
  <section className="space-y-2"><SectionHeader title="観戦ポイント" eyebrow="WATCHING POINTS"/><p>中谷・安部の120分出場後の状態と東京V主力の終盤の動き、藤本の起用、G大阪の交代カード、セットプレーの攻防に注目。</p></section>
  <section className="space-y-2"><SectionHeader title="情報源・未確認事項" eyebrow="SOURCES / UNCONFIRMED"/><p>藤本の出場可否と内田の負傷の程度は未確認。選手起用・戦術は独自予想。</p><p>試合情報：<a className="underline" href="https://www.verdy.co.jp/match/info/2026121203/event">東京ヴェルディ公式</a>。天皇杯の出場時間：<a className="underline" href="https://www.jfa.jp/match/emperorscup_2026/match_page/m80.html">JFA公式記録</a>。その他の日程・状況は調査メモを参照。</p><p>数値の出典：Football LAB 各試合レポート</p><ul className="grid gap-1 sm:grid-cols-2">{sources.map(([label,team,month,date])=><li key={label}><a className="text-deep-green underline" href={`https://www.football-lab.jp/${team}/report?year=2026&month=${month}&date=${date}`}>{label}</a></li>)}</ul></section>
 </article>;
}
