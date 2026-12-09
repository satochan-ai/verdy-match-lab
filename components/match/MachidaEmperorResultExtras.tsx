import Link from "next/link";
import { FormationPhasePicker } from "@/components/match/FormationPhasePicker";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { machidaEmperorPhases, machidaEmperorResult } from "@/lib/mock/top-machida-emperor-result";

export function MachidaEmperorFormationReview() {
  return <section aria-label="天皇杯町田戦のフォーメーション変化" className="space-y-3">
    <SectionHeader title="フォーメーションの変化" eyebrow="FORMATION" />
    <p className="text-xs text-text-secondary">配置は本人の観戦記録による分析。各行はチーム視点の左から右。東京Vは4-4-2、町田は3-4-2-1を維持した。</p>
    <FormationPhasePicker team={machidaEmperorResult.awayTeam} phases={machidaEmperorPhases.away} showPlayerCount />
    <p className="text-xs">60分に今井は右MF、69分に中央へ移動。神田は69分にFWから右MFへ、白井がFWへ入った。</p>
    <FormationPhasePicker team={machidaEmperorResult.homeTeam} phases={machidaEmperorPhases.home} showPlayerCount />
    <p className="text-xs">HTに望月が右ストッパーから右ウイングバック、白崎が中央MF、松尾が右シャドーへ移動。HT直後の図には、その後の交代を先取りしていません。69分イェンギ→デューク、80分仙頭→西村、87分昌子→菊池はいずれも同じ位置での交代です。</p>
  </section>;
}
export function MachidaEmperorResultReview() {
  return <section aria-label="天皇杯町田戦レビュー" className="space-y-4 text-sm leading-relaxed">
    <SectionHeader title="先制も逆転を許し、ラウンド16で敗退" eyebrow="MATCH REVIEW" />
    <p>6分に松橋が先制したが、44分に白崎のヘディングで同点。後半に松尾と昌子に得点を許し、87分の神田の得点も及ばず2–3で敗れた。</p>
    <h3 className="font-bold">KEYS TO VICTORY 答え合わせ</h3>
    <ol className="list-decimal space-y-1 pl-5">
      <li>最初の15分を無失点：達成。6分に先制。</li><li>先制点：達成。松橋が6分に得点。</li>
      <li>決定機を増やす：確認中。Football LABのxGを取得後に検証する。</li><li>失点1以下：未達。3失点。</li>
      <li>セットプレー無失点：未達。66分にCKから失点。</li><li>75分以降の無失点：達成。87分の得点は東京V。</li>
    </ol>
    <h3 className="font-bold">ターンオーバーと予想スタメン</h3>
    <p>東京Vは京都戦から先発11人全員を変更。事前予想の7人変更を上回った。若い布陣で先制し2得点を奪った一方、3失点で敗れた。</p>
    <p>町田は温存予想に反し、谷・昌子・望月・キム・相馬らを先発させた。望月とキムは事前の直近3試合で各270分出場していた。HTに2人を交代し配置を変更した。</p>
    <p>予想先発の一致は東京Vが11人中5人（長沢、チョ、鈴木、齋藤、松橋）、町田が3人（谷、昌子、下田）。両チームの開始時の形は予想どおり4-4-2／3-4-2-1だった。</p>
    <h3 className="font-bold">公式記録と未確認データ</h3>
    <p>JFA公式記録のシュートは町田13本・東京V11本、CKは6本・3本。アシストの明示はなく、得点欄には付けていない。Football LABの両チームのxG・被xG・走行距離・スプリントは確認中。取得後にPhase 2で検証する。</p>
    <p>スポーツナビの審判情報はVAR・AVARとも「－」。JFA公式記録にVAR担当者の記載はない。</p>
    <p className="text-xs text-text-secondary">出典：<a className="underline" href="https://www.jfa.jp/match/emperorscup_2026/schedule_result/pdf/m77.pdf">JFA公式記録</a>、<a className="underline" href="https://soccer.yahoo.co.jp/jleague/category/emp/game/2026120905/summary?gk=10">スポーツナビ試合経過</a>、<a className="underline" href="https://web.gekisaka.jp/news/emperorscup/detail/?464857-464857-fl=">ゲキサカ試合記事</a>。配置は本人の観戦記録。</p>
    <Link href="/matches/sched-machida-emperor/preview" className="inline-block font-bold text-deep-green underline">試合前プレビュー保存版を見る →</Link>
  </section>;
}
