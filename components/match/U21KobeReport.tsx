import { u21KobeFirstHalfStats, u21KobeGoals, u21KobeMatch, u21KobeSources, u21KobeStats } from "@/lib/mock/u21-kobe-result";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function U21KobeReport() {
  let homeScore = 0;
  let awayScore = 0;
  const [fhHome, fhAway] = [u21KobeFirstHalfStats.home, u21KobeFirstHalfStats.away];
  return (
    <div className="space-y-8">
      <section>
        <SectionHeader title="得点経過" eyebrow="GOAL TIMELINE" />
        <ol className="divide-y divide-border text-[13px]">
          {u21KobeGoals.map((goal) => {
            if (goal.team === u21KobeMatch.homeTeamName) homeScore++;
            else awayScore++;
            return (
              <li key={goal.minute} className="flex gap-3 py-2">
                <span className="w-10 shrink-0 tabular-nums">{goal.minute}</span>
                <span className="min-w-0 flex-1">
                  {goal.scorer}
                  <span className="ml-2 text-[11px] text-text-secondary">{goal.team}</span>
                  {goal.assist && <span className="ml-2 text-[11px] text-text-secondary">アシスト：{goal.assist}</span>}
                </span>
                <strong className="shrink-0 tabular-nums">{homeScore}–{awayScore}</strong>
              </li>
            );
          })}
        </ol>
      </section>

      <section>
        <SectionHeader title="スタッツ（観戦メモ）" eyebrow="MATCH STATS" />
        <table className="w-full text-center text-[12px]">
          <thead>
            <tr><th scope="col" className="py-2">東京V</th><th scope="col">項目</th><th scope="col">神戸</th></tr>
          </thead>
          <tbody>
            {u21KobeStats.map(({ label, home, away }) => (
              <tr key={label} className="border-t border-border">
                <td className="py-2 font-bold tabular-nums">{home}</td>
                <th scope="row" className="font-normal">{label}</th>
                <td className="font-bold tabular-nums">{away}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-2 text-[11px] leading-relaxed text-text-secondary">
          前半（シュート・オフサイド・CK）は東京V {fhHome.join("・")}、神戸 {fhAway.join("・")}。
          公式ページにはこれらの数値が掲載されていない（「-」表示）ため、観戦メモの値です。フリーキック数は未掲載です。
        </p>
      </section>

      <section className="space-y-3 text-[13px] leading-relaxed">
        <SectionHeader title="試合レビュー" eyebrow="MATCH REVIEW" />
        <h2 className="text-[16px] font-bold">開始2分に先制も、後半に神戸が3得点。1-3で逆転負け</h2>
        <p>開始2分、仲山獅恩のFKからのこぼれ球を山田剛綺が右足で決めて東京Vが先制した。中盤の攻防が激しく、両チームとも決定機らしい決定機はないまま、1-0で前半を折り返した。</p>
        <p>後半は神戸が攻勢を強めた。51分にポストのこぼれ球を濵﨑健斗が押し込んで同点とし、64分には伊藤湊太のクロスから、86分には大西湊太のクロスから、いずれも浦十藏がヘディングで決めて逆転・リードを広げた。</p>
        <p>東京Vも69分の4人交代などで攻勢に出たが、神戸GKウボングの好守もあり得点できず、1-3で敗れた。</p>
        <div className="border-l-2 border-border pl-3">
          <h3 className="font-bold">編集部の見方</h3>
          <p>前半に先制した東京Vは、後半に神戸の3得点を許した。後半の3失点のうち、64分と86分はクロスからのヘディングだった。試合全体のシュート数は東京V8本、神戸9本（観戦メモ）で、数字上の差は小さかった。</p>
        </div>
      </section>

      <section className="space-y-2 text-[12px] leading-relaxed text-text-secondary">
        <h2 className="font-bold">公式資料と記録の補足</h2>
        <p>スコア・得点者・得点時間・警告・入場者数・天候はJリーグ公式試合ページと照合しました。交代の時間・審判・アシスト・スタッツは観戦メモに基づき、公式ページでは確認できていません。東京Vのフォーメーション（4-4-2）も観戦メモに基づきます。神戸の開始時配置は未確認のため、ポジション別の掲載です。</p>
        <ul className="flex flex-wrap gap-x-3 gap-y-1">
          <li><a className="underline" href={u21KobeSources.match}>Jリーグ公式試合ページ</a></li>
        </ul>
      </section>
    </div>
  );
}
