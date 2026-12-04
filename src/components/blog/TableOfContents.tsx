"use client";

import { useEffect, useState } from "react";
import type { TableOfContentsItem } from "@/types/blog";

export default function TableOfContents({
  items,
  title,
}: {
  items: TableOfContentsItem[];
  title: string;
}) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const intersecting = entries.filter((e) => e.isIntersecting);
        if (intersecting.length > 0) {
          intersecting.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
          setActiveId(intersecting[0].target.id);
        }
      },
      { rootMargin: "-80px 0px -70% 0px" },
    );
    for (const item of items) {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [items]);

  if (items.length === 0) return null;

  return (
    <nav aria-label={title} className="sticky top-8 flex flex-col gap-3.5">
      <span className="text-[14px] font-semibold text-ink-800">{title}</span>
      <div className="border-l border-paper-line">
        {items.map((item) => {
          const active = activeId === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={active ? "location" : undefined}
              className={`-ml-px block py-2.5 pr-0 text-[14px] leading-[1.45] transition-colors ${
                item.level === 3 ? "pl-7" : "pl-4"
              } ${active ? "border-l-2 border-ink-800 text-ink-800" : "border-l border-transparent text-grey-500 hover:text-ink-800"}`}
            >
              {item.text}
            </a>
          );
        })}
      </div>
    </nav>
  );
}
