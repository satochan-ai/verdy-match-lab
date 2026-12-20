import type { OpponentRecentMatch } from "@/types/domain";

export type MatchCategory = "top" | "u21" | "beleza";
export type FixtureStatus = "scheduled" | "live" | "half_time" | "finished" | "postponed" | "cancelled" | "abandoned";
export type KickoffStatus = "confirmed" | "tbd" | "date_range";
export type FixtureScore = { home: number; away: number };
export type CommonFixture = {
  id: string;
  category: MatchCategory;
  teamName: string;
  opponentName: string;
  competition: { name: string; round?: string };
  kickoffAt?: string;
  /** 開始時刻が未発表で日付のみ確定している場合のJST日付。 */
  kickoffDate?: string;
  kickoffStatus: KickoffStatus;
  dateLabel?: string;
  venue?: string;
  isHome: boolean;
  /** �ΐ폇�͈ێ����AHOME/AWAY�̕\���������ȗ�����B */
  hideHomeAwayLabel?: boolean;
  status: FixtureStatus;
  score?: FixtureScore;
  detailMatchId?: string;
  sourceUrl?: string;
  broadcast?: string;
  opponentRecentMatches?: OpponentRecentMatch[];
};
