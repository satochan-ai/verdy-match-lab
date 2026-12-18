import Link from "next/link";
import { GambaContents } from "@/components/match/GambaContents";
import { MatchScoreboard } from "@/components/match/MatchScoreboard";
import { MatchRecord } from "@/components/match/MatchRecord";
import { StrategyList } from "@/components/match/StrategyList";
import { FixtureMetaLine } from "@/components/match/FixtureMetaLine";
import type { Match } from "@/types/domain";
import { FormationPhasePicker } from "@/components/match/FormationPhasePicker";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { gambaFormationPhases, gambaResult } from "@/lib/mock/top-gamba-result";

export function GambaFormationReview() {
  return <section id="gamba-formation" aria-label="G大阪戦のフォーメーション変化" className="space-y-3 scroll-mt-4">
    <SectionHeader title="フォーメーションの変化" eyebrow="FORMATION" />
    <p className="text-xs text-text-secondary">配置は本人の観戦記録による分析。攻撃方向は上、各行はチーム視点の左から右。70分以降の森田の左CM・齋藤の右CMは観戦記録からの補完です。</p>
    <FormationPhasePicker team={gambaResult.awayTeam} phases={gambaFormationPhases.away} showPlayerCount />
    <FormationPhasePicker team={gambaResult.homeTeam} phases={gambaFormationPhases.home} showPlayerCount />
  </section>;
}

const halves = [
  ["得点", "1", "0", "1", "0", "0", "0"],
  ["シュート", "5", "6", "5", "13", "0", "7"],
  ["枠内シュート", "3", "6", "3", "12", "0", "6"],
  ["支配率", "59%", "41%", "54%", "46%", "―", "―"],
  ["パス", "307", "217", "485", "514※", "178", "297※"],
  ["パス成功率", "81%", "71%", "77%", "73%", "―", "―"],
  ["オフサイド", "0", "3", "2", "5", "2", "2"],
  ["CK", "0", "2", "1", "4", "1", "2"],
  ["ファウル", "3", "8", "7", "16", "4", "8"],
  ["警告", "1", "0", "2", "0", "1", "0"],
  ["退場", "0", "0", "0", "0", "0", "0"],
];
const extra = [
  ["タッチ", 941, 976], ["パス", 489, 516], ["スルーパス", 10, 17], ["チャンスクリエイト", 6, 12],
  ["クロス", 6, 23], ["アタッキングサードプレー", 215, 289], ["クリア", 35, 14], ["タックル", 17, 18],
  ["ブロック", 20, 20], ["こぼれ球奪取", 36, 28], ["セーブ", 7, 7], ["1対1勝利", 17, 13], ["ドリブル", 12, 7],
];
const rankings = [
  ["走行距離", "森田12.2km、安部12.1km、内田11.8km、藤原11.3km、溝口11.2km、山下11.1km、ヒュメット10.9km、佐古10.9km、林10.9km、熊取谷10.8km"],
  ["スプリント", "内田29、山下22、熊取谷16、ヒュメット15、池谷11、藤原11、安部10、白井10、中野9、當野9"],
  ["スルーパス", "平川4、白井4、山下3、染野3、ヒュメット2、當野2、ジェバリ2、溝口2、熊取谷2、食野1"],
  ["パス", "中谷59、フアンペ59、溝口56、佐古56、池谷55、安部51、森田48、内田47、林46、中野45"],
];

