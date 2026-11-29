import type { U21MatchReport as U21MatchReportData } from "@/lib/mock/u21";
import { SectionHeader } from "@/components/ui/SectionHeader";

/**
 * U-21試合詳細のレポート（得点経過・スタッツ・レビュー・補足）。
 * 試合ごとの違いはすべて report データで持ち、ここでは試合ID等で分岐しない。
 */
export function U21MatchReport({ report }: { report: U21MatchReportData }) {
  const { homeTeamName, goals, stats, review, supplement } = report;
  let homeScore = 0;
  let awayScore = 0;
  return (
    <div className="space-y-8">
      <section>
        <SectionHeader title="得点経過" eyebrow="GOAL TIMELINE" />
        <ol className="divide-y divide-border text-[13px]">
          {goals.map((goal) => {
            if (goal.team === homeTeamName) homeScore++;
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
        <SectionHeader title={stats.title} eyebrow="MATCH STATS" />
        <table className="w-full text-center text-[12px]">
          <thead>
            <tr><th scope="col" className="py-2">{stats.homeLabel}</th><th scope="col">項目</th><th scope="col">{stats.awayLabel}</th></tr>
          </thead>
          <tbody>
            {stats.rows.map(({ label, home, away }) => (
              <tr key={label} className="border-t border-border">
                <td className="py-2 font-bold tabular-nums">{home}</td>
                <th scope="row" className="font-normal">{label}</th>
                <td className="font-bold tabular-nums">{away}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {stats.note && <p className="mt-2 text-[11px] leading-relaxed text-text-secondary">{stats.note}</p>}
      </section>

      <section className="space-y-3 text-[13px] leading-relaxed">
        <SectionHeader title="試合レビュー" eyebrow="MATCH REVIEW" />
        <h2 className="text-[16px] font-bold">{review.title}</h2>
        {review.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        <div className="border-l-2 border-border pl-3">
          <h3 className="font-bold">編集部の見方</h3>
          <p>{review.editorialView}</p>
        </div>
      </section>

      <section className="space-y-2 text-[12px] leading-relaxed text-text-secondary">
        <h2 className="font-bold">公式資料と記録の補足</h2>
        {supplement.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        <ul className="flex flex-wrap gap-x-3 gap-y-1">
          {supplement.links.map((link) => (
            <li key={link.href}><a className="underline" href={link.href}>{link.label}</a></li>
          ))}
        </ul>
      </section>
    </div>
  );
}
