import { KashimaResultPage } from "@/components/match/KashimaResultPage";
import { GambaFormationReview, GambaResultReview, GambaResultPage } from "@/components/match/GambaResultExtras";
import { MachidaEmperorFormationReview, MachidaEmperorResultReview } from "@/components/match/MachidaEmperorResultExtras";
import { KyotoFormationReview, KyotoResultReview } from "@/components/match/KyotoResultExtras";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getMatchDetail } from "@/lib/data/matches";
import { resolveMatchStatus } from "@/lib/match/status";
import { MatchScoreboard } from "@/components/match/MatchScoreboard";
import { PenaltyShootoutDetail } from "@/components/match/PenaltyShootoutDetail";
import { MatchMeta } from "@/components/match/MatchMeta";
import { FixtureMetaLine } from "@/components/match/FixtureMetaLine";
import { StrategyList } from "@/components/match/StrategyList";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { PredictedLineups } from "@/components/match/PredictedLineups";
import { VerdyLineupOptions } from "@/components/match/VerdyLineupOptions";
import { AlternativeFormationsList } from "@/components/match/AlternativeFormationsList";
import { OfficialLineups } from "@/components/match/OfficialLineups";
import { AvailabilityInfo } from "@/components/match/AvailabilityInfo";
import { PreviousMatchSummary } from "@/components/match/PreviousMatchSummary";
import { HalfTimeNote } from "@/components/match/HalfTimeNote";
import { ResultPendingNotice } from "@/components/match/ResultPendingNotice";
import { MatchRecord } from "@/components/match/MatchRecord";
import { ViewerReview, YokohamaFmPredictionCheck, YokohamaFmViewerReview } from "@/components/match/YokohamaFmResultExtras";
import { fukuokaViewerReview } from "@/lib/match/fukuoka-review";
import { NagasakiResultExtras } from "@/components/match/NagasakiResultExtras";
import { MitoFormationReview, MitoResultReview } from "@/components/match/MitoResultExtras";
import { MitoPreContent } from "@/components/match/MitoPreContent";
import { MachidaFormationReview, MachidaPredictionCheck, MachidaResultReview } from "@/components/match/MachidaResultExtras";
import { MachidaPreContent } from "@/components/match/MachidaPreContent";
import { NagoyaResultExtras } from "@/components/match/NagoyaResultExtras";
import { ShimizuResultExtras } from "@/components/match/ShimizuResultExtras";
import { AiGuidePanel } from "@/features/ai-guide/ui/AiGuidePanel";
import { LiveGuidePanel } from "@/features/ai-guide/ui/LiveGuidePanel";
import { AnalysisReportView } from "@/features/ai-guide/ui/AnalysisReportView";
import {
  getHalfTimeAnalysis,
  getPostMatchAnalysis,
} from "@/features/ai-guide/mockResponses";

