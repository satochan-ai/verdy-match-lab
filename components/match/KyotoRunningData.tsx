import { SectionHeader } from "@/components/ui/SectionHeader";
import { kyotoRunning, runningAverage, verdyRunning, type RunningMatch } from "@/lib/match/kyoto-running-data";

function RunningTable({ title, matches }: { title: string; matches: RunningMatch[] }) {
 const avg = runningAverage(matches);
 return <article className="min-w-0 space-y-2"><h3 className="font-bold text-deep-green">{title}</h3>
  <div className="overflow-x-auto"><table className="w-full min-w-[300px] text-left text-sm tabular-nums">
   <thead><tr className="border-b border-border"><th scope="col">日付・相手</th><th scope="col">結果</th><th scope="col">距離 km</th><th scope="col">スプリント 回</th></tr></thead>
   <tbody>{matches.map(m => <tr className="border-b border-border" key={m.date}><th scope="row" className="py-2 font-normal"><a className="underline" href={m.url} target="_blank" rel="noopener noreferrer">{m.date.slice(5).replace("-", "/")} {m.opponent}（{m.home ? "H" : "A"}）</a></th><td>{m.score}</td><td>{m.distanceM == null ? "—" : (m.distanceM / 1000).toFixed(3)}</td><td>{m.sprints ?? "—"}</td></tr>)}
   <tr className="font-bold"><th scope="row" className="py-2">5試合平均</th><td>—</td><td>{avg.distanceM == null ? "—" : (avg.distanceM / 1000).toFixed(2)}</td><td>{avg.sprints?.toFixed(1) ?? "—"}</td></tr></tbody>
  </table></div><p className="text-xs text-text-secondary">結果は{title}から見た得点–失点。H＝ホーム、A＝アウェイ。</p></article>;
}
export function KyotoRunningData() {
 return <section aria-label="走行距離・スプリント比較" className="space-y-4">
  <SectionHeader title="走行距離・スプリント比較" eyebrow="RUNNING DATA / LAST 5" />
  <div className="grid gap-6 lg:grid-cols-2"><RunningTable title="東京ヴェルディ" matches={verdyRunning} /><RunningTable title="京都サンガF.C." matches={kyotoRunning} /></div>
  <p className="text-sm text-text-secondary">出典：各対戦相手のリンク先のFootball LABマッチレポート。距離・スプリントはチーム合計。スプリントは時速25km以上の走行回数。試合ごとの距離はメートル値をkmに換算し、平均は計算後に丸めています。</p>
  <p className="text-sm text-text-secondary">水戸戦は東京Vが17分以降10人、G大阪戦は相手GKが53分に退場。数的不均衡のある試合は単純比較できません。12月1日のACLブリーラム戦は集計対象外です。</p>
  <div className="space-y-3 text-sm leading-relaxed">
   <p><strong>① 走る量とスプリント回数：</strong>直近5試合平均は東京V 116.88km・112.2回、京都115.94km・125.8回。水戸戦を除く東京V4試合は117.81km・113.75回で、京都5試合平均より12.05回少ない。試合数と条件が異なります。スプリント回数は高速走行の頻度であり、走行の質や加速力そのものではありません。</p>
   <p><strong>② 東京Vのスプリント回数：</strong>水戸戦を除く4試合平均113.75回は、シーズン平均123.8回より10.05回少ない。町田戦は直近5試合で最長の122.388km、スプリント111回でした。走る距離だけでなく高速走行の位置とタイミングに注目します。</p>
   <p><strong>③ 京都の走行データ：</strong>11月28日C大阪戦までの5試合で明確な低下傾向は確認できません。ただしタイ遠征後の疲労状態はこのデータから判断できません。</p>
   <p><strong>④ 走行量と勝敗：</strong>京都は浦和戦で117.423km・125回と、浦和の119.594km・163回を両方下回りながら2–1で勝利。距離や回数だけで勝敗を説明せず、走る位置や攻守への関与も見ます。</p>
  </div>
  <p className="text-xs text-text-secondary">町田戦・水戸戦・京都対C大阪戦のJリーグ公式試合終了時集計は、スプリント回数が一致し、距離は公式表示の小数第1位に丸めると一致します。</p>
 </section>;
}
