import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { FixtureMetaLine } from "@/components/match/FixtureMetaLine";
import { BelezaSeasonHistory } from "@/components/match/BelezaSeasonHistory";
import { UpcomingFixtureList } from "@/components/match/UpcomingFixtureList";
import { belezaTeam } from "@/lib/mock/beleza";
import { weLeagueStandings, kracieCupStandings } from "@/lib/mock/beleza-standings";
import { belezaFixtures, toBelezaSeasonHistoryEntry, toBelezaUpcomingMatch } from "@/lib/data/beleza-fixtures";
import { getLatestFinishedFixture, getNextFixture, getSeasonHistory, getUpcomingFixtures } from "@/lib/data/fixture-selectors";
import type { CommonFixture } from "@/lib/types/fixture";
import { getCategoryLiveFixture } from "@/lib/match/category-live-fixture";
import { getCategoryDetailHref } from "@/lib/data/category-match-details";
import { LiveMatchPanel } from "@/components/match/LiveMatchPanel";
import { LeagueStandingsTable } from "@/components/match/LeagueStandingsTable";
import { belezaElfenMatch } from "@/lib/mock/beleza";

/**
 * /beleza は BELEZA カテゴリーのトップページ。TOP TEAM（/top）と同じ情報設計で、
 * 「未来（NEXT MATCH / NEXT 5）→ 過去（LAST MATCH / SEASON HISTORY）」を分離して表示する。
 *
 * NEXT MATCH  … belezaFixtures内の直近確定試合（現在表示中の1試合スナップショット含む）
 * NEXT 5      … belezaUpcomingMatches
 * LAST MATCH  … belezaFixturesのうちstatus:"finished"の最新1件。detailMatchIdがある場合のみ
 *               /beleza/matches/[id] へリンクする（無い場合＝アーカイブ済みで詳細ページが
 *               belezaMatchの座を明け渡した節は、誤ったリンク先を作らずリンク化しない）。
 *
 * LAST MATCH の finished 判定に resolveMatchStatus を毎リクエスト使うため静的prerenderにしない。
 */
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "ベレーザ MATCH | Verdy Match Lab",
  description: "日テレ・東京ヴェルディベレーザの次戦・NEXT 5・直近の試合結果。",
};

