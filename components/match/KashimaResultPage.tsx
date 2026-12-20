import Link from "next/link";
import { KashimaContents } from "@/components/match/KashimaContents";
import { MatchScoreboard } from "@/components/match/MatchScoreboard";
import { MatchRecord } from "@/components/match/MatchRecord";
import { StrategyList } from "@/components/match/StrategyList";
import { FixtureMetaLine } from "@/components/match/FixtureMetaLine";
import { FormationPhasePicker } from "@/components/match/FormationPhasePicker";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { kashimaFormationPhases } from "@/lib/mock/top-kashima-result";
import type { Match } from "@/types/domain";

const stats = [["シュート", "19", "8"], ["枠内シュート", "9", "2"], ["支配率", "59%", "41%"], ["パス成功率", "81%", "72%"], ["走行距離", "117.5km", "121.9km"], ["スプリント", "130", "145"], ["オフサイド", "2", "2"], ["CK", "10", "4"], ["FK", "16", "8"], ["警告", "0", "2"], ["退場", "0", "0"]];

export function KashimaResultPage({ match }: { match: Match }) {
  return <div className="space-y-5 pb-4">
    <div className="flex items-center justify-between"><Link href="/top" className="text-[13px] font-bold text-deep-green">← 戻る</Link><h1 className="text-[15px] font-bold">試合終了</h1><span className="w-8" /></div>
    <KashimaContents />
    <section id="kashima-score" className="scroll-mt-4">{match.fixtureMeta && <div className="mb-3"><FixtureMetaLine meta={match.fixtureMeta} /></div>}<MatchScoreboard match={match} /><p className="mt-2 text-center text-xs">前半 2–0 ／ 後半 0–1</p><p className="mt-2 text-center text-sm">20&apos; レオ セアラ（鹿島） ／ 38&apos; 松村 優太（鹿島） ／ 65&apos; オウンゴール（東京V）</p></section>
    <section id="kashima-review" className="space-y-3 scroll-mt-4 text-sm leading-relaxed"><SectionHeader title="前半の2失点が重く、後半に持ち直しても届かなかった" eyebrow="MATCH REVIEW" /><p>前半のシュートは鹿島11本、東京V1本。東京Vは後半に交代を重ね、65分のオウンゴールで1点差に迫ったが、2–1で敗れた。第20節終了時点で18位・勝点18。</p><h3 className="font-bold">KEYS TO VICTORY：3達成・2未達・1確認中</h3><ol className="list-decimal space-y-1 pl-5"><li>最初の15分を無失点：達成。失点は20分。</li><li>先制点を取る：未達。</li><li>Football LABのxGが0.714を超える：確認中。詳細データ未掲載のためPhase 2待ち。</li><li>失点を1以下：未達。2失点。</li><li>セットプレーで失点しない：達成。</li><li>75分以降に失点しない：達成。</li></ol></section>
    <section id="kashima-formation" className="space-y-3 scroll-mt-4" aria-label="鹿島戦のフォーメーション変化"><SectionHeader title="フォーメーションの変化" eyebrow="FORMATION" /><p className="text-xs text-text-secondary">配置は本人の現地観戦情報。攻撃方向は上、各行はチーム視点の左から右。同時交代はまとめ、同位置交代として表示。</p><FormationPhasePicker team={match.awayTeam} phases={kashimaFormationPhases.away} showPlayerCount /><FormationPhasePicker team={match.homeTeam} phases={kashimaFormationPhases.home} showPlayerCount /></section>
    <details id="kashima-analysis" className="scroll-mt-4 border border-border bg-surface p-3"><summary className="cursor-pointer text-sm font-bold text-deep-green">レビュー詳細（前半の失点・後半の交代・予想比較）</summary><div className="mt-4 space-y-3 text-sm leading-relaxed"><p>前半は柴崎の配球、レオ セアラの高さと松村のスピードに対応し切れず、20分と38分に失点。仲山も2分に警告を受けた。</p><p>後半は藤本、一美、白井の投入後に1点を返した。後半のシュートは全体から前半を引くと鹿島8本、東京V7本。試合全体の走行距離とスプリントは東京Vが上回ったが、前半の2失点が重かった。数字だけで疲労や交代の因果は断定できない。</p><p>溝口に代わって左サイドを担ったのは新井。2失点は柴崎のクロスと中央のこぼれ球から生まれた。</p><p>東京Vの予想先発11人のうち7人が一致。佐古、仲山、染野、平尾が予想と異なり先発し、白井と一美は56分から出場。藤本も56分から出場した。熊取谷と齋藤は出場なし。鹿島は鈴木優磨がメンバー外で吉田が先発。柴崎とヤン マテウスも先発し、エウベルはベンチ。予想の関川と津久井に代わり元砂と広瀬が先発した。</p><p>次戦は2027年2月14日14:00、ホームの浦和戦（ＭＵＦＧスタジアム）。</p><Link className="font-bold text-deep-green underline" href="/matches/sched-kashima-away/preview">試合前プレビュー保存版を見る →</Link></div></details>
    <details id="kashima-stats" className="scroll-mt-4 border border-border bg-surface p-3"><summary className="cursor-pointer text-sm font-bold text-deep-green">公式スタッツ（シュート19対8、走行距離117.5対121.9km）</summary><div className="mt-4 overflow-x-auto"><table className="w-full text-sm tabular-nums"><thead><tr><th className="text-left">項目</th><th>鹿島</th><th>東京V</th></tr></thead><tbody>{stats.map(([label, home, away]) => <tr key={label} className="border-b border-border"><th className="py-1 text-left font-normal">{label}</th><td className="text-center">{home}</td><td className="text-center">{away}</td></tr>)}</tbody></table><p className="mt-2 text-xs">前半のシュート11対1、枠内5対0。出典：<a className="underline" href="https://www.jleague.jp/match/j1/2026/121901/">Jリーグ公式</a>。</p></div></details>
    <details id="kashima-strategies" className="scroll-mt-4 border border-border bg-surface p-3"><summary className="cursor-pointer text-sm font-bold text-deep-green">軍師の三策 答え合わせ（×・×・△）</summary><div className="mt-4"><StrategyList strategies={match.strategies} showResult title="軍師の三策 答え合わせ" /></div></details>
    <details id="kashima-record" className="scroll-mt-4 border border-border bg-surface p-3"><summary className="cursor-pointer text-sm font-bold text-deep-green">試合記録・先発とベンチ（警告・交代・公式記録）</summary><div className="mt-4"><MatchRecord homeTeamName={match.homeTeam.name} awayTeamName={match.awayTeam.name} goals={match.goals} cards={match.cards} substitutions={match.substitutions} matchStats={match.matchStats} officialRecord={match.officialRecord} actualLineups={match.actualLineups} /></div></details>
  </div>;
}