export function GambaResultReview() {
  return <section id="gamba-review" aria-label="G大阪戦レビュー" className="space-y-4 text-sm leading-relaxed scroll-mt-4">
    <SectionHeader title="後半シュート7対0、それでも届かなかった1点。東京Vの攻撃の質と守備への切り替えを考える" eyebrow="MATCH REVIEW" />
    <p>23分の失点を返せず0–1。東京VはJリーグ公式でシュート13本、枠内7本を記録した。機会を作れなかった試合ではなく、作った機会を得点に結びつけられなかった試合だった。</p>
    <h3 className="font-bold">KEYS TO VICTORY：5達成・1未達</h3>
    <ol className="list-decimal space-y-1 pl-5">
      <li>最初の15分を無失点：達成。失点は23分。</li><li>先制点：未達。</li>
      <li>Football LABのxGが直近5試合平均0.5332を上回る：達成。東京VのxG 1.25が基準を上回った。DAZN基準の1.27は別集計であり判定には使わない。</li>
      <li>失点1以下：達成。</li><li>セットプレー無失点：達成。</li><li>75分以降の無失点：達成。</li>
    </ol>
    <p className="text-xs">Football LABの<a className="underline" href="https://www.football-lab.jp/tk-v/report?year=2026&amp;month=12&amp;date=12">試合レポート</a>：xGは東京V 1.25／G大阪 0.666、チャンス構築率は10.2%／3.8%、総移動距離は122,199m／119,505m、スプリントは118回／122回。DAZNのxG 1.27とは別集計。</p>
    <details id="gamba-analysis" className="scroll-mt-4 border border-border bg-surface p-3">
      <summary className="cursor-pointer font-bold text-deep-green">レビュー詳細（攻撃・守備・交代・予想スタメン）</summary>
      <div className="mt-4 space-y-4">    <h3 className="font-bold">後半の攻撃とクロス</h3>
    <p>DAZN集計では後半のシュートは東京V 7本、G大阪0本。東京Vの前進に加え、先制したG大阪がリスクを抑えた可能性もある。公式集計のクロスは東京V23本、G大阪のクリアは35回。クロスの位置、ゴール前の人数や入り方、セカンドボール、中央突破との使い分けが検討点だが、その因果は映像確認を要する仮説である。</p>
    <h3 className="font-bold">球際と切り替え</h3>
    <p>公式集計のこぼれ球奪取は東京V 28対G大阪36、1対1勝利は13対17、ドリブルは7対12。これらだけで敗因は断定できない。</p>
    <p>23分は観戦記録では溝口のパスミスから奪われ、當野の折り返しが平川に当たった後、ヒュメットが決めた。公式速報も平川のクリア後の得点を記録している。観戦者には森田や溝口の戻りが遅く、帰陣した人数が足りないように見えた。これは観戦所見であり、選手間の距離や未確認の位置を確定するものではない。</p>
    <p>森田12.2km・溝口11.2km（DAZN）は試合全体の走行距離であり、失点場面の切り替え速度とは別の評価軸だ。運動量と運動の質の両方を見ていきたい。</p>
    <h3 className="font-bold">運動量と交代</h3>
    <p>公式の走行距離は東京V 122.2km、G大阪119.5km、スプリントは118対122。数字だけでは連戦による疲労の有無は判断できない。東京Vは56分に新井と染野を投入し、62分に左右MFを入れ替え、70分に齋藤と山見、82分に寺沼を投入して山見を右MFへ移した。後半はシュート数で上回ったが得点には届かなかった。</p>
    <h3 className="font-bold">予想スタメンとの比較</h3>
    <p>東京Vは予想4-4-2と観戦記録の形が一致し、先発11人中7人が一致。熊取谷は予想FWから左MFへ、内田が負傷交代から復帰して先発、福田は右MFの代替案どおり、白井は予想のベンチから先発した。藤本はベンチ外だった。</p>
    <p>G大阪は予想4-3-3に対し観戦記録では4-2-3-1。予想先発11人中9人が一致し、佐々木と美藤に代わり池谷と當野が先発。CF本命のヒュメットが決勝点を挙げた。</p>
      </div>
    </details>
    <details id="gamba-official-stats" className="scroll-mt-4 border border-border bg-surface p-3">
      <summary className="cursor-pointer font-bold text-deep-green">Jリーグ公式スタッツ補足（クロス・球際など）</summary>
      <div className="mt-4 space-y-4">    <h3 className="font-bold">Jリーグ公式スタッツ補足</h3>
    <div className="overflow-x-auto"><table className="w-full text-xs tabular-nums"><thead><tr><th className="text-left">項目</th><th>G大阪</th><th>東京V</th></tr></thead><tbody>{extra.map(([label,h,a]) => <tr key={label} className="border-b border-border"><th className="py-1 text-left font-normal">{label}</th><td className="text-center">{h}</td><td className="text-center">{a}</td></tr>)}</tbody></table></div>
    <p className="text-xs">基本記録は<a className="underline" href="https://www.jleague.jp/match/j1/2026/121203/live-commentary/">Jリーグ公式</a>を優先。東京Vのシュートは同公式13本に対し、<a className="underline" href="https://www.verdy.co.jp/match/info/2026121203/result">東京ヴェルディ公式</a>は10本。セーブ数などは提供された公式画面の記録で、定義は未確認。</p>
      </div>
    </details>
    <details id="gamba-dazn" className="scroll-mt-4 border border-border bg-surface p-3">
      <summary className="cursor-pointer font-bold text-deep-green">DAZN放送データ（後半シュート7対0、xG 1.27）</summary>
      <div className="mt-4 space-y-4">    <h3 className="font-bold">DAZN放送データ（本人提供・別集計）</h3>
    <p>前半・全体は放送値、後半の数値は全体から前半を引いた値。割合は差分を取らない。順序はG大阪／東京V。</p>
    <div className="overflow-x-auto"><table className="min-w-[480px] w-full text-xs tabular-nums"><thead><tr><th className="text-left">項目</th><th colSpan={2}>前半</th><th colSpan={2}>全体</th><th colSpan={2}>後半</th></tr><tr><th></th><th>G</th><th>V</th><th>G</th><th>V</th><th>G</th><th>V</th></tr></thead><tbody>{halves.map(row => <tr key={row[0]} className="border-b border-border">{row.map((v,i) => i === 0 ? <th key={i} className="py-1 text-left font-normal">{v}</th> : <td key={i} className="text-center">{v}</td>)}</tr>)}</tbody></table></div>
    <p className="text-xs">※東京Vの全体パス514と後半297は画像の反射により暫定。枠内、パス、オフサイドなどはJリーグ公式と集計が異なる。</p>
    <p>DAZN基準のxGはG大阪0.66／東京V 1.27。ボール奪取は66／71回、平均位置31.5／35.4m。位置別割合はアタッキングサード8／6%、ミドル29／39%、ディフェンシブ63／55%。これだけでプレスの強度や成功率は断定できない。</p>
      </div>
    </details>
    <details id="gamba-rankings" className="scroll-mt-4 border border-border bg-surface p-3">
      <summary className="cursor-pointer font-bold text-deep-green">DAZN選手別ランキング（走行距離・スプリントなど）</summary>
      <div className="mt-4 space-y-4">    <h4 className="font-bold">選手別ランキング（DAZN）</h4>
    {rankings.map(([label, values]) => <p key={label}><span className="font-bold">{label}：</span>{values}</p>)}
      </div>
    </details>
    <Link href="/matches/sched-gamba-j1/preview" className="inline-block font-bold text-deep-green underline">試合前プレビュー保存版を見る →</Link>
  </section>;
}