export default function BelezaPage() {
  const now = new Date();
  const nextFixture = getNextFixture(belezaFixtures, now);
  const liveFixture = getCategoryLiveFixture(belezaFixtures, now);
  const nextDisplayFixture = nextFixture ? toBelezaUpcomingMatch(nextFixture) : undefined;
  const upcomingFixtures = getUpcomingFixtures(belezaFixtures, now, 5).map(toBelezaUpcomingMatch);
  const lastFixture = getLatestFinishedFixture(belezaFixtures);
  const history = getSeasonHistory(belezaFixtures).map(toBelezaSeasonHistoryEntry);
  // BELEZAが home の節は HOME=ベレーザ / AWAY=相手、away の節はその逆。
  const nextHomeName = nextDisplayFixture
    ? nextDisplayFixture.isHome
      ? belezaTeam.name
      : nextFixture.opponentName
    : null;
  const nextAwayName = nextDisplayFixture
    ? nextDisplayFixture.isHome
      ? nextFixture.opponentName
      : belezaTeam.name
    : null;

  const lastFinished = lastFixture !== undefined;
  const lastOpponentName = lastFixture?.opponentName ?? "";
  const belezaScore = lastFixture?.isHome ? lastFixture.score?.home ?? 0 : lastFixture?.score?.away ?? 0;
  const opponentScore = lastFixture?.isHome ? lastFixture.score?.away ?? 0 : lastFixture?.score?.home ?? 0;
  const lastResult = lastFixture ? toBelezaSeasonHistoryEntry(lastFixture).result :
    belezaScore === opponentScore ? "draw" : belezaScore > opponentScore ? "win" : "loss";

  return (
    <div className="space-y-8 pb-4">
      <div className="flex items-center justify-between">
        <Link href="/" className="text-[13px] font-bold text-deep-green">
          ← 戻る
        </Link>
        <h1 className="text-[15px] font-bold text-text-primary">BELEZA</h1>
        <span className="w-8" />
      </div>

      {liveFixture && <LiveMatchPanel fixture={liveFixture} detailHref={getCategoryDetailHref("beleza", liveFixture.detailMatchId)} teamName={belezaTeam.name} />}

      {nextDisplayFixture && nextHomeName && nextAwayName ? (
        <section className="border-y-2 border-fusion-black bg-surface-tint px-4 py-5 lg:px-8 lg:py-7">
          <p className="text-[11px] font-bold tracking-[0.2em] text-pioneer-gold-deep lg:text-[12px]">
            NEXT MATCH
          </p>
          <p className="mt-2 tabular-nums text-[15px] font-extrabold tracking-wide text-text-secondary lg:text-[17px]">
            {nextDisplayFixture.dateLabel}
          </p>

          <div className="mt-2">
            <FixtureMetaLine meta={nextDisplayFixture.fixtureMeta} />
          </div>

          {/* 正式名称が長いため truncate せず縦積み。左右（HOME/AWAY）の関係を明示する。 */}
          <div className="mt-4 flex flex-col items-center gap-1.5 text-center lg:mt-5">
            <p className="text-[16px] font-extrabold leading-snug text-text-primary lg:text-[22px]">
              {nextHomeName}
            </p>
            {!nextDisplayFixture.hideHomeAwayLabel && <p className="text-[10px] font-bold tracking-wide text-text-secondary lg:text-[11px]">
              HOME
            </p>}
            <p className="py-1 text-[13px] font-extrabold text-fusion-black lg:text-[16px]">VS</p>
            <p className="text-[16px] font-extrabold leading-snug text-text-primary lg:text-[22px]">
              {nextAwayName}
            </p>
            {!nextDisplayFixture.hideHomeAwayLabel && <p className="text-[10px] font-bold tracking-wide text-text-secondary lg:text-[11px]">
              AWAY
            </p>}
          </div>

          <div className="mt-4 flex flex-col items-center gap-1 border-t border-border pt-3 text-center lg:mt-6">
            <p className="tabular-nums text-[15px] font-bold text-text-primary lg:text-[16px]">
              {nextDisplayFixture.kickoffLabel === "TBD" ? "KICK OFF TBD" : nextDisplayFixture.kickoffLabel}{" "}
              {nextDisplayFixture.kickoffLabel !== "TBD" && (
                <span className="text-[11px] font-bold text-text-secondary lg:text-[12px]">
                  KICK OFF
                </span>
              )}
            </p>
            {nextDisplayFixture.venue && (
              <p className="text-[12px] text-text-secondary">{nextDisplayFixture.venue}</p>
            )}
            {/*
              detailMatchIdはbelezaUpcomingMatches由来のfixtureにはまだ設定されていないため、
              対象NEXT MATCH（beleza-next-4／エルフェン埼玉戦）に限定してリンクを表示する。
              nextFixture.idがbelezaElfenMatch.idと一致しない場合（NEXT MATCHが別の試合に
              進んだ場合等）はリンクを出さない（存在しない詳細ページへ404で飛ばさない）。
              CTA文言・スタイルはTOP（/top）の「試合詳細を見る」と同一にする。
            */}
            {nextFixture.id === belezaElfenMatch.id && (
              <Link
                href={`/beleza/matches/${belezaElfenMatch.id}`}
                className="mt-3 flex h-12 w-full items-center justify-center bg-primary-green text-[14px] font-bold text-white lg:mt-4 lg:inline-flex lg:h-10 lg:w-auto lg:px-5"
              >
                試合詳細を見る
              </Link>
            )}
          </div>
        </section>
      ) : (
        <section className="border-y-2 border-fusion-black bg-surface-tint px-4 py-5 lg:px-8 lg:py-7">
          <p className="text-[11px] font-bold tracking-[0.2em] text-pioneer-gold-deep lg:text-[12px]">
            NEXT MATCH
          </p>
          <p className="mt-3 text-[15px] font-extrabold text-text-primary lg:text-[17px]">
            次戦情報準備中
          </p>
          <p className="mt-2 text-[12px] leading-relaxed text-text-secondary">
            次の試合日程が確定し次第、ここに表示します。
          </p>
        </section>
      )}

      {upcomingFixtures.length > 0 && (
        <section>
          <SectionHeader title="NEXT 5" eyebrow="UPCOMING FIXTURES" />
          <UpcomingFixtureList fixtures={upcomingFixtures} />
        </section>
      )}

      <div className="space-y-8 border-t border-border pt-8">
        {lastFinished && (
          <section>
            <p className="text-[10px] font-bold tracking-[0.15em] text-text-secondary">
              LAST MATCH
            </p>
            {/*
              detailMatchIdが無い試合（現在表示中のbelezaMatchがまだ未終了で、直近終了試合が
              別の節である場合など）は詳細ページを一意に特定できないため、belezaMatch.idへ
              誤ってリンクしないようリンク化しない。
            */}
            {lastFixture?.detailMatchId ? (
              <Link
                href={`/beleza/matches/${lastFixture.detailMatchId}`}
                className="mt-2 block border-t border-border py-2 text-[13px]"
              >
                <LastMatchRow lastFixture={lastFixture} opponentName={lastOpponentName} lastResult={lastResult} />
              </Link>
            ) : (
              <div className="mt-2 block border-t border-border py-2 text-[13px]">
                <LastMatchRow lastFixture={lastFixture} opponentName={lastOpponentName} lastResult={lastResult} />
              </div>
            )}
          </section>
        )}

        {history.length > 0 && (
          <section>
            <SectionHeader title="2026/27シーズン試合履歴" eyebrow="SEASON HISTORY" />
            <BelezaSeasonHistory entries={history} />
          </section>
        )}
      </div>

      {/*
        WEリーグ／WEリーグ クラシエカップの順位表。2つを縦に並べる（推奨A）。
        新規のclient stateやタブ切替は導入しない。
      */}
      <div className="space-y-8 border-t border-border pt-8">
        <LeagueStandingsTable
          standings={weLeagueStandings}
          highlightTeamName={belezaTeam.name}
          title="WEリーグ"
          eyebrow="WE LEAGUE STANDINGS"
        />
        <LeagueStandingsTable
          standings={kracieCupStandings}
          highlightTeamName={belezaTeam.name}
          title="WEリーグ クラシエカップ"
          eyebrow="KRACIE CUP STANDINGS"
        />
      </div>
    </div>
  );
}

function LastMatchRow({
  lastFixture,
  opponentName,
  lastResult,
}: {
  lastFixture: CommonFixture | undefined;
  opponentName: string;
  lastResult: "win" | "draw" | "loss";
}) {
  return (
    <>
      <div className="flex items-center justify-between gap-2">
        <span className="min-w-0 break-words text-text-primary">
          {lastFixture?.dateLabel}　{opponentName}
        </span>
        <span className="ml-2 flex shrink-0 items-center gap-2">
          <span className="tabular-nums font-bold text-text-primary">
            {lastFixture?.score?.home}-{lastFixture?.score?.away}{lastFixture?.id === "beleza-empress-2026-qf" && "（PK 3-2）"}
          </span>
          <StatusBadge variant={lastResult} label={lastResult.toUpperCase()} />
        </span>
      </div>
      <div className="mt-1">
        <FixtureMetaLine meta={{ competition: lastFixture?.competition.name ?? "", roundLabel: lastFixture?.competition.round }} compact />
      </div>
    </>
  );
}
