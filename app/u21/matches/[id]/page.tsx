import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCategoryDetailHref } from "@/lib/data/category-match-details";
import { ResultPendingNotice } from "@/components/match/ResultPendingNotice";
import {
  u21Match,
  u21HomeOfficialLineup,
  u21AwayOfficialLineup,
  u21OfficialRecord,
  u21Goals,
  u21Cards,
  u21Substitutions,
  u21Match1,
  u21Match1HomeOfficialLineup,
  u21Match1AwayOfficialLineup,
  u21Match1OfficialRecord,
  u21Match1Goals,
  u21Match1Cards,
  u21Match1Substitutions,
  u21ShimizuMatch,
  u21ShimizuHomeOfficialLineup,
  u21ShimizuAwayOfficialLineup,
  u21ShimizuPredictedFormationOptions,
  u21ShimizuOfficialRecord,
  u21ShimizuGoals,
  u21ShimizuSubstitutions,
  u21KawasakiMatch,
  u21KawasakiHomeOfficialLineup,
  u21KawasakiAwayOfficialLineup,
  u21KawasakiGoals,
  u21KawasakiCards,
  u21KawasakiSubstitutions,
  u21KawasakiOfficialRecord,
} from "@/lib/mock/u21";
import { resolveMatchStatus } from "@/lib/match/status";
import { u21IwataMatch, u21IwataHomeOfficialLineup, u21IwataAwayOfficialLineup, u21IwataGoals, u21IwataCards, u21IwataSubstitutions, u21IwataOfficialRecord } from "@/lib/mock/u21-iwata-result";
import { U21LiveSection } from "@/components/match/U21LiveSection";
import { U21OfficialLineups } from "@/components/match/U21OfficialLineups";
import { U21FormationPhases } from "@/components/match/U21FormationPhases";
import { MatchRecord } from "@/components/match/MatchRecord";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FormationPitch } from "@/components/match/PredictedFormation";
import { u21NagoyaMatch, u21NagoyaHomeOfficialLineup, u21NagoyaAwayOfficialLineup, u21NagoyaGoals, u21NagoyaCards, u21NagoyaSubstitutions, u21NagoyaOfficialRecord } from "@/lib/mock/u21-nagoya-result";
import { U21NagoyaReport } from "@/components/match/U21NagoyaReport";

import {
  u21GambaMatch,
  u21GambaHomeOfficialLineup,
  u21GambaAwayOfficialLineup,
  u21GambaGoals,
  u21GambaCards,
  u21GambaSubstitutions,
  u21GambaOfficialRecord,
  u21GambaReport,
} from "@/lib/mock/u21-gamba-result";

import {
  u21KobeMatch,
  u21KobeHomeOfficialLineup,
  u21KobeAwayOfficialLineup,
  u21KobeGoals,
  u21KobeCards,
  u21KobeSubstitutions,
  u21KobeOfficialRecord,
  u21KobeReport,
} from "@/lib/mock/u21-kobe-result";
import { u21NagasakiMatch, u21NagasakiHomeOfficialLineup, u21NagasakiAwayOfficialLineup, u21NagasakiGoals, u21NagasakiCards, u21NagasakiSubstitutions, u21NagasakiOfficialRecord, u21NagasakiReport } from "@/lib/mock/u21-nagasaki-result";
import { u21OkayamaMatch, u21OkayamaHomeOfficialLineup, u21OkayamaAwayOfficialLineup, u21OkayamaGoals, u21OkayamaCards, u21OkayamaSubstitutions, u21OkayamaOfficialRecord, u21OkayamaReport } from "@/lib/mock/u21-okayama-result";
import { U21MatchReport } from "@/components/match/U21MatchReport";

