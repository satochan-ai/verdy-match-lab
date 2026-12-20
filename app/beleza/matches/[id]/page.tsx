import { omiyaEmpressMatch, omiyaEmpressTeam, omiyaEmpressGoals, omiyaEmpressCards, omiyaEmpressSubstitutions, omiyaEmpressOpponentLineup, omiyaEmpressBelezaLineup, omiyaEmpressOfficialRecord } from "@/lib/mock/beleza-omiya-empress";
import { empressCerezoMatch, empressCerezoHalfScores, empressCerezoGoals, empressCerezoCards, empressCerezoSubstitutions, empressCerezoOpponentLineup, empressCerezoBelezaLineup, empressCerezoOfficialRecord, empressCerezoStats } from "@/lib/mock/beleza-cerezo-empress";
import { chukyoMatch, chukyoTeam, chukyoHalfScores, chukyoGoals, chukyoSubstitutions, chukyoBelezaLineup, chukyoOpponentLineup, chukyoOfficialRecord, chukyoStats } from "@/lib/mock/beleza-chukyo-empress";
import type { Metadata } from "next";
import { FormationPhasePicker } from "@/components/match/FormationPhasePicker";
import {
  belezaInacLeagueMatch, belezaInacOfficialRecord, belezaInacRecordPdfUrl, belezaInacHalfScores, belezaInacGoals,
  belezaInacCards, belezaInacSubstitutions, belezaInacStats, belezaInacActualLineup, inacLeagueActualLineup,
  belezaInacFormationPhases, inacFormationPhases, belezaInacReviewTitle, belezaInacGoalNotes, belezaInacTacticalNotes,
} from "@/lib/mock/beleza-inac-league";
import {
  belezaSendaiLeagueMatch, belezaSendaiLeagueHalfScores, belezaSendaiLeagueGoals, belezaSendaiLeagueCards,
  belezaSendaiLeagueSubstitutions, belezaSendaiLeagueOfficialRecord, belezaSendaiLeagueStats,
  belezaSendaiLeagueActualLineup, sendaiLeagueActualLineup, sendaiLeagueTeam, belezaSendaiLeagueManagers,
  belezaSendaiLeagueFormation, belezaSendaiLeagueReviewTitle, belezaSendaiLeagueReview, belezaSendaiLeagueViewerNotes,
} from "@/lib/mock/beleza-sendai-league";
import {
  belezaNiigataLeagueMatch, belezaNiigataLeagueHalfScores, belezaNiigataLeagueGoals, belezaNiigataLeagueCards,
  belezaNiigataLeagueSubstitutions, belezaNiigataLeagueOfficialRecord, belezaNiigataLeagueStats,
  belezaNiigataLeagueActualLineup, niigataLeagueActualLineup, niigataLeagueTeam, belezaNiigataLeagueManagers,
  belezaNiigataLeagueFormation, belezaNiigataLeagueReviewTitle, belezaNiigataLeagueReview, belezaNiigataLeagueViewerNotes,
} from "@/lib/mock/beleza-niigata-league";
import {
  belezaStellaLeagueMatch, belezaStellaLeagueHalfScores, belezaStellaLeagueGoals, belezaStellaLeagueCards,
  belezaStellaLeagueSubstitutions, belezaStellaLeagueOfficialRecord, belezaStellaLeagueStats,
  belezaStellaLeagueActualLineup, stellaLeagueActualLineup, stellaLeagueTeam, belezaStellaLeagueManagers,
  stellaPostMatchCommentUrl, belezaStellaLeagueReviewTitle, belezaStellaLeagueReview, belezaStellaLeagueViewerNotes,
} from "@/lib/mock/beleza-stella-league";
import {
  belezaOmiyaLeagueMatch, belezaOmiyaLeagueHalfScores, belezaOmiyaLeagueGoals, belezaOmiyaLeagueCards,
  belezaOmiyaLeagueSubstitutions, belezaOmiyaLeagueOfficialRecord, belezaOmiyaLeagueStats,
  belezaOmiyaLeagueActualLineup, omiyaLeagueActualLineup, omiyaLeagueTeam, belezaOmiyaLeagueFormation,
  belezaOmiyaLeagueReviewTitle, belezaOmiyaLeagueReview, belezaOmiyaLeagueViewerNotes,
} from "@/lib/mock/beleza-omiya-league";
import {
  belezaCerezoLeagueMatch, belezaCerezoLeagueHalfScores, belezaCerezoLeagueGoals, belezaCerezoLeagueCards,
  belezaCerezoLeagueSubstitutions, belezaCerezoLeagueOfficialRecord, belezaCerezoLeagueStats,
  belezaCerezoLeagueActualLineup, cerezoLeagueActualLineup, belezaCerezoLeagueReviewTitle,
  belezaCerezoLeagueReview, belezaCerezoLeagueViewerNotes,
} from "@/lib/mock/beleza-cerezo-league";
import {
  belezaElfenLeagueMatch, belezaElfenLeagueHalfScores, belezaElfenLeagueGoals,
  belezaElfenLeagueSubstitutions, belezaElfenLeagueOfficialRecord, belezaElfenLeagueFormation,
  belezaElfenLeagueReviewTitle, belezaElfenLeagueReview,
} from "@/lib/mock/beleza-elfen-league";
import {
  belezaReginaLeagueMatch, belezaReginaLeagueHalfScores, belezaReginaLeagueGoals,
  belezaReginaLeagueCards, belezaReginaLeagueSubstitutions, belezaReginaLeagueOfficialRecord,
  belezaReginaLeagueStats, belezaReginaLeagueActualLineup, reginaLeagueActualLineup,
} from "@/lib/mock/beleza-regina-league";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCategoryDetailHref } from "@/lib/data/category-match-details";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { ResultPendingNotice } from "@/components/match/ResultPendingNotice";
import { BelezaMatchStats } from "@/components/match/BelezaMatchStats";
import { MatchRecord } from "@/components/match/MatchRecord";
import { FormationPitch } from "@/components/match/PredictedFormation";
import { BelezaOfficialLineup } from "@/components/match/BelezaOfficialLineup";
import { BelezaLiveSection } from "@/components/match/BelezaLiveSection";
import { BelezaLiveOfficialLineups } from "@/components/match/BelezaLiveOfficialLineups";
import { resolveMatchStatus } from "@/lib/match/status";
import type { MatchGoal, Team } from "@/types/domain";
import {
  belezaReginaMatch, belezaReginaHalfScores, belezaReginaGoals, belezaReginaSubstitutions, belezaReginaOfficialRecord, belezaReginaActualLineup, reginaActualLineup, reginaTeam, belezaReginaStats, belezaReginaReview,
  belezaTeam,
  cerezoOsakaYanmarTeam,
  acNaganoTeam,
  inacKobeTeam,
  urawaTeam,
  jefChibaLadiesTeam,
  belezaMatch,
  belezaHalfScores,
  belezaGoals,
  belezaCards,
  belezaSubstitutions,
  belezaOfficialRecord,
  belezaOfficialSourceLabel,
  belezaMatchStats,
  belezaActualLineup,
  belezaActualFormation,
  inacKobeActualLineup,
  belezaPostMatchSummary,
  belezaMatch1,
  belezaMatch1HalfScores,
  belezaMatch1Goals,
  belezaMatch1OfficialRecord,
  belezaMatch1Cards,
  belezaMatch1Substitutions,
  belezaMatch1Stats,
  belezaMatch1OfficialLineup,
  belezaMatch1OfficialBench,
  jefChibaLadiesOfficialLineup,
  jefChibaLadiesOfficialBench,
  belezaMatch2,
  belezaMatch2HalfScores,
  belezaMatch2Goals,
  belezaMatch2OfficialRecord,
  belezaMatch2Cards,
  belezaMatch2Substitutions,
  belezaMatch2Stats,
  belezaMatch2ActualLineup,
  belezaMatch2ActualFormation,
  acNaganoActualLineup,
  acNaganoActualFormation,
  belezaMatch2PostMatchSummary,
  belezaMatch3,
  belezaMatch3HalfScores,
  belezaMatch3Goals,
  belezaMatch3OfficialRecord,
  belezaMatch3Cards,
  belezaMatch3Substitutions,
  belezaMatch3Stats,
  belezaMatch3ActualLineup,
  belezaMatch3ActualFormation,
  urawaActualLineup,
  urawaActualFormation,
  belezaMatch3PostMatchSummary,
  elfenTeam,
  belezaElfenMatch,
  belezaElfenActualLineup,
  belezaElfenActualFormation,
  elfenActualLineup,
  belezaElfenHalfScores,
  belezaElfenGoals,
  belezaElfenCards,
  belezaElfenSubstitutions,
  belezaElfenStats,
  belezaElfenOfficialRecord,
  belezaMatch4,
  belezaMatch4HalfScores,
  belezaMatch4Goals,
  belezaMatch4OfficialRecord,
  belezaMatch4Cards,
  belezaMatch4Substitutions,
  belezaMatch4Stats,
  belezaMatch4ActualLineup,
  belezaMatch5,
  belezaMatch5HalfScores,
  belezaMatch5Goals,
  belezaMatch5OfficialRecord,
  belezaMatch5Cards,
  belezaMatch5Substitutions,
  belezaMatch5Stats,
  belezaMatch5ActualLineup,
  belezaUrawaCupMatch,
  belezaUrawaCupActualLineup,
  urawaCupActualLineup,
  belezaUrawaCupOfficialRecord,
  belezaUrawaCupHalfScores,
  belezaUrawaCupGoals,
  belezaUrawaCupSubstitutions,
} from "@/lib/mock/beleza";

/**
 * BELEZAの個別試合詳細。現在表示中の1試合（belezaMatch）に加え、
 * 過去3試合（beleza-match-1／2／3）も既存route/既存データのまま個別に描画する
 * （新規route・schema変更なし。過去試合の未確認項目は推測で埋めない）。
 * PRE/LIVE判定は kickoffAt と現在時刻の比較（resolveMatchStatus）に依存するため、
 * U-21ページと同じ理由で静的prerenderにしない。
 */
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "ベレーザ 試合詳細 | Verdy Match Lab",
  description: "日テレ・東京ヴェルディベレーザの試合結果・記録。",
};

