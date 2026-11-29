import { LIVE_WINDOW_MINUTES } from "@/lib/match/status";

/**
 * 表示用status "result_pending"（結果確認中）の案内。
 * 予定キックオフから一定時間を過ぎても公式結果が未登録の試合で表示する。
 * スコア・勝敗は表示しない（公式結果の登録だけが試合終了を成立させる）。
 */
export function ResultPendingNotice() {
  return (
    <section aria-label="結果確認中" className="border border-border bg-surface px-4 py-3">
      <p className="text-[11px] font-bold tracking-[0.16em] text-text-secondary">RESULT PENDING</p>
      <p className="mt-1 text-[14px] font-bold text-text-primary">結果確認中</p>
      <p className="mt-1 text-[12px] leading-relaxed text-text-secondary">
        予定キックオフから{LIVE_WINDOW_MINUTES}分を過ぎました。試合結果は公式記録の確認後に掲載します。
      </p>
    </section>
  );
}
