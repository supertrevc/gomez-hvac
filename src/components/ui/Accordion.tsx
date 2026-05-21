"use client";

import { useState, useId } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface AccordionItem {
  q: string;
  a: string;
}

interface AccordionProps {
  items: AccordionItem[];
  className?: string;
  /** If true, only one panel can be open at a time. */
  single?: boolean;
}

export function Accordion({ items, className, single = true }: AccordionProps) {
  const [openIndexes, setOpenIndexes] = useState<Set<number>>(new Set([0]));

  function toggle(i: number) {
    setOpenIndexes((prev) => {
      const next = new Set(prev);
      if (next.has(i)) {
        next.delete(i);
      } else {
        if (single) next.clear();
        next.add(i);
      }
      return next;
    });
  }

  return (
    <div className={cn("divide-y divide-bone rounded-2xl bg-white ring-1 ring-bone/60", className)}>
      {items.map((item, i) => (
        <AccordionRow
          key={item.q}
          index={i}
          item={item}
          open={openIndexes.has(i)}
          onToggle={toggle}
        />
      ))}
    </div>
  );
}

function AccordionRow({
  index,
  item,
  open,
  onToggle,
}: {
  index: number;
  item: AccordionItem;
  open: boolean;
  onToggle: (i: number) => void;
}) {
  const headerId = useId();
  const panelId = useId();
  return (
    <div>
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          id={headerId}
          onClick={() => onToggle(index)}
          className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fire-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white rounded-2xl"
        >
          <span className="font-display text-lg font-semibold text-ink md:text-xl">
            {item.q}
          </span>
          <ChevronDown
            className={cn(
              "h-5 w-5 shrink-0 text-fire-600 transition-transform duration-200",
              open && "rotate-180",
            )}
            aria-hidden="true"
          />
        </button>
      </h3>
      <div
        id={panelId}
        role="region"
        aria-labelledby={headerId}
        hidden={!open}
        className="px-6 pb-6 pt-0 text-base leading-relaxed text-graphite"
      >
        <p>{item.a}</p>
      </div>
    </div>
  );
}
