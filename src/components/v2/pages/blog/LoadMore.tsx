"use client";

import { Children, useState, type ReactNode } from "react";

export default function LoadMore({ children, initial = 9, step = 9, label }: { children: ReactNode; initial?: number; step?: number; label: string }) {
  const items = Children.toArray(children);
  const [count, setCount] = useState(initial);
  return (
    <>
      <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">{items.slice(0, count)}</div>
      {count < items.length && (
        <div className="mt-14 flex justify-center">
          <button
            type="button"
            onClick={() => setCount((c) => c + step)}
            className="inline-flex h-12 items-center rounded-[6px] border border-ink-800 px-5 text-[15px] font-medium text-ink-800 transition-colors hover:bg-ink-800 hover:text-white"
          >
            {label}
          </button>
        </div>
      )}
    </>
  );
}
