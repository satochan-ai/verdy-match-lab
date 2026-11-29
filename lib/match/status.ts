import type { MatchStatus } from "@/types/domain";

/**
 * 予定キックオフ時刻からLIVEとして扱う上限（分）。
 * 90分＋ハーフタイム＋アディショナルタイム等の余裕を見込んだ値。
 * 延長戦・PK戦で超える場合があるため、超過後も"finished"にはせず"result_pending"に留める。
 */
export const LIVE_WINDOW_MINUTES = 150;

/**
 * 画面表示用のstatus。元データのMatchStatusに、表示専用の中間状態"result_pending"
 * （結果確認中）を加えたもの。"result_pending"は元データへ保存する値ではない。
 */
export type DisplayMatchStatus = MatchStatus | "result_pending";

/**
 * 表示用のstatusを解決する。元データのstatusが"scheduled"の場合のみ、kickoffAtとの比較で
 * 次のように解決する。
 *   - キックオフ前                              … "scheduled"
 *   - キックオフ〜LIVE_WINDOW_MINUTES分以内     … "live"（キックオフ後の自動リロードでLIVE画面へ入れるため）
 *   - それ以降（公式結果が未登録のまま）         … "result_pending"（結果確認中）
 *
 * 重要：時間経過だけを理由に"finished"へ自動遷移することは絶対にしない。
 * 試合は延長戦・PK戦・中断・遅延等があり、kickoffAtからの経過時間だけでは試合終了を
 * 判定できない。実際の試合終了は必ず元データへ明示的に status: "finished"
 * （および score・goals・stats等）を登録した場合のみ成立する。
 * "result_pending"は「LIVEではないが、結果もまだ登録されていない」ことを示すだけで、
 * スコアや勝敗を表示する根拠にはしない。
 *
 * live/half_time/finishedなど明示statusはそのまま優先する（元データを尊重）。
 */
export function resolveMatchStatus(
  match: { status: MatchStatus; kickoffAt: string },
  now: Date,
): DisplayMatchStatus {
  if (match.status !== "scheduled") {
    return match.status;
  }

  // kickoffAtはISO8601＋タイムゾーンオフセット（例："2026-09-02T19:00:00+09:00"）で
  // 保持されており、Date化すると絶対時刻になるため、JSTを二重加算せずそのまま差分を取る。
  const elapsedMs = now.getTime() - new Date(match.kickoffAt).getTime();

  if (elapsedMs < 0) {
    return "scheduled";
  }
  if (elapsedMs <= LIVE_WINDOW_MINUTES * 60 * 1000) {
    return "live";
  }
  return "result_pending";
}