export default async function BelezaMatchDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (!getCategoryDetailHref("beleza", id)) notFound();

  if (id === omiyaEmpressMatch.id) return <BelezaEmpressOmiyaDetail />;
  if (id === empressCerezoMatch.id) return <BelezaEmpressCerezoDetail />;
  if (id === chukyoMatch.id) return <BelezaChukyoDetail />;
  if (id === belezaInacLeagueMatch.id) return <BelezaInacLeagueDetail />;
  if (id === belezaSendaiLeagueMatch.id) return <BelezaSendaiLeagueDetail />;
  if (id === belezaNiigataLeagueMatch.id) return <BelezaNiigataLeagueDetail />;
  if (id === belezaStellaLeagueMatch.id) return <BelezaStellaLeagueDetail />;
  if (id === belezaOmiyaLeagueMatch.id) return <BelezaOmiyaLeagueDetail />;
  if (id === belezaCerezoLeagueMatch.id) return <BelezaCerezoLeagueDetail />;
  if (id === belezaElfenLeagueMatch.id) return <BelezaElfenLeagueDetail />;
  if (id === belezaReginaLeagueMatch.id) return <BelezaReginaLeagueDetail />;

  if (id === belezaReginaMatch.id) return <BelezaReginaDetail />;

  if (id === belezaUrawaCupMatch.id) {
    return <BelezaUrawaCupDetail />;
  }

  if (id === belezaMatch1.id) {
    return <BelezaMatch1Detail />;
  }
  if (id === belezaMatch2.id) {
    return <BelezaMatch2Detail />;
  }
  if (id === belezaMatch3.id) {
    return <BelezaMatch3Detail />;
  }
  if (id === belezaElfenMatch.id) {
    return <BelezaElfenDetail />;
  }
  if (id === belezaMatch4.id) {
    return <BelezaMatch4Detail />;
  }
  if (id === belezaMatch5.id) {
    return <BelezaMatch5Detail />;
  }

  // 上記いずれにも該当しないIDは404にする（TOP TEAMの /matches/[id] とはデータ構造が
  // 別のため共通化しない）。
  if (id !== belezaMatch.id) {
    notFound();
  }

  const displayStatus = resolveMatchStatus(belezaMatch, new Date());
  const isFinished = displayStatus === "finished";
  const isLive = displayStatus === "live";
  const isResultPending = displayStatus === "result_pending";
  const isScheduled = displayStatus === "scheduled";
  const belezaScore = belezaMatch.isBelezaHome ? belezaMatch.homeScore : belezaMatch.awayScore;
  const opponentScore = belezaMatch.isBelezaHome ? belezaMatch.awayScore : belezaMatch.homeScore;
  const resultLabel =
    belezaScore === opponentScore ? "draw" : belezaScore > opponentScore ? "win" : "loss";

  return (
    <div className="space-y-8 pb-4">
      <div className="flex items-center justify-between">
        <Link href="/beleza" className="text-[13px] font-bold text-deep-green">
          ← 戻る
        </Link>
        <h1 className="text-[15px] font-bold text-text-primary">
          {isFinished ? "試合終了" : isLive ? "LIVE" : isResultPending ? "結果確認中" : "BELEZA MATCH PREVIEW"}
        </h1>
        <span className="w-8" />
      </div>

      <section className="border-y-2 border-fusion-black bg-surface-tint px-4 py-5 lg:px-8 lg:py-7">
        <p className="text-[11px] font-bold tracking-[0.2em] text-pioneer-gold-deep lg:text-[12px]">
          {belezaMatch.competition}
        </p>
        <p className="mt-2 tabular-nums text-[15px] font-extrabold tracking-wide text-text-secondary lg:text-[17px]">
          {belezaMatch.dateLabel}
        </p>

        {isFinished && (
          <div className="mt-2 flex justify-center">
            <StatusBadge variant={resultLabel} label={resultLabel.toUpperCase()} />
          </div>
        )}

        {/* mobile: 正式名称を省略せず縦積みで表示する（横並びgridだとtruncateで名称が切れるため） */}
        <div className="mt-4 flex flex-col items-center gap-1.5 text-center lg:hidden">
          <p className="text-[16px] font-extrabold leading-snug text-text-primary">
            {belezaMatch.homeTeamName}
          </p>
          <p className="text-[10px] font-bold tracking-wide text-text-secondary">HOME</p>
          {isFinished ? (
            <p className="tabular-nums py-1 text-[22px] font-extrabold text-text-primary">
              {belezaMatch.homeScore} - {belezaMatch.awayScore}
            </p>
          ) : (
            <p className="py-1 text-[13px] font-extrabold text-fusion-black">VS</p>
          )}
          <p className="text-[16px] font-extrabold leading-snug text-text-primary">
            {belezaMatch.awayTeamName}
          </p>
          <p className="text-[10px] font-bold tracking-wide text-text-secondary">AWAY</p>
        </div>

        {isFinished && belezaHalfScores && (
          <div className="mt-3 flex flex-col items-center gap-2 border-t border-border pt-3 text-center lg:hidden">
            <p className="text-[11px] font-bold text-text-secondary">
              前半 {belezaHalfScores.firstHalf} ／ 後半 {belezaHalfScores.secondHalf}
            </p>
            {belezaGoals.length > 0 && (
              <ul className="flex flex-wrap justify-center gap-x-3 gap-y-1 text-[12px] text-text-secondary">
                {belezaGoals.map((goal) => (
                  <li key={`${goal.minute}-${goal.scorer}`} className="tabular-nums">
                    {goal.minute} <span className="text-text-primary">{goal.scorer}</span>（{goal.team}）
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        <div className="mt-4 flex flex-col items-center gap-1 border-t border-border pt-3 text-center lg:hidden">
          <p className="tabular-nums text-[15px] font-bold text-text-primary">
            {belezaMatch.kickoffLabel}{" "}
            <span className="text-[11px] font-bold text-text-secondary">
              {isFinished ? "予定KICK OFF" : "KICK OFF"}
            </span>
          </p>
          <p className="text-[12px] text-text-secondary">{belezaMatch.venue}</p>
        </div>

        {/* desktop: 既存の横並びレイアウトを維持 */}
        <div className="hidden lg:block">
          <div className="mt-5 grid grid-cols-[1fr_auto_1fr] items-center gap-6">
            <div className="min-w-0 text-right">
              <p className="truncate text-[24px] font-extrabold leading-[1.15] text-text-primary">
                {belezaMatch.homeTeamName}
              </p>
              <p className="mt-0.5 text-[11px] font-bold tracking-wide text-text-secondary">
                HOME
              </p>
            </div>
            {isFinished ? (
              <p className="tabular-nums px-4 text-[30px] font-extrabold text-text-primary">
                {belezaMatch.homeScore} - {belezaMatch.awayScore}
              </p>
            ) : (
              <div className="px-4 text-[18px] font-extrabold text-fusion-black">VS</div>
            )}
            <div className="min-w-0 text-left">
              <p className="truncate text-[24px] font-extrabold leading-[1.15] text-text-primary">
                {belezaMatch.awayTeamName}
              </p>
              <p className="mt-0.5 text-[11px] font-bold tracking-wide text-text-secondary">
                AWAY
              </p>
            </div>
          </div>

          {isFinished && belezaHalfScores && (
            <div className="mt-4 flex flex-col items-center gap-2 border-t border-border pt-4 text-center">
              <p className="text-[12px] font-bold text-text-secondary">
                前半 {belezaHalfScores.firstHalf} ／ 後半 {belezaHalfScores.secondHalf}
              </p>
              {belezaGoals.length > 0 && (
                <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-[13px] text-text-secondary">
                  {belezaGoals.map((goal) => (
                    <li key={`${goal.minute}-${goal.scorer}`} className="tabular-nums">
                      {goal.minute} <span className="text-text-primary">{goal.scorer}</span>（{goal.team}）
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          <div className="mt-6 flex items-baseline justify-between text-left">
            <p className="tabular-nums text-[16px] font-bold text-text-primary">
              {belezaMatch.kickoffLabel}{" "}
              <span className="text-[12px] font-bold text-text-secondary">
                {isFinished ? "予定KICK OFF" : "KICK OFF"}
              </span>
            </p>
            <p className="text-[12px] text-text-secondary">{belezaMatch.venue}</p>
          </div>
        </div>
      </section>

      {isLive && (
        <BelezaLiveSection
          matchId={belezaMatch.id}
          homeTeamName={belezaMatch.homeTeamName}
          awayTeamName={belezaMatch.awayTeamName}
        />
      )}
      {isLive && (
        <BelezaLiveOfficialLineups
          belezaTeam={belezaTeam}
          belezaLineup={belezaActualLineup}
          belezaFormation={belezaActualFormation}
          opponentTeam={inacKobeTeam}
          opponentLineup={inacKobeActualLineup}
          caption="公式発表されたStarting XI・ベンチを掲載しています。INAC神戸の開始時フォーメーションは未確認のため掲載していません。"
        />
      )}
      {isResultPending && <ResultPendingNotice />}
      {isScheduled && (
        <p className="text-[13px] text-text-secondary">
          キックオフ後、この画面でLIVE Scoreとメモを記録できます。
        </p>
      )}

      {isFinished && (
        <section>
          <SectionHeader title="POST MATCH SUMMARY" />
          <p className="text-[13px] leading-relaxed text-text-secondary">{belezaPostMatchSummary}</p>
        </section>
      )}

      {/*
        今節はベレーザのフォーメーションのみ公式に確認できている（相手は開始時フォーメーションが
        未確認）。formationが公式確認できていないチームまで推測で補わないため、片側のみ表示する。
      */}
      {isFinished && (
        <section>
          <SectionHeader title="実際の並び" eyebrow="FORMATION" />
          <div className="space-y-7 border-y border-border bg-surface px-3 py-4">
            <FormationPitch
              team={belezaTeam}
              lineup={belezaActualFormation}
              idPrefix="actual-formation"
            />
          </div>
          <p className="mt-2 text-[11px] leading-relaxed text-text-secondary">
            ベレーザの実際の並び（{belezaActualFormation.formation}）。{opponentTeamStatsLabel(belezaMatch)}は開始時フォーメーションが公式に確認できていないため、フォーメーション図は未掲載です（スタメン・ベンチは下記MATCH RECORDに記載）。
          </p>
        </section>
      )}

      {isFinished && (
        <MatchRecord
          homeTeamName={belezaMatch.homeTeamName}
          awayTeamName={belezaMatch.awayTeamName}
          goals={belezaGoals}
          cards={belezaCards}
          substitutions={belezaSubstitutions}
          officialRecord={belezaOfficialRecord}
          officialSourceLabel={belezaOfficialSourceLabel}
          actualLineups={
            belezaMatch.isBelezaHome
              ? { home: belezaActualLineup, away: inacKobeActualLineup }
              : { home: inacKobeActualLineup, away: belezaActualLineup }
          }
        />
      )}

      {isFinished && belezaMatchStats && (
        <BelezaMatchStats
          belezaTeamName={belezaTeamStatsLabel(belezaMatch)}
          opponentTeamName={opponentTeamStatsLabel(belezaMatch)}
          stats={belezaMatchStats}
        />
      )}
    </div>
  );
}

function belezaTeamStatsLabel(match: { homeTeamName: string; awayTeamName: string; isBelezaHome: boolean }) {
  return match.isBelezaHome ? match.homeTeamName : match.awayTeamName;
}

function opponentTeamStatsLabel(match: { homeTeamName: string; awayTeamName: string; isBelezaHome: boolean }) {
  return match.isBelezaHome ? match.awayTeamName : match.homeTeamName;
}

/**
 * 過去試合（常にfinished）専用の共通ヒーロー。現在試合（belezaMatch）用ヒーローの
 * isFinished分岐だけを切り出したもので、PRE/LIVE分岐は持たない
 * （過去試合にPRE/LIVE状態は存在しないため）。
 */
function ArchivedMatchHero({
  competition,
  dateLabel,
  resultLabel,
  homeTeamName,
  awayTeamName,
  homeScore,
  awayScore,
  kickoffLabel,
  kickoffCaption = "予定KICK OFF",
  hideHomeAwayLabel = false,
  venue,
  halfScores,
  goals,
}: {
  competition: string;
  dateLabel: string;
  resultLabel: "win" | "draw" | "loss";
  homeTeamName: string;
  awayTeamName: string;
  homeScore: number;
  awayScore: number;
  kickoffLabel: string;
  kickoffCaption?: string;
  hideHomeAwayLabel?: boolean;
  venue: string;
  halfScores?: { firstHalf: string; secondHalf: string };
  goals: MatchGoal[];
}) {
  return (
    <section className="border-y-2 border-fusion-black bg-surface-tint px-4 py-5 lg:px-8 lg:py-7">
      <p className="text-[11px] font-bold tracking-[0.2em] text-pioneer-gold-deep lg:text-[12px]">
        {competition}
      </p>
      <p className="mt-2 tabular-nums text-[15px] font-extrabold tracking-wide text-text-secondary lg:text-[17px]">
        {dateLabel}
      </p>

      <div className="mt-2 flex justify-center">
        <StatusBadge variant={resultLabel} label={resultLabel.toUpperCase()} />
      </div>

      {/* mobile: 正式名称を省略せず縦積みで表示する（横並びgridだとtruncateで名称が切れるため） */}
      <div className="mt-4 flex flex-col items-center gap-1.5 text-center lg:hidden">
        <p className="text-[16px] font-extrabold leading-snug text-text-primary">{homeTeamName}</p>
        {!hideHomeAwayLabel && <p className="text-[10px] font-bold tracking-wide text-text-secondary">HOME</p>}
        <p className="tabular-nums py-1 text-[22px] font-extrabold text-text-primary">
          {homeScore} - {awayScore}
        </p>
        <p className="text-[16px] font-extrabold leading-snug text-text-primary">{awayTeamName}</p>
        {!hideHomeAwayLabel && <p className="text-[10px] font-bold tracking-wide text-text-secondary">AWAY</p>}
      </div>

      {halfScores && (
        <div className="mt-3 flex flex-col items-center gap-2 border-t border-border pt-3 text-center lg:hidden">
          <p className="text-[11px] font-bold text-text-secondary">
            前半 {halfScores.firstHalf} ／ 後半 {halfScores.secondHalf}
          </p>
          {goals.length > 0 && (
            <ul className="flex flex-wrap justify-center gap-x-3 gap-y-1 text-[12px] text-text-secondary">
              {goals.map((goal) => (
                <li key={`${goal.minute}-${goal.scorer}`} className="tabular-nums">
                  {goal.minute} <span className="text-text-primary">{goal.scorer}</span>（{goal.team}）
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      <div className="mt-4 flex flex-col items-center gap-1 border-t border-border pt-3 text-center lg:hidden">
        <p className="tabular-nums text-[15px] font-bold text-text-primary">
          {kickoffLabel} <span className="text-[11px] font-bold text-text-secondary">{kickoffCaption}</span>
        </p>
        <p className="text-[12px] text-text-secondary">{venue}</p>
      </div>

      {/* desktop: 既存の横並びレイアウトを維持 */}
      <div className="hidden lg:block">
        <div className="mt-5 grid grid-cols-[1fr_auto_1fr] items-center gap-6">
          <div className="min-w-0 text-right">
            <p className="truncate text-[24px] font-extrabold leading-[1.15] text-text-primary">
              {homeTeamName}
            </p>
            {!hideHomeAwayLabel && <p className="mt-0.5 text-[11px] font-bold tracking-wide text-text-secondary">HOME</p>}
          </div>
          <p className="tabular-nums px-4 text-[30px] font-extrabold text-text-primary">
            {homeScore} - {awayScore}
          </p>
          <div className="min-w-0 text-left">
            <p className="truncate text-[24px] font-extrabold leading-[1.15] text-text-primary">
              {awayTeamName}
            </p>
            {!hideHomeAwayLabel && <p className="mt-0.5 text-[11px] font-bold tracking-wide text-text-secondary">AWAY</p>}
          </div>
        </div>

        {halfScores && (
          <div className="mt-4 flex flex-col items-center gap-2 border-t border-border pt-4 text-center">
            <p className="text-[12px] font-bold text-text-secondary">
              前半 {halfScores.firstHalf} ／ 後半 {halfScores.secondHalf}
            </p>
            {goals.length > 0 && (
              <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-[13px] text-text-secondary">
                {goals.map((goal) => (
                  <li key={`${goal.minute}-${goal.scorer}`} className="tabular-nums">
                    {goal.minute} <span className="text-text-primary">{goal.scorer}</span>（{goal.team}）
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        <div className="mt-6 flex items-baseline justify-between text-left">
          <p className="tabular-nums text-[16px] font-bold text-text-primary">
            {kickoffLabel} <span className="text-[12px] font-bold text-text-secondary">{kickoffCaption}</span>
          </p>
          <p className="text-[12px] text-text-secondary">{venue}</p>
        </div>
      </div>
    </section>
  );
}

/** 両チームの実際の並び（formation両方が公式確認済みの節専用）。 */
function TwoTeamFormationSection({
  belezaLineup,
  opponentTeam,
  opponentLineup,
  caption,
}: {
  belezaLineup: { formation: string; starters: { number?: number; name: string; position: string }[] };
  opponentTeam: Team;
  opponentLineup: { formation: string; starters: { number?: number; name: string; position: string }[] };
  caption: string;
}) {
  return (
    <section>
      <SectionHeader title="実際の並び" eyebrow="FORMATION" />
      <div className="space-y-7 border-y border-border bg-surface px-3 py-4 lg:grid lg:grid-cols-2 lg:gap-6 lg:space-y-0">
        <FormationPitch team={belezaTeam} lineup={belezaLineup} idPrefix="actual-formation" />
        <FormationPitch team={opponentTeam} lineup={opponentLineup} idPrefix="actual-formation" />
      </div>
      <p className="mt-2 text-[11px] leading-relaxed text-text-secondary">{caption}</p>
    </section>
  );
}

/** 浦和カップ戦の公式結果・メンバー。開始時フォーメーションは未確認。 */
function BelezaUrawaCupDetail() {
  const match = belezaUrawaCupMatch;
  return (
    <div className="space-y-8 pb-4">
      <div className="flex items-center justify-between">
        <Link href="/beleza" className="text-[13px] font-bold text-deep-green">← 戻る</Link>
        <h1 className="text-[15px] font-bold text-text-primary">試合終了</h1>
        <span className="w-8" />
      </div>
      <section className="border-y-2 border-fusion-black bg-surface-tint px-4 py-5 lg:px-8 lg:py-7">
        <p className="text-[11px] font-bold tracking-[0.2em] text-pioneer-gold-deep">{match.competition}</p>
        <p className="mt-2 tabular-nums text-[15px] font-extrabold text-text-secondary">{match.dateLabel}</p>
        <div className="mt-4 flex flex-col items-center gap-1.5 text-center">
          <p className="text-[16px] font-extrabold leading-snug text-text-primary lg:text-[22px]">{match.homeTeamName}</p>
          <p className="text-[10px] font-bold text-text-secondary">HOME</p>
          <p className="py-1 tabular-nums text-[26px] font-extrabold text-text-primary">{match.homeScore} - {match.awayScore}</p>
          <p className="text-[16px] font-extrabold leading-snug text-text-primary lg:text-[22px]">{match.awayTeamName}</p>
          <p className="text-[10px] font-bold text-text-secondary">AWAY</p>
        </div>
        <div className="mt-4 border-t border-border pt-3 text-center">
          <p className="tabular-nums text-[15px] font-bold text-text-primary">{match.kickoffLabel} KICK OFF</p>
          <p className="mt-1 text-[12px] text-text-secondary">{match.venue}</p>
        </div>
      </section>
      <div className="text-center">
        <StatusBadge variant="loss" label="LOSS" />
        <p className="mt-2 text-[12px] text-text-secondary">前半 {belezaUrawaCupHalfScores.firstHalf} ／ 後半 {belezaUrawaCupHalfScores.secondHalf}</p>
      </div>
      <BelezaLiveOfficialLineups
        belezaTeam={belezaTeam}
        belezaLineup={belezaUrawaCupActualLineup}
        opponentTeam={urawaTeam}
        opponentLineup={urawaCupActualLineup}
        caption="公式発表されたStarting XI・ベンチです。両チームの開始時フォーメーションは未確認のため掲載していません。"
      />
      <MatchRecord homeTeamName={match.homeTeamName} awayTeamName={match.awayTeamName} goals={belezaUrawaCupGoals} substitutions={belezaUrawaCupSubstitutions} officialRecord={belezaUrawaCupOfficialRecord} />
    </div>
  );
}

/**
 * 第1節（ジェフ千葉レディース戦）詳細。ActualLineup（GK/DF/MF/FWグループ化）ではなく
 * PredictedLineup + 平坦なベンチ配列で記録されているため、他2節とは別コンポーネント
 * （BelezaOfficialLineup）で公式スタメンを描画する。
 * homeTeamName/awayTeamName/isBelezaHomeはbelezaMatch1オブジェクトに含まれないため、
 * 既存のbelezaSeasonHistory記録（同じ事実）と一致する値をここで補って渡す
 * （新しい事実の追加ではない）。
 */
function BelezaMatch1Detail() {
  const homeTeamName = belezaTeam.name;
  const awayTeamName = jefChibaLadiesTeam.name;
  const isBelezaHome = true;
  const belezaScore = isBelezaHome ? belezaMatch1.homeScore : belezaMatch1.awayScore;
  const opponentScore = isBelezaHome ? belezaMatch1.awayScore : belezaMatch1.homeScore;
  const resultLabel = belezaScore === opponentScore ? "draw" : belezaScore > opponentScore ? "win" : "loss";

  return (
    <div className="space-y-8 pb-4">
      <div className="flex items-center justify-between">
        <Link href="/beleza" className="text-[13px] font-bold text-deep-green">
          ← 戻る
        </Link>
        <h1 className="text-[15px] font-bold text-text-primary">試合終了</h1>
        <span className="w-8" />
      </div>

      <ArchivedMatchHero
        competition={belezaMatch1.competition}
        dateLabel={belezaMatch1.dateLabel}
        resultLabel={resultLabel}
        homeTeamName={homeTeamName}
        awayTeamName={awayTeamName}
        homeScore={belezaMatch1.homeScore}
        awayScore={belezaMatch1.awayScore}
        kickoffLabel={belezaMatch1.kickoffLabel}
        venue={belezaMatch1.venue}
        halfScores={belezaMatch1HalfScores}
        goals={belezaMatch1Goals}
      />

      <BelezaOfficialLineup
        belezaTeam={belezaTeam}
        belezaLineup={belezaMatch1OfficialLineup}
        belezaBench={belezaMatch1OfficialBench}
        opponentTeam={jefChibaLadiesTeam}
        opponentLineup={jefChibaLadiesOfficialLineup}
        opponentBench={jefChibaLadiesOfficialBench}
      />

      <MatchRecord
        homeTeamName={homeTeamName}
        awayTeamName={awayTeamName}
        goals={belezaMatch1Goals}
        cards={belezaMatch1Cards}
        substitutions={belezaMatch1Substitutions}
        officialRecord={belezaMatch1OfficialRecord}
        officialSourceLabel="WE LEAGUE Official Match Record"
      />

      <BelezaMatchStats
        belezaTeamName={homeTeamName}
        opponentTeamName={awayTeamName}
        stats={belezaMatch1Stats}
      />
    </div>
  );
}

/** 第2節（AC長野パルセイロ・レディース戦）詳細。既存アーカイブデータをそのまま描画する。 */
function BelezaMatch2Detail() {
  const belezaScore = belezaMatch2.isBelezaHome ? belezaMatch2.homeScore : belezaMatch2.awayScore;
  const opponentScore = belezaMatch2.isBelezaHome ? belezaMatch2.awayScore : belezaMatch2.homeScore;
  const resultLabel = belezaScore === opponentScore ? "draw" : belezaScore > opponentScore ? "win" : "loss";

  return (
    <div className="space-y-8 pb-4">
      <div className="flex items-center justify-between">
        <Link href="/beleza" className="text-[13px] font-bold text-deep-green">
          ← 戻る
        </Link>
        <h1 className="text-[15px] font-bold text-text-primary">試合終了</h1>
        <span className="w-8" />
      </div>

      <ArchivedMatchHero
        competition={belezaMatch2.competition}
        dateLabel={belezaMatch2.dateLabel}
        resultLabel={resultLabel}
        homeTeamName={belezaMatch2.homeTeamName}
        awayTeamName={belezaMatch2.awayTeamName}
        homeScore={belezaMatch2.homeScore}
        awayScore={belezaMatch2.awayScore}
        kickoffLabel={belezaMatch2.kickoffLabel}
        venue={belezaMatch2.venue}
        halfScores={belezaMatch2HalfScores}
        goals={belezaMatch2Goals}
      />

      <section>
        <SectionHeader title="POST MATCH SUMMARY" />
        <p className="text-[13px] leading-relaxed text-text-secondary">{belezaMatch2PostMatchSummary}</p>
      </section>

      <TwoTeamFormationSection
        belezaLineup={belezaMatch2ActualFormation}
        opponentTeam={acNaganoTeam}
        opponentLineup={acNaganoActualFormation}
        caption={`両チームの実際の並び（${belezaMatch2ActualFormation.formation}）。試合終了後のスクリーンショットに基づく配置です。`}
      />

      <MatchRecord
        homeTeamName={belezaMatch2.homeTeamName}
        awayTeamName={belezaMatch2.awayTeamName}
        goals={belezaMatch2Goals}
        cards={belezaMatch2Cards}
        substitutions={belezaMatch2Substitutions}
        officialRecord={belezaMatch2OfficialRecord}
        officialSourceLabel="WE LEAGUE Official Match Record"
        actualLineups={
          belezaMatch2.isBelezaHome
            ? { home: belezaMatch2ActualLineup, away: acNaganoActualLineup }
            : { home: acNaganoActualLineup, away: belezaMatch2ActualLineup }
        }
      />

      <BelezaMatchStats
        belezaTeamName={belezaTeamStatsLabel(belezaMatch2)}
        opponentTeamName={opponentTeamStatsLabel(belezaMatch2)}
        stats={belezaMatch2Stats}
      />
    </div>
  );
}

/** 第3節（三菱重工浦和レッズレディース戦）詳細。既存アーカイブデータをそのまま描画する。 */
function BelezaMatch3Detail() {
  const belezaScore = belezaMatch3.isBelezaHome ? belezaMatch3.homeScore : belezaMatch3.awayScore;
  const opponentScore = belezaMatch3.isBelezaHome ? belezaMatch3.awayScore : belezaMatch3.homeScore;
  const resultLabel = belezaScore === opponentScore ? "draw" : belezaScore > opponentScore ? "win" : "loss";

  return (
    <div className="space-y-8 pb-4">
      <div className="flex items-center justify-between">
        <Link href="/beleza" className="text-[13px] font-bold text-deep-green">
          ← 戻る
        </Link>
        <h1 className="text-[15px] font-bold text-text-primary">試合終了</h1>
        <span className="w-8" />
      </div>

      <ArchivedMatchHero
        competition={belezaMatch3.competition}
        dateLabel={belezaMatch3.dateLabel}
        resultLabel={resultLabel}
        homeTeamName={belezaMatch3.homeTeamName}
        awayTeamName={belezaMatch3.awayTeamName}
        homeScore={belezaMatch3.homeScore}
        awayScore={belezaMatch3.awayScore}
        kickoffLabel={belezaMatch3.kickoffLabel}
        venue={belezaMatch3.venue}
        halfScores={belezaMatch3HalfScores}
        goals={belezaMatch3Goals}
      />

      <section>
        <SectionHeader title="POST MATCH SUMMARY" />
        <p className="text-[13px] leading-relaxed text-text-secondary">{belezaMatch3PostMatchSummary}</p>
      </section>

      {belezaMatch3ActualFormation && urawaActualFormation && (
        <TwoTeamFormationSection
          belezaLineup={belezaMatch3ActualFormation}
          opponentTeam={urawaTeam}
          opponentLineup={urawaActualFormation}
          caption={`両チームの実際の並び（${belezaTeam.name}：${belezaMatch3ActualFormation.formation}／${urawaTeam.name}：${urawaActualFormation.formation}）。公式確認済みの開始時フォーメーションに基づく配置です。`}
        />
      )}

      <MatchRecord
        homeTeamName={belezaMatch3.homeTeamName}
        awayTeamName={belezaMatch3.awayTeamName}
        goals={belezaMatch3Goals}
        cards={belezaMatch3Cards}
        substitutions={belezaMatch3Substitutions}
        officialRecord={belezaMatch3OfficialRecord}
        officialSourceLabel="WE LEAGUE Official Match Record"
        actualLineups={
          belezaMatch3.isBelezaHome
            ? { home: belezaMatch3ActualLineup, away: urawaActualLineup }
            : { home: urawaActualLineup, away: belezaMatch3ActualLineup }
        }
      />

      <BelezaMatchStats
        belezaTeamName={belezaTeamStatsLabel(belezaMatch3)}
        opponentTeamName={opponentTeamStatsLabel(belezaMatch3)}
        stats={belezaMatch3Stats}
      />
    </div>
  );
}

/**
 * クラシエカップ リーグステージ第2節（ちふれASエルフェン埼玉戦）詳細。
 * belezaMatch（INAC神戸戦・現在表示中の1試合）は上書きせず、別ルートとして描画する
 * （NEXT5/belezaFixturesには影響しない）。試合結果はまだ公式確定していないため、
 * score・goals・cards・substitutions・POST MATCH SUMMARYは表示しない
 * （resultLabel算出や0-0等の仮score表示もしない）。
 * 公式発表されたStarting XI・ベンチは、resolveMatchStatusがscheduled/liveいずれの
 * 場合でも掲載する（メンバー発表はキックオフ前後どちらでも事実として確定済みのため）。
 */
function BelezaElfenDetail() {
  const displayStatus = resolveMatchStatus(belezaElfenMatch, new Date());
  const isFinished = displayStatus === "finished";
  const isLive = displayStatus === "live";
  const isResultPending = displayStatus === "result_pending";

  return (
    <div className="space-y-8 pb-4">
      <div className="flex items-center justify-between">
        <Link href="/beleza" className="text-[13px] font-bold text-deep-green">
          ← 戻る
        </Link>
        <h1 className="text-[15px] font-bold text-text-primary">
          {isFinished ? "試合終了" : isLive ? "LIVE" : isResultPending ? "結果確認中" : "BELEZA MATCH PREVIEW"}
        </h1>
        <span className="w-8" />
      </div>

      <section className="border-y-2 border-fusion-black bg-surface-tint px-4 py-5 lg:px-8 lg:py-7">
        <p className="text-[11px] font-bold tracking-[0.2em] text-pioneer-gold-deep lg:text-[12px]">
          {belezaElfenMatch.competition}
        </p>
        <p className="mt-2 tabular-nums text-[15px] font-extrabold tracking-wide text-text-secondary lg:text-[17px]">
          {belezaElfenMatch.dateLabel}
        </p>
        {isFinished && <div className="mt-2 flex justify-center"><StatusBadge variant="win" label="WIN" /></div>}

        {/* mobile: 正式名称を省略せず縦積みで表示する */}
        <div className="mt-4 flex flex-col items-center gap-1.5 text-center lg:hidden">
          <p className="text-[16px] font-extrabold leading-snug text-text-primary">
            {belezaElfenMatch.homeTeamName}
          </p>
          <p className="text-[10px] font-bold tracking-wide text-text-secondary">HOME</p>
          <p className="tabular-nums py-1 text-[22px] font-extrabold text-text-primary">
            {belezaElfenMatch.homeScore} - {belezaElfenMatch.awayScore}
          </p>
          <p className="text-[16px] font-extrabold leading-snug text-text-primary">
            {belezaElfenMatch.awayTeamName}
          </p>
          <p className="text-[10px] font-bold tracking-wide text-text-secondary">AWAY</p>
        </div>

        <div className="mt-4 flex flex-col items-center gap-1 border-t border-border pt-3 text-center lg:hidden">
          <p className="tabular-nums text-[15px] font-bold text-text-primary">
            {belezaElfenMatch.kickoffLabel}{" "}
            <span className="text-[11px] font-bold text-text-secondary">KICK OFF</span>
          </p>
          <p className="text-[12px] text-text-secondary">{belezaElfenMatch.venue}</p>
        </div>

        {/* desktop: 既存の横並びレイアウトを維持 */}
        <div className="hidden lg:block">
          <div className="mt-5 grid grid-cols-[1fr_auto_1fr] items-center gap-6">
            <div className="min-w-0 text-right">
              <p className="truncate text-[24px] font-extrabold leading-[1.15] text-text-primary">
                {belezaElfenMatch.homeTeamName}
              </p>
              <p className="mt-0.5 text-[11px] font-bold tracking-wide text-text-secondary">HOME</p>
            </div>
            <p className="tabular-nums px-4 text-[30px] font-extrabold text-text-primary">
              {belezaElfenMatch.homeScore} - {belezaElfenMatch.awayScore}
            </p>
            <div className="min-w-0 text-left">
              <p className="truncate text-[24px] font-extrabold leading-[1.15] text-text-primary">
                {belezaElfenMatch.awayTeamName}
              </p>
              <p className="mt-0.5 text-[11px] font-bold tracking-wide text-text-secondary">AWAY</p>
            </div>
          </div>

          <div className="mt-6 flex items-baseline justify-between text-left">
            <p className="tabular-nums text-[16px] font-bold text-text-primary">
              {belezaElfenMatch.kickoffLabel}{" "}
              <span className="text-[12px] font-bold text-text-secondary">KICK OFF</span>
            </p>
            <p className="text-[12px] text-text-secondary">{belezaElfenMatch.venue}</p>
          </div>
        </div>
      </section>

      {isFinished && (
        <div className="border-y border-border py-3 text-center text-[12px] text-text-secondary">
          前半 {belezaElfenHalfScores.firstHalf} ／ 後半 {belezaElfenHalfScores.secondHalf}
          <ul className="mt-2 flex flex-wrap justify-center gap-x-4 gap-y-1">
            {belezaElfenGoals.map((goal) => <li key={`${goal.minute}-${goal.scorer}`} className="tabular-nums">{goal.minute} <span className="text-text-primary">{goal.scorer}</span>（{goal.team}）</li>)}
          </ul>
        </div>
      )}

      <BelezaLiveOfficialLineups
        belezaTeam={belezaTeam}
        belezaLineup={belezaElfenActualLineup}
        belezaFormation={belezaElfenActualFormation}
        opponentTeam={elfenTeam}
        opponentLineup={elfenActualLineup}
        caption="公式発表されたStarting XI・ベンチを掲載しています。ちふれASエルフェン埼玉の開始時フォーメーションは未確認のため掲載していません。"
      />
      {isFinished && <MatchRecord homeTeamName={belezaElfenMatch.homeTeamName} awayTeamName={belezaElfenMatch.awayTeamName} goals={belezaElfenGoals} cards={belezaElfenCards} substitutions={belezaElfenSubstitutions} officialRecord={belezaElfenOfficialRecord} officialSourceLabel={belezaOfficialSourceLabel} actualLineups={{ home: elfenActualLineup, away: belezaElfenActualLineup }} />}
      {isFinished && <BelezaMatchStats belezaTeamName={belezaTeam.name} opponentTeamName={elfenTeam.name} stats={belezaElfenStats} />}
    </div>
  );
}

/**
 * クラシエカップ リーグステージ第3節（アルビレックス新潟レディース戦）詳細。
 * 相手（新潟L）側のStarting XI・ベンチ・開始時フォーメーションは今回未提供のため、
 * ベレーザ側のみMATCH RECORDのSTARTING XIに掲載する（推測で埋めない）。
 * 開始時フォーメーションはベレーザ側も未提供のため、FORMATION区画自体を出さない。
 */
function BelezaMatch4Detail() {
  const belezaScore = belezaMatch4.isBelezaHome ? belezaMatch4.homeScore : belezaMatch4.awayScore;
  const opponentScore = belezaMatch4.isBelezaHome ? belezaMatch4.awayScore : belezaMatch4.homeScore;
  const resultLabel = belezaScore === opponentScore ? "draw" : belezaScore > opponentScore ? "win" : "loss";

  return (
    <div className="space-y-8 pb-4">
      <div className="flex items-center justify-between">
        <Link href="/beleza" className="text-[13px] font-bold text-deep-green">
          ← 戻る
        </Link>
        <h1 className="text-[15px] font-bold text-text-primary">試合終了</h1>
        <span className="w-8" />
      </div>

      <ArchivedMatchHero
        competition={belezaMatch4.competition}
        dateLabel={belezaMatch4.dateLabel}
        resultLabel={resultLabel}
        homeTeamName={belezaMatch4.homeTeamName}
        awayTeamName={belezaMatch4.awayTeamName}
        homeScore={belezaMatch4.homeScore}
        awayScore={belezaMatch4.awayScore}
        kickoffLabel={belezaMatch4.kickoffLabel}
        venue={belezaMatch4.venue}
        halfScores={belezaMatch4HalfScores}
        goals={belezaMatch4Goals}
      />

      <MatchRecord
        homeTeamName={belezaMatch4.homeTeamName}
        awayTeamName={belezaMatch4.awayTeamName}
        goals={belezaMatch4Goals}
        cards={belezaMatch4Cards}
        substitutions={belezaMatch4Substitutions}
        officialRecord={belezaMatch4OfficialRecord}
        officialSourceLabel="WE LEAGUE Official Match Record"
        actualLineups={
          belezaMatch4.isBelezaHome
            ? { home: belezaMatch4ActualLineup }
            : { away: belezaMatch4ActualLineup }
        }
      />

      <BelezaMatchStats
        belezaTeamName={belezaTeamStatsLabel(belezaMatch4)}
        opponentTeamName={opponentTeamStatsLabel(belezaMatch4)}
        stats={belezaMatch4Stats}
      />
    </div>
  );
}

/**
 * クラシエカップ リーグステージ第4節（セレッソ大阪ヤンマーレディース戦）詳細。
 * 相手（C大阪）側のStarting XI・ベンチ・開始時フォーメーションは今回未提供のため、
 * ベレーザ側のみMATCH RECORDのSTARTING XIに掲載する（推測で埋めない）。
 */
function BelezaMatch5Detail() {
  const belezaScore = belezaMatch5.isBelezaHome ? belezaMatch5.homeScore : belezaMatch5.awayScore;
  const opponentScore = belezaMatch5.isBelezaHome ? belezaMatch5.awayScore : belezaMatch5.homeScore;
  const resultLabel = belezaScore === opponentScore ? "draw" : belezaScore > opponentScore ? "win" : "loss";

  return (
    <div className="space-y-8 pb-4">
      <div className="flex items-center justify-between">
        <Link href="/beleza" className="text-[13px] font-bold text-deep-green">
          ← 戻る
        </Link>
        <h1 className="text-[15px] font-bold text-text-primary">試合終了</h1>
        <span className="w-8" />
      </div>

      <ArchivedMatchHero
        competition={belezaMatch5.competition}
        dateLabel={belezaMatch5.dateLabel}
        resultLabel={resultLabel}
        homeTeamName={belezaMatch5.homeTeamName}
        awayTeamName={belezaMatch5.awayTeamName}
        homeScore={belezaMatch5.homeScore}
        awayScore={belezaMatch5.awayScore}
        kickoffLabel={belezaMatch5.kickoffLabel}
        venue={belezaMatch5.venue}
        halfScores={belezaMatch5HalfScores}
        goals={belezaMatch5Goals}
      />

      <MatchRecord
        homeTeamName={belezaMatch5.homeTeamName}
        awayTeamName={belezaMatch5.awayTeamName}
        goals={belezaMatch5Goals}
        cards={belezaMatch5Cards}
        substitutions={belezaMatch5Substitutions}
        officialRecord={belezaMatch5OfficialRecord}
        officialSourceLabel="WE LEAGUE Official Match Record"
        actualLineups={
          belezaMatch5.isBelezaHome
            ? { home: belezaMatch5ActualLineup }
            : { away: belezaMatch5ActualLineup }
        }
      />

      <BelezaMatchStats
        belezaTeamName={belezaTeamStatsLabel(belezaMatch5)}
        opponentTeamName={opponentTeamStatsLabel(belezaMatch5)}
        stats={belezaMatch5Stats}
      />
    </div>
  );
}

function BelezaReginaDetail() {
  const match = belezaReginaMatch;
  return (
    <div className="space-y-8 pb-4">
      <div className="flex items-center justify-between">
        <Link href="/beleza" className="text-[13px] font-bold text-deep-green">← 戻る</Link>
        <h1 className="text-[15px] font-bold text-text-primary">試合終了</h1>
        <span className="w-8" />
      </div>
      <section className="border-y-2 border-fusion-black bg-surface-tint px-4 py-5 lg:px-8 lg:py-7">
        <p className="text-[11px] font-bold tracking-[0.2em] text-pioneer-gold-deep">{match.competition}</p>
        <p className="mt-2 tabular-nums text-[15px] font-extrabold text-text-secondary">{match.dateLabel}</p>
        <div className="mt-4 flex flex-col items-center gap-1.5 text-center">
          <p className="text-[16px] font-extrabold leading-snug text-text-primary lg:text-[22px]">{match.homeTeamName}</p>
          <p className="text-[10px] font-bold text-text-secondary">HOME</p>
          <p className="py-1 tabular-nums text-[26px] font-extrabold text-text-primary">{match.homeScore} - {match.awayScore}</p>
          <p className="text-[16px] font-extrabold leading-snug text-text-primary lg:text-[22px]">{match.awayTeamName}</p>
          <p className="text-[10px] font-bold text-text-secondary">AWAY</p>
        </div>
        <div className="mt-4 border-t border-border pt-3 text-center">
          <p className="tabular-nums text-[15px] font-bold text-text-primary">{match.kickoffLabel} KICK OFF</p>
          <p className="mt-1 text-[12px] text-text-secondary">{match.venue}</p>
        </div>
      </section>
      <div className="text-center">
        <StatusBadge variant="win" label="WIN" />
        <p className="mt-2 text-[12px] text-text-secondary">前半 {belezaReginaHalfScores.firstHalf} ／ 後半 {belezaReginaHalfScores.secondHalf}</p>
      </div>
      <BelezaLiveOfficialLineups
        belezaTeam={belezaTeam}
        belezaLineup={belezaReginaActualLineup}
        opponentTeam={reginaTeam}
        opponentLineup={reginaActualLineup}
        caption="公式発表されたStarting XI・ベンチです。両チームの開始時フォーメーションは未確認のため掲載していません。"
      />
      <p className="text-[13px] text-text-secondary">監督：東京NB 楠瀬 直木 ／ 広島 赤井 秀一</p>
      <MatchRecord homeTeamName={match.homeTeamName} awayTeamName={match.awayTeamName} goals={belezaReginaGoals} substitutions={belezaReginaSubstitutions} officialRecord={belezaReginaOfficialRecord} officialSourceLabel="東京ヴェルディ公式 試合記録" />
      <BelezaMatchStats belezaTeamName={match.homeTeamName} opponentTeamName={match.awayTeamName} stats={belezaReginaStats} />
      <section className="space-y-3"><SectionHeader title="東京NB、広島レジーナに3-1で勝利" eyebrow="MATCH REVIEW" />{belezaReginaReview.map((paragraph) => <p key={paragraph} className="text-[14px] leading-relaxed text-text-primary">{paragraph}</p>)}</section>
    </div>
  );
}

function BelezaReginaLeagueDetail() {
  const match = belezaReginaLeagueMatch;
  return (
    <div className="space-y-8 pb-4">
      <Link href="/beleza" className="text-[13px] font-bold text-deep-green">← 戻る</Link>
      <h1 className="text-[15px] font-bold text-text-primary">試合終了</h1>
      <ArchivedMatchHero competition={match.competition} dateLabel={match.dateLabel} resultLabel="win"
        homeTeamName={match.homeTeamName} awayTeamName={match.awayTeamName}
        homeScore={match.homeScore} awayScore={match.awayScore} kickoffLabel={match.kickoffLabel}
        kickoffCaption="実際のKICK OFF" venue={match.venue} halfScores={belezaReginaLeagueHalfScores} goals={belezaReginaLeagueGoals} />
      <BelezaLiveOfficialLineups belezaTeam={belezaTeam} belezaLineup={belezaReginaLeagueActualLineup}
        opponentTeam={reginaTeam} opponentLineup={reginaLeagueActualLineup}
        caption="公式発表されたStarting XI・ベンチです。両チームの開始時フォーメーションは未確認のため掲載していません。" />
      <p className="text-[13px] text-text-secondary">監督：東京NB 楠瀬 直木 ／ 広島 赤井 秀一</p>
      <MatchRecord homeTeamName={match.homeTeamName} awayTeamName={match.awayTeamName}
        goals={belezaReginaLeagueGoals} cards={belezaReginaLeagueCards}
        substitutions={belezaReginaLeagueSubstitutions} officialRecord={belezaReginaLeagueOfficialRecord}
        officialSourceLabel="WEリーグ公式 試合記録" />
      <p className="text-[12px] text-text-secondary">警告・退場：両チームなし。46*′はハーフタイム中の交代を示します。</p>
      <BelezaMatchStats belezaTeamName={belezaTeam.name} opponentTeamName={reginaTeam.name} stats={belezaReginaLeagueStats} />
    </div>
  );
}

function BelezaElfenLeagueDetail() {
  const match = belezaElfenLeagueMatch;
  return (
    <div className="space-y-8 pb-4">
      <Link href="/beleza" className="text-[13px] font-bold text-deep-green">← 戻る</Link>
      <h1 className="text-[15px] font-bold text-text-primary">試合終了</h1>
      <ArchivedMatchHero competition={match.competition} dateLabel={match.dateLabel} resultLabel="win"
        homeTeamName={match.homeTeamName} awayTeamName={match.awayTeamName}
        homeScore={match.homeScore} awayScore={match.awayScore} kickoffLabel={match.kickoffLabel}
        kickoffCaption="実際のKICK OFF" venue={match.venue} halfScores={belezaElfenLeagueHalfScores} goals={belezaElfenLeagueGoals} />
      <section>
        <SectionHeader title="実際の並び" eyebrow="FORMATION" />
        <div className="border-y border-border bg-surface px-3 py-4">
          <FormationPitch team={belezaTeam} lineup={belezaElfenLeagueFormation} idPrefix="elfen-league-actual" />
        </div>
      </section>
      <MatchRecord homeTeamName={match.homeTeamName} awayTeamName={match.awayTeamName}
        goals={belezaElfenLeagueGoals} substitutions={belezaElfenLeagueSubstitutions}
        officialRecord={belezaElfenLeagueOfficialRecord} officialSourceLabel="WEリーグ公式 試合記録" />
      <p className="text-[12px] text-text-secondary">交代はベレーザのみ掲載。HTはハーフタイム中の交代。警告：90分 眞城美春（繰り返しの違反）。</p>
      <section className="space-y-3">
        <SectionHeader title={belezaElfenLeagueReviewTitle} eyebrow="MATCH REVIEW" />
        {belezaElfenLeagueReview.map((paragraph) => <p key={paragraph} className="text-[14px] leading-relaxed text-text-primary">{paragraph}</p>)}
      </section>
    </div>
  );
}

function BelezaCerezoLeagueDetail() {
  const match = belezaCerezoLeagueMatch;
  return (
    <div className="space-y-8 pb-4">
      <Link href="/beleza" className="text-[13px] font-bold text-deep-green">← 戻る</Link>
      <h1 className="text-[15px] font-bold text-text-primary">試合終了</h1>
      <ArchivedMatchHero competition={match.competition} dateLabel={match.dateLabel} resultLabel="loss"
        homeTeamName={match.homeTeamName} awayTeamName={match.awayTeamName}
        homeScore={match.homeScore} awayScore={match.awayScore} kickoffLabel={match.kickoffLabel}
        kickoffCaption="実際のKICK OFF" venue={match.venue} halfScores={belezaCerezoLeagueHalfScores} goals={belezaCerezoLeagueGoals} />
      <BelezaLiveOfficialLineups belezaTeam={belezaTeam} belezaLineup={belezaCerezoLeagueActualLineup}
        opponentTeam={cerezoOsakaYanmarTeam} opponentLineup={cerezoLeagueActualLineup}
        caption="公式記録のStarting XI・ベンチです。両チームの開始時フォーメーションは未確認のため掲載していません。" />
      <p className="text-[13px] text-text-secondary">監督：東京NB 楠瀬 直木 ／ C大阪 松田 岳夫</p>
      <MatchRecord homeTeamName={match.homeTeamName} awayTeamName={match.awayTeamName}
        goals={belezaCerezoLeagueGoals} cards={belezaCerezoLeagueCards}
        substitutions={belezaCerezoLeagueSubstitutions} officialRecord={belezaCerezoLeagueOfficialRecord}
        officialSourceLabel="WEリーグ公式 試合記録" />
      <p className="text-[12px] text-text-secondary">警告・退場：両チームなし。HTはハーフタイム中の交代。FKは直接FKと間接FKの合計です。</p>
      <BelezaMatchStats belezaTeamName={belezaTeam.name} opponentTeamName={cerezoOsakaYanmarTeam.name} stats={belezaCerezoLeagueStats} />
      <section className="space-y-3">
        <SectionHeader title={belezaCerezoLeagueReviewTitle} eyebrow="MATCH REVIEW" />
        {belezaCerezoLeagueReview.map((paragraph) => <p key={paragraph} className="text-[14px] leading-relaxed text-text-primary">{paragraph}</p>)}
      </section>
      {belezaCerezoLeagueViewerNotes.length > 0 && (
        <section aria-label="観戦所感" className="space-y-3">
          <SectionHeader title="観戦所感" eyebrow="VIEWER NOTES" />
          {belezaCerezoLeagueViewerNotes.map((paragraph) => <p key={paragraph} className="text-[14px] leading-relaxed text-text-primary">{paragraph}</p>)}
        </section>
      )}
    </div>
  );
}

function BelezaStellaLeagueDetail() {
  const match = belezaStellaLeagueMatch;
  return (
    <div className="space-y-8 pb-4">
      <Link href="/beleza" className="text-[13px] font-bold text-deep-green">← 戻る</Link>
      <h1 className="text-[15px] font-bold text-text-primary">試合終了</h1>
      <ArchivedMatchHero competition={match.competition} dateLabel={match.dateLabel} resultLabel="loss"
        homeTeamName={match.homeTeamName} awayTeamName={match.awayTeamName}
        homeScore={match.homeScore} awayScore={match.awayScore} kickoffLabel={match.kickoffLabel}
        kickoffCaption="実際のKICK OFF" venue={match.venue} halfScores={belezaStellaLeagueHalfScores} goals={belezaStellaLeagueGoals} />
      <BelezaLiveOfficialLineups belezaTeam={belezaTeam} belezaLineup={belezaStellaLeagueActualLineup}
        opponentTeam={stellaLeagueTeam} opponentLineup={stellaLeagueActualLineup}
        caption="公式メンバー表の先発・控えです。ポジションは公式の登録表記で、両チームの開始時フォーメーションは公式に確認できないため図示していません。" />
      <p className="text-[13px] text-text-secondary">監督：東京NB {belezaStellaLeagueManagers.beleza} ／ N相模原 {belezaStellaLeagueManagers.opponent}</p>
      <MatchRecord homeTeamName={match.homeTeamName} awayTeamName={match.awayTeamName}
        goals={belezaStellaLeagueGoals} cards={belezaStellaLeagueCards}
        substitutions={belezaStellaLeagueSubstitutions} officialRecord={belezaStellaLeagueOfficialRecord}
        officialSourceLabel="WEリーグ公式 試合ページ" />
      <p className="text-[12px] text-text-secondary">警告：82分 樋渡 百花（東京NB）。退場：なし。</p>
      <BelezaMatchStats belezaTeamName={belezaTeam.name} opponentTeamName={stellaLeagueTeam.name} stats={belezaStellaLeagueStats} />
      <p className="text-[12px] text-text-secondary">シュート・FK・CKは<a className="underline" href={match.sourceUrl} target="_blank" rel="noopener noreferrer">WEリーグ公式試合ページ</a>の記録欄の表記です。</p>
      <section className="space-y-3">
        <SectionHeader title={belezaStellaLeagueReviewTitle} eyebrow="MATCH REVIEW" />
        {belezaStellaLeagueReview.map((paragraph) => <p key={paragraph} className="text-[14px] leading-relaxed text-text-primary">{paragraph}</p>)}
        <p className="text-[12px] text-text-secondary">相手側コメントの出典：<a className="underline" href={stellaPostMatchCommentUrl} target="_blank" rel="noopener noreferrer">ノジマステラ神奈川相模原 公式 試合結果および監督・選手コメント</a>（要約）。</p>
      </section>
      {belezaStellaLeagueViewerNotes.length > 0 && (
        <section className="space-y-3">
          <SectionHeader title="観戦者の所感" eyebrow="VIEWER NOTES" />
          {belezaStellaLeagueViewerNotes.map((paragraph) => <p key={paragraph} className="text-[14px] leading-relaxed text-text-primary">{paragraph}</p>)}
        </section>
      )}
    </div>
  );
}

function BelezaOmiyaLeagueDetail() {
  const match = belezaOmiyaLeagueMatch;
  return (
    <div className="space-y-8 pb-4">
      <Link href="/beleza" className="text-[13px] font-bold text-deep-green">← 戻る</Link>
      <h1 className="text-[15px] font-bold text-text-primary">試合終了</h1>
      <ArchivedMatchHero competition={match.competition} dateLabel={match.dateLabel} resultLabel="win"
        homeTeamName={match.homeTeamName} awayTeamName={match.awayTeamName}
        homeScore={match.homeScore} awayScore={match.awayScore} kickoffLabel={match.kickoffLabel}
        kickoffCaption="実際のKICK OFF" venue={match.venue} halfScores={belezaOmiyaLeagueHalfScores} goals={belezaOmiyaLeagueGoals} />
      <section>
        <SectionHeader title="観戦・提供情報に基づく配置" eyebrow="FORMATION" />
        <div className="border-y border-border bg-surface px-3 py-4">
          <FormationPitch team={belezaTeam} lineup={belezaOmiyaLeagueFormation} idPrefix="omiya-league-observed" />
        </div>
        <p className="mt-2 text-[11px] leading-relaxed text-text-secondary">東京NBの配置は観戦・提供情報に基づく3-4-2-1です。各ラインは画面左から右の並びで、公式記録の登録ポジションとは区別しています。大宮の開始時配置は未確認のため図示していません。</p>
      </section>
      <BelezaLiveOfficialLineups belezaTeam={belezaTeam} belezaLineup={belezaOmiyaLeagueActualLineup}
        opponentTeam={omiyaLeagueTeam} opponentLineup={omiyaLeagueActualLineup}
        caption="公式記録のStarting XI・ベンチです。登録ポジションは公式記録の表記に従っています。" />
      <p className="text-[13px] text-text-secondary">監督：東京NB 楠瀬 直木 ／ 大宮 柳井 里奈</p>
      <MatchRecord homeTeamName={match.homeTeamName} awayTeamName={match.awayTeamName}
        goals={belezaOmiyaLeagueGoals} cards={belezaOmiyaLeagueCards}
        substitutions={belezaOmiyaLeagueSubstitutions} officialRecord={belezaOmiyaLeagueOfficialRecord}
        officialSourceLabel="WEリーグ公式 試合記録" />
      <p className="text-[12px] text-text-secondary">警告・退場：両チームとも公式記録に記載なし。HTはハーフタイム中の交代です。</p>
      <BelezaMatchStats belezaTeamName={belezaTeam.name} opponentTeamName={omiyaLeagueTeam.name} stats={belezaOmiyaLeagueStats} />
      <p className="text-[12px] text-text-secondary">FKは<a className="underline" href="https://weleague.jp/matches/2026103135/" target="_blank" rel="noopener noreferrer">WEリーグ公式試合ページ</a>の表記（東京NB 1／大宮 2）を採用しています。</p>
      <section className="space-y-3">
        <SectionHeader title={belezaOmiyaLeagueReviewTitle} eyebrow="MATCH REVIEW" />
        {belezaOmiyaLeagueReview.map((paragraph) => <p key={paragraph} className="text-[14px] leading-relaxed text-text-primary">{paragraph}</p>)}
      </section>
      {belezaOmiyaLeagueViewerNotes.length > 0 && (
        <section className="space-y-3">
          <SectionHeader title="観戦者の所感" eyebrow="VIEWER NOTES" />
          {belezaOmiyaLeagueViewerNotes.map((paragraph) => <p key={paragraph} className="text-[14px] leading-relaxed text-text-primary">{paragraph}</p>)}
        </section>
      )}
    </div>
  );
}

function BelezaNiigataLeagueDetail() {
  const match = belezaNiigataLeagueMatch;
  return (
    <div className="space-y-8 pb-4">
      <Link href="/beleza" className="text-[13px] font-bold text-deep-green">← 戻る</Link>
      <h1 className="text-[15px] font-bold text-text-primary">試合終了</h1>
      <ArchivedMatchHero competition={match.competition} dateLabel={match.dateLabel} resultLabel="win"
        homeTeamName={match.homeTeamName} awayTeamName={match.awayTeamName}
        homeScore={match.homeScore} awayScore={match.awayScore} kickoffLabel={match.kickoffLabel}
        kickoffCaption="実際のKICK OFF" venue={match.venue} halfScores={belezaNiigataLeagueHalfScores} goals={belezaNiigataLeagueGoals} />
      <section>
        <SectionHeader title="ユーザー提供の配置情報に基づく再現" eyebrow="FORMATION" />
        <div className="border-y border-border bg-surface px-3 py-4">
          <FormationPitch team={belezaTeam} lineup={belezaNiigataLeagueFormation} idPrefix="niigata-league-provided" />
        </div>
        <p className="mt-2 text-[11px] leading-relaxed text-text-secondary">東京NBの開始時の配置を、ユーザー提供の配置情報に基づき3-4-2-1で再現しています（公式発表のフォーメーションではありません）。各ラインは画面左から右の並びで、公式記録の登録ポジション（下のメンバー表）とは区別しています。試合中の配置変更は反映していません。新潟Lの開始時配置は確認できないため図示していません。</p>
      </section>
      <BelezaLiveOfficialLineups belezaTeam={belezaTeam} belezaLineup={belezaNiigataLeagueActualLineup}
        opponentTeam={niigataLeagueTeam} opponentLineup={niigataLeagueActualLineup}
        caption="公式記録の先発・控えです。ポジションは公式記録の登録表記です。" />
      <p className="text-[13px] text-text-secondary">監督：東京NB {belezaNiigataLeagueManagers.beleza} ／ 新潟L {belezaNiigataLeagueManagers.opponent}</p>
      <MatchRecord homeTeamName={match.homeTeamName} awayTeamName={match.awayTeamName}
        goals={belezaNiigataLeagueGoals} cards={belezaNiigataLeagueCards}
        substitutions={belezaNiigataLeagueSubstitutions} officialRecord={belezaNiigataLeagueOfficialRecord}
        officialSourceLabel="WEリーグ公式 試合記録（PDF）" />
      <p className="text-[12px] text-text-secondary">警告・退場：両チームとも公式記録に記載なし。HTはハーフタイム中の交代です。</p>
      <BelezaMatchStats belezaTeamName={belezaTeam.name} opponentTeamName={niigataLeagueTeam.name} stats={belezaNiigataLeagueStats} />
      <p className="text-[12px] text-text-secondary">シュート・FK・CKは<a className="underline" href={match.sourceUrl} target="_blank" rel="noopener noreferrer">WEリーグ公式試合ページ</a>・<a className="underline" href={match.recordPdfUrl} target="_blank" rel="noopener noreferrer">公式記録PDF</a>の表記です（FKは直接FKと間接FKの合計）。</p>
      <section className="space-y-3">
        <SectionHeader title={belezaNiigataLeagueReviewTitle} eyebrow="MATCH REVIEW" />
        {belezaNiigataLeagueReview.map((paragraph) => <p key={paragraph} className="text-[14px] leading-relaxed text-text-primary">{paragraph}</p>)}
        <p className="text-[12px] text-text-secondary">公式情報：<a className="underline" href={match.sourceUrl} target="_blank" rel="noopener noreferrer">WEリーグ公式 試合ページ</a>・<a className="underline" href={match.recordPdfUrl} target="_blank" rel="noopener noreferrer">公式記録PDF</a>。試合写真は利用条件を確認できないため転載していません。</p>
      </section>
      {belezaNiigataLeagueViewerNotes.length > 0 && (
        <section className="space-y-3">
          <SectionHeader title="観戦者の所感" eyebrow="VIEWER NOTES" />
          {belezaNiigataLeagueViewerNotes.map((paragraph) => <p key={paragraph} className="text-[14px] leading-relaxed text-text-primary">{paragraph}</p>)}
        </section>
      )}
    </div>
  );
}

function BelezaInacLeagueDetail() {
  const match = belezaInacLeagueMatch;
  return (
    <div className="space-y-8 pb-4">
      <Link href="/beleza" className="text-[13px] font-bold text-deep-green">← 戻る</Link>
      <h1 className="text-[15px] font-bold text-text-primary">試合終了</h1>
      <ArchivedMatchHero competition={match.competition} dateLabel={match.dateLabel} resultLabel="win"
        homeTeamName={match.homeTeamName} awayTeamName={match.awayTeamName}
        homeScore={match.homeScore} awayScore={match.awayScore} kickoffLabel={belezaInacOfficialRecord.kickoff}
        kickoffCaption="実際のKICK OFF" venue={match.venue} halfScores={belezaInacHalfScores} goals={belezaInacGoals} />
      <p className="text-[12px] text-text-secondary">予定キックオフ {match.scheduledKickoff}</p>

      <section>
        <SectionHeader title="フォーメーション" eyebrow="FORMATION" />
        <p className="mb-3 text-[12px] leading-relaxed text-text-secondary">
          現地観戦に基づく配置。ピッチ上端が攻撃方向（↑）です。左右は各チームの攻撃方向から見た並びです。
        </p>
        <div className="grid gap-6 border-y border-border bg-surface px-3 py-4 sm:grid-cols-2">
          <FormationPhasePicker team={belezaTeam} phases={belezaInacFormationPhases} />
          <FormationPhasePicker team={inacKobeTeam} phases={inacFormationPhases} />
        </div>
      </section>

      <BelezaLiveOfficialLineups belezaTeam={belezaTeam} belezaLineup={belezaInacActualLineup}
        opponentTeam={inacKobeTeam} opponentLineup={inacLeagueActualLineup}
        caption="公式記録の先発・控えです。ポジションは公式記録の登録表記です。" />
      <p className="text-[13px] text-text-secondary">監督：ベレーザ 楠瀬 直木 ／ INAC神戸 宮本 ともみ</p>
      <MatchRecord homeTeamName={match.homeTeamName} awayTeamName={match.awayTeamName}
        goals={belezaInacGoals} cards={belezaInacCards}
        substitutions={belezaInacSubstitutions} officialRecord={belezaInacOfficialRecord}
        officialSourceLabel="WE LEAGUE Data Site 公式記録" />
      <p className="text-[12px] text-text-secondary">両チームとも警告・退場なし。46分の * はハーフタイムの交代を示します。</p>
      <BelezaMatchStats belezaTeamName={match.homeTeamName} opponentTeamName={match.awayTeamName} stats={belezaInacStats} />

      <section className="space-y-3">
        <SectionHeader title={belezaInacReviewTitle} eyebrow="MATCH REVIEW" />
        <p className="text-[14px] leading-relaxed text-text-primary">
          日テレ・東京ヴェルディベレーザは11月23日、味の素フィールド西が丘でINAC神戸レオネッサに6–0で勝利した。前半に樋渡百花が2点を挙げ、後半に樋渡がさらに3点、塩越柚歩が1点を加えた。
        </p>
        <p className="text-[12px] leading-relaxed text-text-secondary">
          得点者と時刻はWEリーグ公式記録に基づきます。プレーの経過とアシストの記載は現地観戦メモに基づきます。
        </p>
        <ol className="space-y-3">
          {belezaInacGoalNotes.map(({ minute, play, assist, recordNote }, index) => (
            <li key={minute} className="border-b border-border pb-3">
              <h3 className="text-[14px] font-extrabold text-text-primary">
                {Number.parseInt(minute, 10)}分｜{belezaInacGoals[index].scorer}（{index + 1}–0）
              </h3>
              <p className="text-[14px] leading-relaxed text-text-primary">{play}</p>
              {assist && <p className="text-[12px] text-text-secondary">アシスト（現地観戦メモ） {assist}</p>}
              {recordNote && <p className="text-[12px] text-text-secondary">{recordNote}</p>}
            </li>
          ))}
        </ol>
        <p className="text-[12px] leading-relaxed text-text-secondary">
          <a className="underline" href={belezaInacRecordPdfUrl}>WEリーグ公式記録PDF</a> ／{" "}
          <a className="underline" href={match.sourceUrl}>WEリーグ公式試合詳細</a> ／{" "}
          <a className="underline" href={match.clubUrl}>ベレーザ公式試合結果</a>
        </p>
      </section>
      <section className="space-y-3">
        <SectionHeader title="現地観戦による戦術メモ" eyebrow="TACTICAL NOTES" />
        {belezaInacTacticalNotes.map((note) => <p key={note} className="text-[14px] leading-relaxed text-text-primary">{note}</p>)}
      </section>
    </div>
  );
}

function BelezaSendaiLeagueDetail() {
  const match = belezaSendaiLeagueMatch;
  return (
    <div className="space-y-8 pb-4">
      <Link href="/beleza" className="text-[13px] font-bold text-deep-green">← 戻る</Link>
      <h1 className="text-[15px] font-bold text-text-primary">試合終了</h1>
      <ArchivedMatchHero competition={match.competition} dateLabel={match.dateLabel} resultLabel="win"
        homeTeamName={match.homeTeamName} awayTeamName={match.awayTeamName}
        homeScore={match.homeScore} awayScore={match.awayScore} kickoffLabel={match.kickoffLabel}
        kickoffCaption="実際のKICK OFF" venue={match.venue} halfScores={belezaSendaiLeagueHalfScores} goals={belezaSendaiLeagueGoals} />
      <section>
        <SectionHeader title="参考フォーメーション（3-4-2-1・非公式）" eyebrow="FORMATION" />
        <div className="border-y border-border bg-surface px-3 py-4">
          <FormationPitch team={belezaTeam} lineup={belezaSendaiLeagueFormation} idPrefix="sendai-league-reference" />
        </div>
        <p className="mt-2 text-[11px] leading-relaxed text-text-secondary">東京NBの配置を参考として3-4-2-1で示しています。公式発表のフォーメーションではなく、開始時の配置として確定した情報でもありません（公式記録・クラブ公式ページには配置図の掲載がありません）。各ラインは画面左から右の並びで、公式記録の登録ポジション（下のメンバー表）とは区別しています。試合中の配置変更は反映していません。仙台の開始時配置は未確認のため図示していません。</p>
      </section>
      <BelezaLiveOfficialLineups belezaTeam={belezaTeam} belezaLineup={belezaSendaiLeagueActualLineup}
        opponentTeam={sendaiLeagueTeam} opponentLineup={sendaiLeagueActualLineup}
        caption="公式記録の先発・控えです。ポジションは公式記録の登録表記です。" />
      <p className="text-[13px] text-text-secondary">監督：東京NB {belezaSendaiLeagueManagers.beleza} ／ 仙台 {belezaSendaiLeagueManagers.opponent}</p>
      <MatchRecord homeTeamName={match.homeTeamName} awayTeamName={match.awayTeamName}
        goals={belezaSendaiLeagueGoals} cards={belezaSendaiLeagueCards}
        substitutions={belezaSendaiLeagueSubstitutions} officialRecord={belezaSendaiLeagueOfficialRecord}
        officialSourceLabel="WEリーグ公式 試合記録（PDF）" />
      <p className="text-[12px] text-text-secondary">警告・退場：両チームとも公式記録に記載なし。HTはハーフタイム中の交代です。90+3分のオウンゴールは公式記録で仙台の得点として記録されています（東京NB側の選手名は記載なし）。</p>
      <BelezaMatchStats belezaTeamName={belezaTeam.name} opponentTeamName={sendaiLeagueTeam.name} stats={belezaSendaiLeagueStats} />
      <p className="text-[12px] text-text-secondary">シュート・FK・CKは<a className="underline" href={match.dataUrl} target="_blank" rel="noopener noreferrer">WEリーグ公式データ</a>・<a className="underline" href={match.recordPdfUrl} target="_blank" rel="noopener noreferrer">公式記録PDF</a>の表記です（FKは直接FKと間接FKの合計）。</p>
      <section className="space-y-3">
        <SectionHeader title={belezaSendaiLeagueReviewTitle} eyebrow="MATCH REVIEW" />
        {belezaSendaiLeagueReview.map((paragraph) => <p key={paragraph} className="text-[14px] leading-relaxed text-text-primary">{paragraph}</p>)}
        <p className="text-[12px] text-text-secondary">公式情報：<a className="underline" href={match.sourceUrl} target="_blank" rel="noopener noreferrer">東京ヴェルディ公式 試合結果</a>・<a className="underline" href={match.dataUrl} target="_blank" rel="noopener noreferrer">WEリーグ公式データ</a>・<a className="underline" href={match.recordPdfUrl} target="_blank" rel="noopener noreferrer">公式記録PDF</a>。試合写真は利用条件を確認できないため転載していません。</p>
      </section>
      {belezaSendaiLeagueViewerNotes.length > 0 && (
        <section className="space-y-3">
          <SectionHeader title="観戦者の所感" eyebrow="VIEWER NOTES" />
          {belezaSendaiLeagueViewerNotes.map((paragraph) => <p key={paragraph} className="text-[14px] leading-relaxed text-text-primary">{paragraph}</p>)}
        </section>
      )}
    </div>
  );
}

function BelezaChukyoDetail() {
  const match = chukyoMatch;
  return (
    <div className="space-y-8 pb-4">
      <Link href="/beleza" className="text-[13px] font-bold text-deep-green">← 戻る</Link>
      <h1 className="text-[15px] font-bold text-text-primary">試合終了</h1>
      <ArchivedMatchHero competition={match.competition} dateLabel={match.dateLabel} resultLabel="win"
        homeTeamName={match.homeTeamName} awayTeamName={match.awayTeamName}
        homeScore={match.homeScore} awayScore={match.awayScore} kickoffLabel="14:10"
        kickoffCaption="実際のKICK OFF" hideHomeAwayLabel venue={match.venue} halfScores={chukyoHalfScores} goals={chukyoGoals} />
      <p className="text-[12px] text-text-secondary">予定キックオフ14:00。雷のため開始が10分遅れました。</p>
      <BelezaLiveOfficialLineups belezaTeam={belezaTeam} belezaLineup={chukyoBelezaLineup}
        opponentTeam={chukyoTeam} opponentLineup={chukyoOpponentLineup}
        caption="JFA公式記録の登録ポジションによる先発・控えです。実際の配置は未確認です。" />
      <p className="text-[13px] text-text-secondary">監督：ベレーザ 楠瀬 直木 ／ 中京大学 大家 利之</p>
      <MatchRecord homeTeamName={match.homeTeamName} awayTeamName={match.awayTeamName}
        goals={chukyoGoals} cards={[]} substitutions={chukyoSubstitutions} officialRecord={chukyoOfficialRecord}
        officialSourceLabel="JFA公式記録PDF" />
      <p className="text-[12px] text-text-secondary">警告・退場は公式記録に記載なし。46分の * はハーフタイムの交代です。</p>
      <section>
        <SectionHeader title="試合スタッツ" eyebrow="MATCH STATS" />
        <div className="border-y border-border bg-surface px-3 py-3">
          <p className="mb-2 text-[12px] text-text-secondary">ベレーザ ／ 中京大学</p>
          {chukyoStats.map(([label, home, away]) => <div key={label} className="flex justify-between gap-3 border-b border-border py-1.5 text-[13px] last:border-b-0"><span>{label}</span><span className="tabular-nums">{home} ／ {away}</span></div>)}
        </div>
        <p className="mt-2 text-[11px] text-text-secondary">JFA公式記録のチーム合計。オフサイド欄は間接FKの内数として公式記録の列順で表示しています。</p>
      </section>
      <section className="space-y-3">
        <SectionHeader title="8得点で3回戦へ" eyebrow="MATCH REVIEW" />
        <p className="text-[14px] leading-relaxed text-text-primary">ベレーザは3分に北村菜々美が先制し、前半に3得点。後半に5点を加えて中京大学に8–0で勝利し、皇后杯3回戦へ進出した。ダネル・タンと式田和がそれぞれ2得点。途中出場の式田が2点、青木夕菜が1点を挙げた。</p>
        <p className="text-[12px] text-text-secondary"><a className="underline" href={match.sourceUrl}>JFA公式記録PDF</a> ／ <a className="underline" href="https://www.jfa.jp/match/empressscup_2026/match_page/m24.html">JFA試合詳細</a> ／ <a className="underline" href="https://www.verdy.co.jp/beleza/match/info/20261128024/result">ベレーザ公式結果</a></p>
      </section>
    </div>
  );
}

function BelezaEmpressCerezoDetail() {
  const match = empressCerezoMatch;
  return <div className="space-y-8 pb-4">
    <Link href="/beleza" className="text-[13px] font-bold text-deep-green">← 戻る</Link>
    <h1 className="text-[15px] font-bold text-text-primary">試合終了（延長戦）</h1>
    <ArchivedMatchHero competition={match.competition} dateLabel={match.dateLabel} resultLabel="win"
      homeTeamName={match.homeTeamName} awayTeamName={match.awayTeamName} homeScore={match.homeScore} awayScore={match.awayScore}
      kickoffLabel="13:00" hideHomeAwayLabel venue={match.venue} halfScores={empressCerezoHalfScores} goals={empressCerezoGoals} />
    <p className="text-[12px] text-text-secondary">延長前半 0-0 ／ 延長後半 0-1。延長戦の末、ベレーザが準々決勝へ進出。</p>
    <BelezaLiveOfficialLineups belezaTeam={belezaTeam} belezaLineup={empressCerezoBelezaLineup} opponentTeam={cerezoOsakaYanmarTeam}
      opponentLineup={empressCerezoOpponentLineup} caption="JFA公式記録の登録ポジションによる先発・控えです。布陣と左右順は未確認です。" />
    <p className="text-[13px] text-text-secondary">監督：セレッソ 松田 岳夫 ／ ベレーザ 楠瀬 直木</p>
    <MatchRecord homeTeamName={match.homeTeamName} awayTeamName={match.awayTeamName} goals={empressCerezoGoals} cards={empressCerezoCards}
      substitutions={empressCerezoSubstitutions} officialRecord={empressCerezoOfficialRecord} officialSourceLabel="JFA公式記録PDF" />
    <p className="text-[12px] text-text-secondary">HTはハーフタイム、延長後半開始は延長ハーフタイムの交代です。</p>
    <section><SectionHeader title="試合スタッツ" eyebrow="MATCH STATS" />
      <div className="border-y border-border bg-surface px-3 py-3"><p className="mb-2 text-[12px] text-text-secondary">セレッソ ／ ベレーザ</p>
        {empressCerezoStats.map(([label, home, away]) => <div key={label} className="flex justify-between gap-3 border-b border-border py-1.5 text-[13px] last:border-b-0"><span>{label}</span><span className="tabular-nums">{home} ／ {away}</span></div>)}
      </div><p className="mt-2 text-[11px] text-text-secondary">延長を含むJFA公式記録のチーム合計。オフサイドは間接FKの内数です。</p></section>
    <section className="space-y-3"><SectionHeader title="延長戦を制し準々決勝へ" eyebrow="MATCH REVIEW" />
      <p className="text-[14px] leading-relaxed text-text-primary">28分に荻久保優里が先制。71分に塩越柚歩が追いつき、延長後半107分に氏原里穂菜が勝ち越して、ベレーザが2–1で勝利した。</p>
      <p className="text-[12px] text-text-secondary"><a className="underline" href={match.sourceUrl}>JFA公式試合ページ</a> ／ <a className="underline" href="https://www.jfa.jp/match/empressscup_2026/schedule_result/pdf/m36.pdf">JFA公式記録PDF</a></p>
    </section>
  </div>;
}

function BelezaEmpressOmiyaDetail() {
  const match = omiyaEmpressMatch;
  return <div className="space-y-8 pb-4"><Link href="/beleza" className="text-[13px] font-bold text-deep-green">← 戻る</Link><h1 className="text-[15px] font-bold">試合終了（延長・PK戦）</h1><ArchivedMatchHero competition={match.competition} dateLabel={match.dateLabel} resultLabel="loss" homeTeamName={match.homeTeamName} awayTeamName={match.awayTeamName} homeScore={match.homeScore} awayScore={match.awayScore} kickoffLabel="15:05" kickoffCaption="KICK OFF" hideHomeAwayLabel venue={match.venue} halfScores={{firstHalf: "0-0", secondHalf: "0-0"}} goals={omiyaEmpressGoals} /><p>延長前半 0-1 ／ 延長後半 1-0 ／ PK戦 3-2で大宮が勝利。ベレーザは準々決勝敗退。</p><p className="text-sm">PK戦：ベレーザ先攻。ベレーザ 19 塩越 ×、25 ダネル・タン ×、13 氏原 ○、14 眞城 ×、2 青木 ○ ／ 大宮 10 乗松 ×、8 阪口 ×、6 杉澤 ○、20 門脇 ○、5 岩下 ○。</p><BelezaLiveOfficialLineups belezaTeam={belezaTeam} belezaLineup={omiyaEmpressBelezaLineup} opponentTeam={omiyaEmpressTeam} opponentLineup={omiyaEmpressOpponentLineup} showPositions caption="JFA公式記録の登録ポジションによる先発・控えです。布陣と左右順は未確認です。" /><p className="text-sm">監督：大宮 柳井里奈 ／ ベレーザ 楠瀬直木</p><MatchRecord homeTeamName={match.homeTeamName} awayTeamName={match.awayTeamName} goals={omiyaEmpressGoals} cards={omiyaEmpressCards} substitutions={omiyaEmpressSubstitutions} officialRecord={omiyaEmpressOfficialRecord} officialSourceLabel="JFA公式記録PDF" /><p className="text-xs">前の試合が延長・PK戦となり、キックオフは15:05に変更。<a className="underline" href={match.sourceUrl}>JFA公式試合ページ</a></p></div>;
}
