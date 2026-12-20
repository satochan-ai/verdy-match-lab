"use client";

const links = [["結果", "kashima-score"], ["レビュー・勝利条件", "kashima-review"], ["フォーメーション", "kashima-formation"], ["レビュー詳細", "kashima-analysis"], ["公式スタッツ", "kashima-stats"], ["三策", "kashima-strategies"], ["試合記録・先発", "kashima-record"]] as const;

export function KashimaContents() {
  return <nav aria-label="鹿島戦結果の目次" className="border-y border-border py-3"><p className="mb-2 text-xs font-bold text-text-secondary">目次</p><ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm font-bold text-deep-green">{links.map(([label, id]) => <li key={id}><a href={`#${id}`} className="underline underline-offset-2" onClick={() => { const target = document.getElementById(id); if (target instanceof HTMLDetailsElement) target.open = true; }}>{label}</a></li>)}</ul></nav>;
}
