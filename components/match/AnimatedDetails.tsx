"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";

/**
 * ネイティブの<details>を保ったまま開閉に動きを付ける。開く動きはCSSのみ
 * （JavaScript無効でも開閉できる）。閉じる動きだけ、終了を待ってから閉じる。
 */
export function AnimatedDetails({ id, summary, children }: { id: string; summary: string; children: ReactNode }) {
  const closeRun = useRef(0);

  function handleClick(event: MouseEvent<HTMLElement>) {
    const details = event.currentTarget.parentElement as HTMLDetailsElement;
    const run = ++closeRun.current;
    if (!details.open) return;
    event.preventDefault();
    if ("closing" in details.dataset) {
      delete details.dataset.closing;
      return;
    }
    details.dataset.closing = "";
    void Promise.allSettled(details.getAnimations({ subtree: true }).map((animation) => animation.finished)).then(() => {
      if (run !== closeRun.current || !("closing" in details.dataset)) return;
      details.open = false;
      delete details.dataset.closing;
    });
  }

  return (
    <details id={id} className="accordion scroll-mt-4 border border-border bg-surface p-3">
      <summary onClick={handleClick} className="focus-ring flex cursor-pointer list-none items-center justify-between gap-2 text-sm font-bold text-deep-green [&::-webkit-details-marker]:hidden">
        <span>{summary}</span>
        <span aria-hidden="true" className="accordion-icon shrink-0">▼</span>
      </summary>
      <div className="accordion-body">
        <div className="accordion-inner">{children}</div>
      </div>
    </details>
  );
}
