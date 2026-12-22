import type { ReactNode } from "react";
import type { PredictedLineup, Team } from "@/types/domain";

const formationRows: Record<string, number[]> = {
  "4-3-3": [4, 3, 3],
  "4-4-2": [4, 4, 2],
  "3-4-2-1": [3, 4, 2, 1],
  "3-4-1-2": [3, 4, 1, 2],
  "3-1-4-2": [3, 1, 4, 2],
  "4-2-3-1": [4, 2, 3, 1],
  "4-2-2-1": [4, 2, 2, 1],
  "4-1-2-3": [4, 1, 2, 3],
  "3-4-3": [3, 4, 3],
  "4-1-4-1": [4, 1, 4, 1],
};

/**
 * 対戦相手識別用の背番号マーカーaccent。特定クラブのハードコードは
 * 今回のmatch-1（柏レイソル）分のみ。将来の対戦相手を汎用的に扱うには
 * Match型／DB側にクラブカラーを持たせる設計が必要になるため、
 * 今回はteam.id単位の最小限マッピングに留める（一般化はしない）。
 * マッピングにないチームは既存の中立表示にフォールバックする。
 */
const OPPONENT_MARKER_ACCENT: Record<string, string> = {
  "kashiwa-reysol": "bg-team-opponent-accent text-fusion-black",
};

export function FormationPitch({
  team,
  lineup,
  idPrefix = "formation",
  playersLayer,
}: {
  team: Team;
  lineup: PredictedLineup;
  idPrefix?: string;
  /** 指定時はピッチ内の選手表示を差し替える。 */
  playersLayer?: ReactNode;
}) {
  const rows = formationRows[lineup.formation];

  if (!rows || lineup.starters.length !== rows.reduce((total, count) => total + count, 0) + 1) {
    return null;
  }

  const [goalkeeper, ...outfieldPlayers] = lineup.starters;
  const outfieldRows = rows.map((count, rowIndex) => {
    const startIndex = rows.slice(0, rowIndex).reduce((total, rowCount) => total + rowCount, 0);

    return outfieldPlayers.slice(startIndex, startIndex + count);
  });

  return (
    <section aria-labelledby={`${idPrefix}-${team.id}`}>
      <div className="flex items-baseline justify-between gap-3">
        <h3 id={`${idPrefix}-${team.id}`} className="min-w-0 text-[14px] font-extrabold text-text-primary lg:text-[16px]">
          {team.name}
        </h3>
        <p className="shrink-0 text-[12px] font-bold tabular-nums text-text-secondary">
          {lineup.formation}
        </p>
      </div>

      <div
        aria-hidden="true"
        className="relative mt-1.5 overflow-hidden border-2 border-fusion-black bg-surface-tint px-2 py-3 lg:mx-auto lg:max-w-[440px] lg:px-4 lg:py-7"
      >
        <div className="pointer-events-none absolute inset-x-2 top-1/2 border-t border-fusion-black/15" />
        <div className="pointer-events-none absolute left-1/2 top-1/2 size-12 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-fusion-black/15 lg:size-20" />
        <div className="pointer-events-none absolute inset-x-[18%] top-0 h-6 border-x border-b border-fusion-black/15 lg:h-11" />
        <div className="pointer-events-none absolute inset-x-[18%] bottom-0 h-6 border-x border-t border-fusion-black/15 lg:h-11" />

        {playersLayer ?? <div className="relative z-10 flex min-h-56 flex-col justify-between gap-2 lg:min-h-[25rem] lg:gap-3">
          {[...outfieldRows].reverse().map((players, rowIndex) => {
            const wideMidfield = lineup.formation === "4-2-2-1" && rowIndex === 1;
            const centralMidfield = lineup.formation === "4-2-2-1" && rowIndex === 2;
            const columns = wideMidfield || centralMidfield ? 4 : players.length;
            return (
              <div key={`${lineup.formation}-${rowIndex}`} className="grid" style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>
                {players.map((player, playerIndex) => {
                  const columnStart = wideMidfield && playerIndex === 1 ? 4
                    : centralMidfield ? playerIndex + 2 : undefined;
                  return (
                    <div key={`${player.number ?? "tbd"}-${player.name}`} className="min-w-0" style={{ gridColumnStart: columnStart }}>
                      <PlayerMarker player={player} team={team} />
                    </div>
                  );
                })}
              </div>
            );
          })}
          <div className="grid grid-cols-1">
            <PlayerMarker player={goalkeeper} team={team} />
          </div>
        </div>}
      </div>
    </section>
  );
}

export function PredictedFormation({
  team,
  lineup,
}: {
  team: Team;
  lineup: PredictedLineup;
}) {
  return <FormationPitch team={team} lineup={lineup} idPrefix="predicted-formation" />;
}

export function PlayerMarker({
  player,
  team,
}: {
  player: PredictedLineup["starters"][number];
  team: Team;
}) {
  const opponentAccent = !team.isVerdy ? OPPONENT_MARKER_ACCENT[team.id] : undefined;
  // 東京Vを主役に保つため、opponent markerには最小限の調整（Fusion Black枠）のみを加える。
  const markerClass = team.isVerdy
    ? "bg-primary-green text-white lg:size-10"
    : opponentAccent
      ? `${opponentAccent} border-2 border-fusion-black lg:size-9`
      : "border border-text-secondary bg-surface text-text-primary lg:size-9";

  return (
    <div className="min-w-0 text-center">
      <span
        className={`mx-auto flex size-5 items-center justify-center rounded-full text-[10px] font-bold tabular-nums lg:text-[13px] ${markerClass}`}
      >
        {player.number ?? "—"}
      </span>
      {/*
        正式名称を省略しない。truncateではなく折り返しで全文表示する。break-keepで
        まず姓・名の間の半角/全角スペースを優先的な改行位置にし、それでも収まらない
        場合のみbreak-wordsが文字単位で折り返す（カタカナ語中での不自然な分断を防ぐ）。
      */}
      <p className="mx-auto mt-0.5 max-w-[5.5rem] whitespace-normal break-keep break-words text-[10px] font-bold leading-tight text-text-primary lg:max-w-[7.5rem] lg:text-[13px]">
        {player.name}
      </p>
    </div>
  );
}
