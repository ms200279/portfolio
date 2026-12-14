"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useDomainOrigin } from "./domain-motion";
import { domains } from "./domains";

export default function DomainPanels() {
  // Cap the total stagger as the collection grows.
  const stagger = Math.min(90, 360 / Math.max(1, domains.length - 1));
  const rememberOrigin = useDomainOrigin();
  const [active, setActive] = useState<number | null>(null);
  const panels = useRef<HTMLDivElement>(null);
  const touchPreview = useRef<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    const arrivals = panels.current?.getAnimations?.({ subtree: true }) ?? [];
    // Already finished, or reduced motion enabled? No extra delay is needed.
    Promise.allSettled(arrivals.map(animation => animation.finished)).then(() => {
      if (!cancelled) setActive(current => current ?? 0);
    });
    return () => { cancelled = true; };
  }, []);

  return (
    <div className="domain-window">
      <div
        ref={panels}
        className="domain-panels"
        style={{ "--count": domains.length } as CSSProperties}
        onPointerLeave={event => {
          if (active !== null && event.pointerType !== "touch" && !event.currentTarget.matches(":focus-within")) {
            setActive(0);
          }
        }}
      >
        {domains.map(({ slug, name, description }, index) => (
          <Link
            key={slug}
            className="domain-panel"
            href={`/domain/${slug}`}
            style={{ animationDelay: `${Math.round(index * stagger)}ms` }}
            data-active={active === index}
            aria-labelledby={`title-${slug}`}
            aria-describedby={`description-${slug}`}
            onPointerMove={event => {
              // Sliding panels crossing a stationary mouse must not change the selection.
              if (event.pointerType !== "touch" && active !== null && active !== index) setActive(index);
            }}
            onPointerDown={event => {
              touchPreview.current = event.pointerType === "touch" && active !== index ? index : null;
            }}
            onFocus={() => setActive(index)}
            onClick={event => {
              if (touchPreview.current === index && event.detail > 0) {
                event.preventDefault();
                setActive(index);
              } else if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey && event.button === 0) {
                rememberOrigin(slug, event.currentTarget);
              }
              touchPreview.current = null;
            }}
          >
            <span className="domain-title" id={`title-${slug}`}>{name}</span>
            <span className="domain-description" id={`description-${slug}`}>{description}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