/**
 * U-21の公式メンバー・試合記録の個別試合詳細。
 * カテゴリートップ（/u21）から LAST MATCH の導線で到達する。
 * PRE/LIVE判定は kickoffAt と現在時刻の比較（resolveMatchStatus）に依存するため、
 * 静的prerenderにしない。
 */
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "U-21 試合詳細 | Verdy Match Lab",
  description: "東京ヴェルディU-21の試合結果・記録。",
};

export default async function U21MatchDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  // 公式データを登録済みのIDのみ詳細を表示し、該当しないIDは404にする
  // （TOP TEAMの /matches/[id] とはデータ構造が別のため共通化しない）。
  if (!getCategoryDetailHref("u21", id)) {
    notFound();
  }

  const isOkayama = id === u21OkayamaMatch.id;
  const isShimizu = id === u21ShimizuMatch.id;
  const isFctokyo = id === u21Match1.id;
  const isKawasaki = id === u21KawasakiMatch.id;
  const isIwata = id === u21IwataMatch.id;
  const isNagoya = id === u21NagoyaMatch.id;
  const isGamba = id === u21GambaMatch.id;
  const isNagasaki = id === u21NagasakiMatch.id;
  const isKobe = id === u21KobeMatch.id;
  const wrapTeamNames = isOkayama || isNagoya || isGamba || isKobe || isNagasaki;
  const match = isOkayama ? u21OkayamaMatch : isNagasaki ? u21NagasakiMatch : isKobe ? u21KobeMatch : isGamba ? u21GambaMatch : isNagoya ? u21NagoyaMatch : isIwata ? u21IwataMatch : isKawasaki ? u21KawasakiMatch : isShimizu ? u21ShimizuMatch : isFctokyo ? u21Match1 : u21Match;
  const homeLineup = isOkayama ? u21OkayamaHomeOfficialLineup : isNagasaki ? u21NagasakiHomeOfficialLineup : isKobe ? u21KobeHomeOfficialLineup : isGamba ? u21GambaHomeOfficialLineup : isNagoya ? u21NagoyaHomeOfficialLineup : isIwata ? u21IwataHomeOfficialLineup : isKawasaki ? u21KawasakiHomeOfficialLineup : isShimizu ? u21ShimizuHomeOfficialLineup : isFctokyo ? u21Match1HomeOfficialLineup : u21HomeOfficialLineup;
  const awayLineup = isOkayama ? u21OkayamaAwayOfficialLineup : isNagasaki ? u21NagasakiAwayOfficialLineup : isKobe ? u21KobeAwayOfficialLineup : isGamba ? u21GambaAwayOfficialLineup : isNagoya ? u21NagoyaAwayOfficialLineup : isIwata ? u21IwataAwayOfficialLineup : isKawasaki ? u21KawasakiAwayOfficialLineup : isShimizu ? u21ShimizuAwayOfficialLineup : isFctokyo ? u21Match1AwayOfficialLineup : u21AwayOfficialLineup;
  const goals = isOkayama ? u21OkayamaGoals : isNagasaki ? u21NagasakiGoals : isKobe ? u21KobeGoals : isGamba ? u21GambaGoals : isNagoya ? u21NagoyaGoals : isIwata ? u21IwataGoals : isKawasaki ? u21KawasakiGoals : isFctokyo ? u21Match1Goals : isShimizu ? u21ShimizuGoals : u21Goals;
  const cards = isOkayama ? u21OkayamaCards : isNagasaki ? u21NagasakiCards : isKobe ? u21KobeCards : isGamba ? u21GambaCards : isNagoya ? u21NagoyaCards : isIwata ? u21IwataCards : isKawasaki ? u21KawasakiCards : isFctokyo ? u21Match1Cards : isShimizu ? [] : u21Cards;
  const substitutions = isOkayama ? u21OkayamaSubstitutions : isNagasaki ? u21NagasakiSubstitutions : isKobe ? u21KobeSubstitutions : isGamba ? u21GambaSubstitutions : isNagoya ? u21NagoyaSubstitutions : isIwata ? u21IwataSubstitutions : isKawasaki ? u21KawasakiSubstitutions : isFctokyo ? u21Match1Substitutions : isShimizu ? u21ShimizuSubstitutions : u21Substitutions;
  const officialRecord = isOkayama ? u21OkayamaOfficialRecord : isNagasaki ? u21NagasakiOfficialRecord : isKobe ? u21KobeOfficialRecord : isGamba ? u21GambaOfficialRecord : isNagoya ? u21NagoyaOfficialRecord : isIwata ? u21IwataOfficialRecord : isKawasaki ? u21KawasakiOfficialRecord : isFctokyo ? u21Match1OfficialRecord : isShimizu ? u21ShimizuOfficialRecord : u21OfficialRecord;

  const displayStatus = resolveMatchStatus(match, new Date());
  const statusLabel = {
    scheduled: "試合前",
    live: "LIVE",
    half_time: "ハーフタイム",
    finished: "試合終了",
    result_pending: "結果確認中",
  }[displayStatus];
  const isFinished = displayStatus === "finished" && match.homeScore !== undefined && match.awayScore !== undefined;
  // 勝敗はヴェルディ視点（isVerdyHome）で判定する。ホーム/アウェイの得点をヴェルディ視点の
  // スコアと取り違えない（AWAY開催時にHOME得点をヴェルディの得点と誤認しないため）。
  const verdyScore = isFinished ? (match.isVerdyHome ? match.homeScore! : match.awayScore!) : undefined;
  const opponentScore = isFinished ? (match.isVerdyHome ? match.awayScore! : match.homeScore!) : undefined;
  const resultLabel =
    isFinished && verdyScore === opponentScore
      ? "draw"
      : isFinished && verdyScore! > opponentScore!
      ? "win"
      : "loss";

  return (
    <div className="space-y-8 pb-4">
      <div className="flex items-center justify-between">
        <Link href="/u21" className="text-[13px] font-bold text-deep-green">
          ← 戻る
        </Link>
        <h1 className="text-[15px] font-bold text-text-primary">{statusLabel}</h1>
        <span className="w-8" />
      </div>

      <section className="border-y-2 border-fusion-black bg-surface-tint px-4 py-5 lg:px-8 lg:py-7">
        <p className="text-[11px] font-bold tracking-[0.2em] text-pioneer-gold-deep lg:text-[12px]">
          {match.competition}
        </p>

        {isFinished && (
          <div className="mt-2 flex justify-center">
            <StatusBadge variant={resultLabel} label={resultLabel.toUpperCase()} />
          </div>
        )}

        <div className="mt-3 grid grid-cols-[1fr_auto_1fr] items-center gap-2 lg:mt-5 lg:gap-6">
          <div className="min-w-0 text-right">
            <p className={`${wrapTeamNames ? "break-words" : "truncate"} text-[14px] font-extrabold leading-[1.15] text-text-primary lg:text-[24px]`}>
              {match.homeTeamName}
            </p>
            <p className="mt-0.5 text-[10px] font-bold tracking-wide text-text-secondary lg:text-[11px]">
              HOME
            </p>
          </div>
          {isFinished ? (
            <p className="tabular-nums text-[26px] font-extrabold leading-none text-text-primary lg:text-[38px]">
              {match.homeScore} - {match.awayScore}
            </p>
          ) : (
            <div className="px-1.5 text-[13px] font-extrabold text-fusion-black lg:px-4 lg:text-[18px]">
              VS
            </div>
          )}
          <div className="min-w-0 text-left">
            <p className={`${wrapTeamNames ? "break-words" : "truncate"} text-[14px] font-extrabold leading-[1.15] text-text-primary lg:text-[24px]`}>
              {match.awayTeamName}
            </p>
            <p className="mt-0.5 text-[10px] font-bold tracking-wide text-text-secondary lg:text-[11px]">
              AWAY
            </p>
          </div>
        </div>

        {isFinished && goals.length > 0 && (
          <ul className="mt-3 flex flex-wrap justify-center gap-x-3 gap-y-1 border-t border-border pt-3 text-[12px] text-text-secondary">
            {goals.map((goal) => (
              <li key={`${goal.minute}-${goal.scorer}`} className="tabular-nums">
                {goal.minute} <span className="text-text-primary">{goal.scorer}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-4 flex flex-col items-center gap-1 border-t border-border pt-3 text-center lg:mt-6 lg:flex-row lg:items-baseline lg:justify-between lg:border-t-0 lg:pt-0 lg:text-left">
          <p className="tabular-nums text-[15px] font-bold text-text-primary lg:text-[16px]">
            {match.kickoffLabel}{" "}
            <span className="text-[11px] font-bold text-text-secondary lg:text-[12px]">
              {isFinished ? "予定KICK OFF" : "KICK OFF"}
            </span>
          </p>
          <p className="text-[12px] text-text-secondary">{match.venue}</p>
        </div>
        {match.scheduleNote && (
          <p className="mt-3 border-t border-border pt-3 text-[11px] leading-relaxed text-text-secondary">
            {match.scheduleNote}
          </p>
        )}
      </section>

      {displayStatus === "live" && (
        <U21LiveSection
          matchId={match.id}
          homeTeamName={match.homeTeamName}
          awayTeamName={match.awayTeamName}
        />
      )}
      {displayStatus === "result_pending" && <ResultPendingNotice />}
      {displayStatus === "scheduled" && (
        <p className="text-[13px] text-text-secondary">
          キックオフ後、この画面でLIVE Scoreとメモを記録できます。
        </p>
      )}

      <U21OfficialLineups
        homeTeamName={match.homeTeamName}
        awayTeamName={match.awayTeamName}
        homeLineup={homeLineup}
        awayLineup={awayLineup}
      />

      <U21FormationPhases
        verdyTeamName={match.isVerdyHome ? match.homeTeamName : match.awayTeamName}
        opponentTeamName={match.isVerdyHome ? match.awayTeamName : match.homeTeamName}
        verdyLineup={match.isVerdyHome ? homeLineup : awayLineup}
        opponentLineup={match.isVerdyHome ? awayLineup : homeLineup}
      />

      {isShimizu && (
        <section>
          <SectionHeader title="予想フォーメーション候補" eyebrow="PREDICTED FORMATION OPTIONS" />
          <div className="space-y-6 border-y border-border bg-surface px-3 py-3 lg:grid lg:grid-cols-2 lg:gap-6 lg:space-y-0">
            {u21ShimizuPredictedFormationOptions.map((lineup, index) => (
              <div key={lineup.formation}>
                <p className="mb-2 text-[12px] font-bold text-text-secondary">
                  {index === 0 ? "第一候補" : "第二候補"}
                </p>
                <FormationPitch
                  team={{ id: "verdy-u21", name: "東京ヴェルディU-21", isVerdy: true }}
                  lineup={lineup}
                  idPrefix={`u21-predicted-${index}`}
                />
              </div>
            ))}
          </div>
          <p className="mt-2 text-[11px] leading-relaxed text-text-secondary">
            試合前の予想です。公式・実際のフォーメーションではありません。
          </p>
        </section>
      )}

      {isOkayama && <U21MatchReport report={u21OkayamaReport} />}
      {isNagoya && <U21NagoyaReport />}
      {isGamba && <U21MatchReport report={u21GambaReport} />}
      {isNagasaki && <U21MatchReport report={u21NagasakiReport} />}
      {isKobe && <U21MatchReport report={u21KobeReport} />}

      {isFinished && (
        <MatchRecord
          homeTeamName={match.homeTeamName}
          awayTeamName={match.awayTeamName}
          goals={goals}
          cards={cards}
          substitutions={substitutions}
          officialRecord={officialRecord}
        />
      )}
    </div>
  );
}
