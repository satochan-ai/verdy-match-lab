"use client";

const links = [
  ["結果", "gamba-score"], ["レビュー・勝利条件", "gamba-review"], ["フォーメーション", "gamba-formation"],
  ["レビュー詳細", "gamba-analysis"], ["三策", "gamba-strategies"], ["公式スタッツ", "gamba-official-stats"],
  ["DAZN", "gamba-dazn"], ["選手別", "gamba-rankings"], ["試合記録・先発", "gamba-record"],
] as const;

export function GambaContents() {
  return <nav aria-label="G大阪戦結果の目次" className="border-y border-border py-3">
    <p className="mb-2 text-xs font-bold text-text-secondary">目次</p>
    <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm font-bold text-deep-green">
      {links.map(([label, id]) => <li key={id}><a href={`#${id}`} className="underline underline-offset-2" onClick={() => {
        const target = document.getElementById(id);
        if (target instanceof HTMLDetailsElement) target.open = true;
      }}>{label}</a></li>)}
    </ul>
  </nav>;
}
