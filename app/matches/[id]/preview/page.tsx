import { KashimaPreview } from "@/components/match/KashimaPreview";
import { GambaPreview } from "@/components/match/GambaPreview";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MachidaEmperorPreview } from "@/components/match/MachidaEmperorPreview";
import { KyotoPreContent } from "@/components/match/KyotoPreContent";

export default async function MatchPreviewArchive({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (id === "sched-kashima-away") return <><Link href="/top" className="font-bold text-deep-green underline">← TOP TEAMに戻る</Link><KashimaPreview /></>;
  if (id === "sched-gamba-j1") return <><Link href="/top" className="font-bold text-deep-green underline">← TOP TEAMに戻る</Link><GambaPreview /></>;
  if (id !== "sched-kyoto" && id !== "sched-machida-emperor") notFound();
  if (id === "sched-machida-emperor") return <div className="space-y-6 pb-8"><Link href="/matches/sched-machida-emperor" className="font-bold text-deep-green underline">← 天皇杯町田戦の結果に戻る</Link><p className="text-sm">試合前プレビューの保存版です。試合結果に合わせて書き換えません。</p><MachidaEmperorPreview /></div>;
  return <div className="space-y-6 pb-8">
    <Link href="/matches/sched-kyoto" className="font-bold text-deep-green underline">← 京都戦の結果に戻る</Link>
    <p className="text-sm">試合前に公開したプレビューの保存版です。内容は試合結果に合わせて変更していません。</p>
    <KyotoPreContent />
    <Link href="/matches/sched-kyoto" className="font-bold text-deep-green underline">京都戦の結果に戻る →</Link>
  </div>;
}