export function GambaResultPage({ match }: { match: Match }) {
  return <div className="space-y-5 pb-4">
    <div className="flex items-center justify-between">
      <Link href="/top" className="text-[13px] font-bold text-deep-green">← 戻る</Link>
      <h1 className="text-[15px] font-bold text-text-primary">試合終了</h1><span className="w-8" />
    </div>
    <GambaContents />
    <section id="gamba-score" className="scroll-mt-4">
      {match.fixtureMeta && <div className="mb-3"><FixtureMetaLine meta={match.fixtureMeta} /></div>}
      <MatchScoreboard match={match} />
      <p className="mt-2 text-center text-xs tabular-nums text-text-secondary">前半 1–0 ／ 後半 0–0</p>
      <p className="mt-2 text-center text-sm">23&apos; デニス ヒュメット（ガンバ大阪）</p>
    </section>
    <GambaResultReview />
    <GambaFormationReview />
    <details id="gamba-strategies" className="scroll-mt-4 border border-border bg-surface p-3">
      <summary className="cursor-pointer text-sm font-bold text-deep-green">軍師の三策 答え合わせ（×・△・×）</summary>
      <div className="mt-4"><StrategyList strategies={match.strategies} showResult title="軍師の三策 答え合わせ" /></div>
    </details>
    <details id="gamba-record" className="scroll-mt-4 border border-border bg-surface p-3">
      <summary className="cursor-pointer text-sm font-bold text-deep-green">試合記録・先発とベンチ（警告・交代・公式スタッツ）</summary>
      <div className="mt-4"><MatchRecord homeTeamName={match.homeTeam.name} awayTeamName={match.awayTeam.name}
        goals={match.goals} cards={match.cards} substitutions={match.substitutions} matchStats={match.matchStats}
        officialRecord={match.officialRecord} actualLineups={match.actualLineups} /></div>
    </details>
    <details className="border border-border bg-surface p-4">
      <summary className="cursor-pointer text-[13px] font-bold text-text-primary">補助情報を見る</summary>
      <div className="mt-4 space-y-4">
        <div><h3 className="text-[13px] font-bold text-text-primary">注目ポイント</h3><ul className="mt-1 list-disc space-y-0.5 pl-4">{match.focusPoints.map(p => <li key={p} className="text-[13px] text-text-primary">{p}</li>)}</ul></div>
        <div><h3 className="text-[13px] font-bold text-text-primary">東京ヴェルディの特徴</h3><p className="mt-1 text-[13px] text-text-primary">攻撃：{match.verdyProfile.characteristics.attack}</p><p className="mt-1 text-[13px] text-text-primary">守備：{match.verdyProfile.characteristics.defense}</p></div>
        <div><h3 className="text-[13px] font-bold text-text-primary">相手の特徴</h3><p className="mt-1 text-[13px] text-text-primary">攻撃：{match.opponentProfile.characteristics.attack}</p><p className="mt-1 text-[13px] text-text-primary">守備：{match.opponentProfile.characteristics.defense}</p></div>
      </div>
    </details>
  </div>;
}
