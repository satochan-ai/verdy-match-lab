import type { U21OfficialLineup } from "@/lib/mock/u21";
import type { PredictedLineup } from "@/types/domain";

/**
 * U-21の時間別配置（背番号の行）を、FormationPitch / FormationPhasePicker が描ける
 * PredictedLineup に変換する。名前・ポジションは同じラインナップの登録内容から引き、
 * 登録にない背番号は推測で補わずエラーにする。
 */
export function buildU21FormationPhases(lineup: U21OfficialLineup): { label: string; lineup: PredictedLineup }[] {
  if (!lineup.formationPhases) return [];
  const roster = new Map(
    (["GK", "DF", "MF", "FW"] as const).flatMap((position) =>
      [...lineup.starters[position], ...lineup.bench[position]].map((player) => {
        const [number, ...name] = player.split(" ");
        return [Number(number), { number: Number(number), name: name.join(" "), position }] as const;
      }),
    ),
  );
  return lineup.formationPhases.phases.map(({ label, formation, rows }) => ({
    label,
    lineup: {
      formation,
      starters: rows.flat().map((number) => {
        const player = roster.get(number);
        if (!player) throw new Error(`U-21 formation phase "${label}": #${number} is not in the lineup`);
        return player;
      }),
    },
  }));
}
