"use client";

import { useEffect, useState } from "react";
import { cx } from "@/components/v2/cx";

export default function StepNav({ label, steps }: { label: string; steps: { id: string; label: string }[] }) {
  const [active, setActive] = useState(steps[0]?.id);

  useEffect(() => {
    const els = steps.map((s) => document.getElementById(s.id)).filter((el): el is HTMLElement => !!el);
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [steps]);

  return (
    <nav aria-label={label} className="sticky top-8 flex flex-col gap-1">
      {steps.map((s) => {
        const on = s.id === active;
        return (
          <a
            key={s.id}
            href={`#${s.id}`}
            aria-current={on ? "step" : undefined}
            className={cx(
              "flex items-center gap-3.5 py-2.5 text-[17px] no-underline transition-colors motion-reduce:transition-none",
              on ? "font-semibold text-white" : "font-medium text-grey-400 hover:text-white",
            )}
          >
            <span className={cx("size-2 rounded-full", on ? "bg-accent" : "bg-ink-line-2")} />
            {s.label}
          </a>
        );
      })}
    </nav>
  );
}
