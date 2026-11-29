import { FormationPhasePicker } from "@/components/match/FormationPhasePicker";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { machidaScorePrediction } from "@/lib/match/machida-preview";
import { machidaExtraStats, machidaFormationPhases, machidaResult } from "@/lib/mock/top-machida-result";

const statRows = [
  ["xg", "ゴール期待値（xG）"],
  ["shots", "シュート"],
  ["shotsOnTarget", "枠内シュート"],
  ["possession", "ボール支配率"],
] as const;

export function MachidaFormationReview() {
  return (
    <section aria-label="町田戦のフォーメーション変化">
      <SectionHeader title="フォーメーションの変化" eyebrow="FORMATION" />
      <p className="mb-3 text-xs leading-relaxed text-text-secondary">
        開始配置は本人の観戦メモ（各ラインは左から右、攻撃方向は上）。交代は公式記録に従い、出た選手と同じ位置に入った前提で表示。
        町田は82分に仙頭啓矢が右シャドーに入り、テテ イェンギがシャドーから中央のFWに移った。東京Vは全交代が同じ位置で、4-4-2のまま。
      </p>
      <div className="space-y-4">
        <FormationPhasePicker team={machidaResult.awayTeam} phases={machidaFormationPhases.away} showPlayerCount />
        <FormationPhasePicker team={machidaResult.homeTeam} phases={machidaFormationPhases.home} showPlayerCount />
      </div>
    </section>
  );
}

export function MachidaResultReview() {
  const { fullTime, firstHalf } = machidaExtraStats;

  return (
    <section aria-label="町田戦レビュー" className="space-y-5">
      <SectionHeader title="前半に2失点、後半に1点を返すも町田に1–4で敗戦" eyebrow="MATCH REVIEW" />
      <div className="space-y-3 text-[13px] leading-relaxed text-text-primary">
        <p>町田が3-4-2-1、東京Vが4-4-2で開始。町田は3分に西村拓真、15分にミッチェル デュークが得点し、前半を2–0で折り返した。2点はいずれも望月ヘンリー海輝のアシスト。3分は相馬勇紀のクロスを望月が折り返し、西村が右足で決めた。15分は望月のクロスをデュークがヘディングで合わせた。</p>
        <p>東京Vは後半開始時に一美和成、松橋優安、内田陽介を白井亮丞、熊取谷一星、田邉秀斗に交代し、3人とも同じ位置に入った。直後の50分に、溝口修平のクロスを白井が左足で決めて1–2とした。</p>
        <p>町田は60分に相馬のクロスをテテ イェンギが左足で決め、89分にも仙頭啓矢のパスからテテが左足で決めた。町田は82分にデュークと仙頭、ネタ ラヴィと下田北斗を交代し、仙頭が右シャドー、テテが中央のFWに入った。東京Vは66分、73分、90+3分にも同じ位置で交代した。染野唯月の交代は、観戦メモでは脳震盪の疑いによるもの。</p>
        <p>ゴール期待値は町田3.00、東京V0.58。前半は町田1.92、東京V0.21だった。警告は東京Vの染野唯月（64分）と福田湧矢（70分）。</p>
      </div>
      <div>
        <h3 className="text-sm font-bold text-text-primary">ゴール期待値とシュート</h3>
        <p className="mb-2 mt-1 text-xs leading-relaxed text-text-secondary">通算値はJリーグ公式の集計と一致を確認。前半の内訳は本人の観戦メモ。他のスタッツは試合記録欄を参照。</p>
        <table className="w-full table-fixed text-center text-xs tabular-nums">
          <thead>
            <tr className="border-b border-border">
              <th scope="col" className="w-2/5 py-1.5 text-left">項目</th>
              <th scope="col">通算 町田</th>
              <th scope="col">通算 東京V</th>
              <th scope="col">前半 町田</th>
              <th scope="col">前半 東京V</th>
            </tr>
          </thead>
          <tbody>
            {statRows.map(([key, label]) => (
              <tr key={key} className="border-b border-border">
                <th scope="row" className="py-1.5 text-left font-medium">{label}</th>
                <td>{key === "xg" ? fullTime.home.xg.toFixed(2) : fullTime.home[key]}</td>
                <td>{key === "xg" ? fullTime.away.xg.toFixed(2) : fullTime.away[key]}</td>
                <td>{key === "xg" ? firstHalf.home.xg.toFixed(2) : firstHalf.home[key]}</td>
                <td>{key === "xg" ? firstHalf.away.xg.toFixed(2) : firstHalf.away[key]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function MachidaPredictionCheck() {
  return (
    <section aria-label="町田戦の予想スコアの答え合わせ" className="space-y-3 text-[13px] leading-relaxed text-text-primary">
      <SectionHeader title="予想スコアの答え合わせ" eyebrow="PREDICTION CHECK" />
      <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 tabular-nums">
        <dt className="font-bold">予想</dt><dd>{machidaScorePrediction.score}</dd>
        <dt className="font-bold">実際</dt><dd>町田 4–1 東京V</dd>
      </dl>
      <p>勝者は町田で予想と一致したが、スコアは外れた。予想は町田1点・東京V無得点で、実際は町田4点・東京V1点。東京Vの得点は50分の白井亮丞の1点。</p>
      <p>先発では、東京Vの4-4-2、DF4人（溝口・佐古・林・内田）、中盤の平川・森田、FWの染野・一美が予想と一致した。右MFは本命案の熊取谷ではなく、別案の松橋が先発した。左MFは川村楽人ではなく福田湧矢で、川村は先発にもベンチにも入らなかった。</p>
    </section>
  );
}
