import { FormationPhasePicker } from "@/components/match/FormationPhasePicker";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { buildU21FormationPhases } from "@/lib/data/u21-formation-phases";
import type { U21OfficialLineup } from "@/lib/mock/u21";

/**
 * U-21の時間別フォーメーション。配置データがあるチームを表示し、
 * TOP TEAM・BELEZAと同じ FormationPhasePicker で段階を切り替える。
 */
export function U21FormationPhases({
  verdyTeamName,
  opponentTeamName,
  verdyLineup,
  opponentLineup,
}: {
  verdyTeamName: string;
  opponentTeamName: string;
  verdyLineup: U21OfficialLineup;
  opponentLineup?: U21OfficialLineup;
}) {
  const data = verdyLineup.formationPhases;
  const opponentData = opponentLineup?.formationPhases;
  if (!data && !opponentData) return null;
  return (
    <section aria-label="時間別フォーメーション">
      <SectionHeader title={`フォーメーションの変化（${data?.source ?? opponentData?.source}）`} eyebrow="FORMATION" />
      {data && <>
      <p className="mb-3 text-xs leading-relaxed text-text-secondary">
        {`${verdyTeamName}の配置を${data.source}に基づいて示しています。公式発表のフォーメーションではありません。各ラインとも左からの並びで、攻撃方向は上。${data.note ?? ""}${opponentData ? "" : `${opponentTeamName}の配置は未確認のため掲載していません。`}`}
      </p>
      <FormationPhasePicker
        team={{ id: "verdy-u21", name: verdyTeamName, isVerdy: true }}
        phases={buildU21FormationPhases(verdyLineup)}
      />
      </>}
      {opponentData && opponentLineup && <div className="mt-6">
        <p className="mb-3 text-xs leading-relaxed text-text-secondary">{`${opponentTeamName}の配置を${opponentData.source}に基づいて示しています。公式発表のフォーメーションではありません。各ラインとも左からの並びで、攻撃方向は上。${opponentData.note ?? ""}`}</p>
        <FormationPhasePicker team={{ id: "opponent-u21", name: opponentTeamName, isVerdy: false }} phases={buildU21FormationPhases(opponentLineup)} />
      </div>}
    </section>
  );
}
