import { KyotoBroadcastData } from "@/components/match/KyotoBroadcastData";
import Link from "next/link";
import { FormationPhasePicker } from "@/components/match/FormationPhasePicker";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { kyotoFormationPhases, kyotoResult } from "@/lib/mock/top-kyoto-result";

export function KyotoFormationReview() {
  return <section aria-label="京都戦のフォーメーション変化" className="space-y-3">
    <SectionHeader title="フォーメーションの変化" eyebrow="FORMATION" />
    <p className="text-xs text-text-secondary">配置は本人の観戦記録による分析です。両チームとも攻撃方向を上に、各行はチームから見た左から右に表示。東京Vは試合を通じて4-4-2。京都は88分にアピアタウィア久に代わり尹星俊が右CBに入った。79分の図には88分の交代を含めていません。</p>
    <FormationPhasePicker team={kyotoResult.homeTeam} phases={kyotoFormationPhases.home} showPlayerCount />
    <FormationPhasePicker team={kyotoResult.awayTeam} phases={kyotoFormationPhases.away} showPlayerCount />
  </section>;
}

export function KyotoResultReview() {
  return <section aria-label="京都戦レビュー" className="space-y-4 text-sm leading-relaxed">
    <SectionHeader title="一美の決勝点で京都に勝利" eyebrow="MATCH REVIEW" />
    <p>50分、左サイドの溝口のクロスを一美が合わせて先制。前半0–0から1点を守り切った。</p>
    <h3 className="font-bold">勝利に向けた4条件</h3>
    <ul className="list-disc space-y-1 pl-5">
      <li>先制点：達成。50分に先制。</li><li>失点1以下：達成。京都を無得点に抑えた。</li>
      <li>決定機の増加：一部達成。Football LABのxGは東京V 0.886で、京都の0.813を上回った。東京Vは直前4試合（清水0.346・名古屋0.371・水戸0.409・町田0.654、いずれも0.7未満）から改善し、直近5試合で最も高かった。一方、事前に置いた1.0前後という目安の1.0には届かなかった。目安は勝利の絶対条件ではない。シュート8–8、枠内1–0（東京Vの1本が決勝点）、チャンスクリエイト11–6。</li>
      <li>75分以降の無失点：達成。</li>
    </ul>
    <h3 className="font-bold">予想と実際の先発</h3>
    <p>予想の11人中10人が先発。松橋に代わり白井が入り、熊取谷は左MF、予想で左MFだった福田は右MF。染野はベンチ入りし66分に出場した。</p>
    <p>DAZN放送データでは福田の走行距離12.2km、スプリント18回はいずれも両チーム最多。水戸戦の観戦評価と京都戦の実測は別の情報で、走行量だけで右MFへの適性は判断できない。</p>
    <h3 className="font-bold">Football LABの数値</h3>
    <p>京都戦のxGは東京V 0.886・京都 0.813。被xGはそれぞれ0.813・0.886です。</p>
    <p>東京Vの総移動距離は117.226kmで、試合前の直近5試合平均116.88kmと同水準。スプリント116回は直近平均112.2回を上回ったが、試合前のシーズン平均123.8回には届かなかった。</p>
    <p>京都は総移動距離112.059kmで試合前の直近5試合平均115.94kmを約3.88km下回り、スプリント137回は直近平均125.8回を上回った。距離は短かった一方でスプリントは多く、「タイ遠征の疲労で走行量が落ちる」という単純な仮説をこの結果だけでは支持できない。疲労の有無もこの数値だけでは判断できない。</p>
    <p className="text-xs text-text-secondary">出典：<a className="underline" href="https://www.football-lab.jp/tk-v/report?date=05&amp;month=12&amp;year=2026" target="_blank" rel="noopener noreferrer">Football LAB 京都戦マッチレポート</a>。距離・スプリントは同じFootball LAB基準。比較の平均は試合前プレビュー時点の値です。</p>
    <h3 className="font-bold">試合スタッツ補足</h3>
    <p>Jリーグ公式アプリ、東京V–京都：タッチ814–729、パス410–388、スルーパス17–8、クロス14–12、チャンスクリエイト11–6、アタッキングサードプレー249–173、クリア39–22、タックル17–25、ブロック27–17、こぼれ球奪取26–38、ドリブル11–6、1対1勝利19–20。試合記録欄の走行距離・スプリントはJリーグ公式値で、Football LABの系列とは別集計。</p>
    <KyotoBroadcastData />
    <Link href="/matches/sched-kyoto/preview" className="inline-block font-bold text-deep-green underline">試合前プレビュー保存版を見る →</Link>
  </section>;
}
