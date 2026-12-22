"use client";

import { useState, useSyncExternalStore } from "react";
import { PlayerMarker } from "@/components/match/PredictedFormation";
import { formationSlots, initialPlacements, nextPlacements, SLOT_WIDTH, type Slot } from "@/lib/match/formation-motion";
import type { PredictedLineup, Team } from "@/types/domain";

const reducedQuery = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const query = window.matchMedia(reducedQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

const transformOf = ({ x, y }: Slot) => `translate(${x}%, calc((100% - var(--row-height)) * ${y}))`;

/**
 * フェーズ切り替えで選手を背番号ごとに移動させるピッチ内の表示。
 * reduced-motion時は「選手×位置」ごとの要素を固定し、表示の切り替え（Crossfade）だけにする。
 */
export function AnimatedFormationPlayers({
  team,
  phases,
  phaseIndex,
}: {
  team: Team;
  phases: { lineup: PredictedLineup }[];
  phaseIndex: number;
}) {
  const reduced = useSyncExternalStore(subscribe, () => window.matchMedia(reducedQuery).matches, () => false);
  const allSlots = phases.map(({ lineup }) => formationSlots(lineup));
  const [state, setState] = useState(() => ({ index: phaseIndex, placements: initialPlacements(allSlots, phaseIndex) }));
  if (state.index !== phaseIndex) {
    setState({ index: phaseIndex, placements: nextPlacements(state.placements, allSlots[phaseIndex]) });
  }

  const players = new Map(phases.flatMap(({ lineup }) => lineup.starters.map((player) => [player.number!, player] as const)));
  const items = Object.entries(state.placements).flatMap(([key, placement]) => {
    const number = Number(key);
    if (!reduced) return [{ key, number, ...placement }];
    const variants = new Map(allSlots.flatMap((slots) => {
      const slot = slots.get(number);
      return slot ? [[transformOf(slot), slot] as const] : [];
    }));
    const current = allSlots[phaseIndex].get(number);
    return [...variants].map(([transform, slot]) => ({
      key: `${key} ${transform}`, number, ...slot, entering: false,
      on: current !== undefined && transformOf(current) === transform,
    }));
  });

  return (
    <div className="relative z-10 h-64 [--row-height:4rem] lg:h-[25rem] lg:[--row-height:5.5rem]">
      {items.map((item) => (
        <div
          key={item.key}
          data-player={item.number}
          className={`pointer-events-none absolute inset-0 ${item.entering ? "" : "formation-move"}`}
          style={{ transform: transformOf(item) }}
        >
          <div className="formation-presence" data-on={item.on} style={{ width: `${SLOT_WIDTH}%` }}>
            <PlayerMarker player={players.get(item.number)!} team={team} />
          </div>
        </div>
      ))}
    </div>
  );
}