export default async function MatchDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const match = await getMatchDetail(id);

  if (!match) {
    notFound();
  }

  const isGambaResult = match.id === "sched-gamba-j1";
  const isMachidaEmperor = match.id === "sched-machida-emperor";
  const isKyotoResult = match.id === "sched-kyoto";
  const isMitoResult = match.id === "sched-mito";
  const isMachidaResult = match.id === "sched-machida-j1";
  const displayStatus = resolveMatchStatus(match, new Date());
  // "result_pending"は表示専用の中間状態で、Match.statusへは入れない（元データのstatusのまま渡す）。
  const displayMatch =
    displayStatus === match.status || displayStatus === "result_pending" ? match : { ...match, status: displayStatus };

  const statusLabel = {
    scheduled: "試合前",
    live: "LIVE",
    half_time: "ハーフタイム",
    finished: "試合終了",
    result_pending: "結果確認中",
  }[displayStatus];

  // 開始時フォーメーションが公式で未確認の試合（両側未設定）では、ピッチ型の公式スタメン欄を出さない
  // （先発・ベンチはMATCH RECORDのSTARTING XIに掲載される）。
  const officialLineupsBlock = match.actualLineups && (match.actualLineups.home.formation || match.actualLineups.away.formation) && (
    <OfficialLineups
      homeTeam={match.homeTeam}
      awayTeam={match.awayTeam}
      lineups={match.actualLineups}
    />
  );

  // match-14は公式スタメン（actualLineups）反映済みのため、PREDICTED LINEUP／
  // FORMATION OPTIONSを非表示にする（predictedLineups/alternativeFormationsの
  // データ自体は削除しない）。他試合の表示条件は変更しない。
  const predictedLineupsBlock = match.id !== "match-14" && match.predictedLineups && (
    <PredictedLineups
      homeTeam={match.homeTeam}
      awayTeam={match.awayTeam}
      lineups={match.predictedLineups}
    />
  );

  // 対戦相手の対抗フォーメーション案（本命＝predictedLineups以外）。未設定の試合は
  // 従来どおりnullのまま、表示・型に影響しない。
  const alternativeFormationsBlock = match.id !== "match-14" && match.alternativeFormations && match.alternativeFormations.length > 0 && (
    <AlternativeFormationsList
      team={match.isVerdyHome ? match.awayTeam : match.homeTeam}
      formations={match.alternativeFormations}
    />
  );

  // 自チーム側の予想スタメン複数案（相手側の予想スタメンが未提供の試合専用）。
  // predictedLineupsとは独立したフィールドで、両方設定された試合は無い前提だが、
  // 念のためpredictedLineupsが無い試合でのみ表示する（表示の重複を避ける）。
  const verdyLineupOptionsBlock = !match.predictedLineups && match.verdyLineupOptions && match.verdyLineupOptions.length > 0 && (
    <VerdyLineupOptions
      team={match.isVerdyHome ? match.homeTeam : match.awayTeam}
      options={match.verdyLineupOptions}
    />
  );

  if (match.id === "sched-kashima-away" && displayStatus === "finished") return <KashimaResultPage match={displayMatch} />;
  if (isGambaResult && displayStatus === "finished") return <GambaResultPage match={displayMatch} />;

  return (
    <div className="space-y-6 pb-4">
      <div className="flex items-center justify-between">
        <Link href="/top" className="text-[13px] font-bold text-deep-green">
          ← 戻る
        </Link>
        <h1 className="text-[15px] font-bold text-text-primary">{statusLabel}</h1>
        <span className="w-8" />
      </div>

      {displayStatus === "scheduled" && (() => {
        const hasPreMatchContent =
          match.strategies.length > 0 ||
          Boolean(
            match.predictedLineups ||
              match.availability ||
              match.previousMatch ||
              (match.verdyLineupOptions && match.verdyLineupOptions.length > 0),
          );

        const overviewBlock = (
          <div>
            {match.fixtureMeta && (
              <div className="mb-3">
                <FixtureMetaLine meta={match.fixtureMeta} />
              </div>
            )}
            <MatchScoreboard match={displayMatch} />
            <div className="mt-4">
              <MatchMeta match={displayMatch} showCountdown={hasPreMatchContent} />
            </div>
          </div>
        );

        const fixtureInfoBlock = !hasPreMatchContent && match.matchNotes.length > 0 && (
          <section>
            <SectionHeader title="試合情報" eyebrow="MATCH INFO" />
            <div className="border-y border-border bg-surface px-3 py-3 text-[13px] text-text-primary">
              {match.matchNotes.map((note) => (
                <p key={note}>{note}</p>
              ))}
            </div>
          </section>
        );

        const strategyBlock = match.strategies.length > 0 && <StrategyList strategies={match.strategies} />;

        // 試合前短評（Editorial Layer）。予想スタメン等の事実データがある試合では
        // fixtureInfoBlock（MATCH INFO）が出ないため、matchNotesを独自分析として明示的に表示する。
        const previewBlock = hasPreMatchContent && match.matchNotes.length > 0 && (
          <section>
            <SectionHeader title="試合前短評" eyebrow="PRE-MATCH REVIEW" />
            <div className="space-y-2 border-y border-border bg-surface px-3 py-3 text-[13px] leading-relaxed text-text-primary">
              {match.matchNotes.map((note) => (
                <p key={note}>{note}</p>
              ))}
            </div>
          </section>
        );

        const availabilityBlock = match.availability && (
          <AvailabilityInfo availability={match.availability} />
        );

        const previousMatchBlock = match.previousMatch && (
          <PreviousMatchSummary previousMatch={match.previousMatch} />
        );

        const guideBlock = hasPreMatchContent && (
          <div>
            <AiGuidePanel match={displayMatch} />
            <details className="mt-4 border border-border bg-surface p-4">
              <summary className="cursor-pointer text-[13px] font-bold text-text-primary">
                もっと見る
              </summary>
              <div className="mt-4 space-y-4">
                <div>
                  <h3 className="text-[13px] font-bold text-text-primary">注目ポイント</h3>
                  <ul className="mt-1 list-disc space-y-0.5 pl-4">
                    {match.focusPoints.map((p) => (
                      <li key={p} className="text-[13px] text-text-primary">
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-[13px] font-bold text-text-primary">
                    東京ヴェルディの特徴
                  </h3>
                  <p className="mt-1 text-[13px] text-text-primary">
                    攻撃：{match.verdyProfile.characteristics.attack}
                  </p>
                  <p className="mt-1 text-[13px] text-text-primary">
                    守備：{match.verdyProfile.characteristics.defense}
                  </p>
                </div>
                <div>
                  <h3 className="text-[13px] font-bold text-text-primary">相手の特徴</h3>
                  <p className="mt-1 text-[13px] text-text-primary">
                    攻撃：{match.opponentProfile.characteristics.attack}
                  </p>
                  <p className="mt-1 text-[13px] text-text-primary">
                    守備：{match.opponentProfile.characteristics.defense}
                  </p>
                </div>
              </div>
            </details>
          </div>
        );

        return (
          <>
            {/*
              モバイル：既存の表示順（試合概要→三策→短評→予想スタメン→出場情報→前節→ガイド）を
              そのまま維持する専用ブロック。PC版とはCSS上で排他表示にし、DOM順序を変えない。
            */}
            <div className="space-y-8 lg:hidden">
              {overviewBlock}
              {fixtureInfoBlock}
              {strategyBlock}
              {previewBlock}
              {predictedLineupsBlock}
              {verdyLineupOptionsBlock}
              {alternativeFormationsBlock}
              {officialLineupsBlock}
              {availabilityBlock}
              {previousMatchBlock}
              {guideBlock}
            </div>

            {/*
              PC：左カラム（試合概要＋予想スタメン等）と右カラム（三策＋ガイド）を
              独立したgrid item（各1個）として分離し、三策の高さに予想スタメンが
              引っ張られないようにする。同じブロックを参照するのみでロジックの重複はない。
            */}
            <div className="hidden lg:grid lg:grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)] lg:items-start lg:gap-10">
              <div className="space-y-8">
                {overviewBlock}
                {fixtureInfoBlock}
                {predictedLineupsBlock}
                {verdyLineupOptionsBlock}
                {alternativeFormationsBlock}
                {officialLineupsBlock}
                {availabilityBlock}
                {previousMatchBlock}
              </div>
              <div className="space-y-8">
                {strategyBlock}
                {previewBlock}
                {guideBlock}
              </div>
            </div>
          </>
        );
      })()}

      {displayStatus === "live" && (
        <div className="space-y-8">
          <LiveGuidePanel match={displayMatch} />
          {officialLineupsBlock}
        </div>
      )}

      {displayStatus === "result_pending" && (
        <div className="space-y-8">
          <ResultPendingNotice />
          {officialLineupsBlock}
        </div>
      )}

      {displayStatus === "half_time" && (
        <div className="space-y-6 lg:grid lg:grid-cols-2 lg:items-start lg:gap-6 lg:space-y-0">
          <div className="space-y-6">
            <MatchScoreboard match={displayMatch} />
            {match.strategies.length > 0 && (
              <StrategyList
                strategies={match.strategies}
                showResult
                title="軍師の三策（前半終了時点）"
              />
            )}
            <HalfTimeNote matchId={match.id} />
            {officialLineupsBlock}
          </div>
          <section className="border border-border bg-surface p-4">
            <h2 className="text-[15px] font-bold text-text-primary">戦術軍師 β</h2>
            <AnalysisReportView state="ready" report={getHalfTimeAnalysis(match)} />
          </section>
        </div>
      )}

      {displayStatus === "finished" && (
        <div className="lg:grid lg:grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)] lg:items-start lg:gap-10">
          <div className="lg:col-start-1">
            {match.fixtureMeta && (
              <div className="mb-3">
                <FixtureMetaLine meta={match.fixtureMeta} />
              </div>
            )}
            <MatchScoreboard match={displayMatch} />
            <PenaltyShootoutDetail match={displayMatch} />
            {isGambaResult && <p className="mt-2 text-center text-xs tabular-nums text-text-secondary">前半 1–0 ／ 後半 0–0</p>}
            {isMachidaEmperor && <p className="mt-2 text-center text-xs tabular-nums text-text-secondary">前半 1–1 ／ 後半 2–1</p>}
            {isKyotoResult && <p className="mt-2 text-center text-xs tabular-nums text-text-secondary">前半 0–0 ／ 後半 1–0</p>}
            {isMitoResult && <p className="mt-2 text-center text-xs tabular-nums text-text-secondary">前半 0–0 ／ 後半 1–0</p>}
            {isMachidaResult && <p className="mt-2 text-center text-xs tabular-nums text-text-secondary">前半 2–0 ／ 後半 2–1</p>}
          </div>

          <div className="mt-8 lg:col-start-1 lg:mt-6">
            {predictedLineupsBlock}
            {verdyLineupOptionsBlock}
          </div>

          <div className="mt-8 lg:col-start-1 lg:mt-6">
            {isGambaResult ? <GambaFormationReview /> : isMachidaEmperor ? <MachidaEmperorFormationReview /> : isKyotoResult ? <KyotoFormationReview /> : isMitoResult ? <MitoFormationReview /> : isMachidaResult ? <MachidaFormationReview /> : officialLineupsBlock}
          </div>

          {match.id === "sched-yokohama-fm" && (
            <div className="mt-8 space-y-8 lg:col-start-1 lg:mt-6">
              <YokohamaFmViewerReview />
              <YokohamaFmPredictionCheck />
            </div>
          )}

          {match.id === "sched-fukuoka" && (
            <div className="mt-8 space-y-8 lg:col-start-1 lg:mt-6">
              <ViewerReview review={fukuokaViewerReview} />
            </div>
          )}

          {match.id === "sched-nagasaki" && (
            <div className="mt-8 lg:col-start-1 lg:mt-6"><NagasakiResultExtras /></div>
          )}

          {match.id === "sched-nagoya" && <div className="mt-8 lg:col-start-1 lg:mt-6"><NagoyaResultExtras /></div>}

          {match.id === "sched-shimizu" && <div className="mt-8 lg:col-start-1 lg:mt-6"><ShimizuResultExtras /></div>}

          {/* 三策の検証データが無い試合では、見出しだけの空セクションを出さない。 */}
          {match.strategies.length > 0 && (
            <div className="mt-10 lg:col-start-1 lg:mt-6">
              <StrategyList
                strategies={match.strategies}
                showResult
                title="軍師の三策 答え合わせ"
              />
            </div>
          )}

          {isMachidaResult && <div className="mt-8 lg:col-start-1 lg:mt-6"><MachidaPredictionCheck /></div>}

          <div className="mt-10 lg:col-start-2 lg:mt-0">
            {isGambaResult ? <GambaResultReview /> : isMachidaEmperor ? <MachidaEmperorResultReview /> : isKyotoResult ? <KyotoResultReview /> : isMitoResult ? <MitoResultReview /> : isMachidaResult ? <MachidaResultReview /> : <section className="section-reveal">
              <SectionHeader title="戦術軍師 β 試合総括" eyebrow="MATCH REVIEW" />
              <div className="border-y border-border bg-surface p-4">
                <AnalysisReportView state="ready" report={getPostMatchAnalysis(match)} />
              </div>
            </section>}
          </div>

          <div className="mt-8 lg:col-start-1 lg:mt-8">
            <MatchRecord
              homeTeamName={match.homeTeam.name}
              awayTeamName={match.awayTeam.name}
              goals={match.goals}
              cards={match.cards}
              substitutions={match.substitutions}
              matchStats={match.matchStats}
              officialRecord={match.officialRecord}
              officialSourceLabel={isMachidaEmperor ? "JFA Official Match Record" : undefined}
              actualLineups={match.actualLineups}
            />
            {isMitoResult && (
              <p className="mt-2 text-xs text-text-secondary">
                Jリーグデータサイトの公式記録ではキックオフ19:03、SHは水戸11・東京V2。試合サマリーは19:04、J STATSのシュートは15・6。
              </p>
            )}
          </div>

          {isMachidaResult && (
            <details className="mt-8 border border-border bg-surface p-4 lg:col-span-2">
              <summary className="cursor-pointer text-sm font-bold">公開時の町田戦プレビュー・予想・三策を見る</summary>
              <div className="mt-4 space-y-6"><MachidaPreContent /></div>
            </details>
          )}

          {isMitoResult && (
            <details className="mt-8 border border-border bg-surface p-4 lg:col-span-2">
              <summary className="cursor-pointer text-sm font-bold">公開時の水戸戦プレビュー・予想・三策を見る</summary>
              <div className="mt-4"><MitoPreContent /></div>
            </details>
          )}

          <div className="mt-8 lg:col-start-2 lg:mt-8">
            <details className="border border-border bg-surface p-4">
              <summary className="cursor-pointer text-[13px] font-bold text-text-primary">
                補助情報を見る
              </summary>
              <div className="mt-4 space-y-4">
                <div>
                  <h3 className="text-[13px] font-bold text-text-primary">注目ポイント</h3>
                  <ul className="mt-1 list-disc space-y-0.5 pl-4">
                    {match.focusPoints.map((p) => (
                      <li key={p} className="text-[13px] text-text-primary">
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-[13px] font-bold text-text-primary">
                    東京ヴェルディの特徴
                  </h3>
                  <p className="mt-1 text-[13px] text-text-primary">
                    攻撃：{match.verdyProfile.characteristics.attack}
                  </p>
                  <p className="mt-1 text-[13px] text-text-primary">
                    守備：{match.verdyProfile.characteristics.defense}
                  </p>
                </div>
                <div>
                  <h3 className="text-[13px] font-bold text-text-primary">相手の特徴</h3>
                  <p className="mt-1 text-[13px] text-text-primary">
                    攻撃：{match.opponentProfile.characteristics.attack}
                  </p>
                  <p className="mt-1 text-[13px] text-text-primary">
                    守備：{match.opponentProfile.characteristics.defense}
                  </p>
                </div>
              </div>
            </details>
          </div>
        </div>
      )}
    </div>
  );
}
