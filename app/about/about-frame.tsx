"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import SiteHeader from "../site-header";

export default function AboutFrame({ children }: { children: ReactNode }) {
  const frame = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const header = frame.current?.querySelector("header");
    const swatch = frame.current?.querySelector(".about-swatch");
    if (!header || !swatch) return;

    // Only the part of the cover passing behind the fixed header affects its theme.
    let previous = -1;
    const sync = () => {
      const height = header.getBoundingClientRect().height;
      const bottom = swatch.getBoundingClientRect().bottom;
      const coverage = Math.round(100 * Math.max(0, Math.min(1, bottom / Math.max(1, height))));
      if (coverage === previous) return;
      previous = coverage;
      header.style.setProperty("--coverage", coverage + "%");
      // The blended background is already light enough for black before halfway.
      header.toggleAttribute("data-light", coverage < 75);
    };

    sync();
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, []);

  return (
    <main className="about-page" ref={frame} onPointerUp={event => {
      if (event.pointerType !== "touch" || !(event.target instanceof Element)) return;
      if (event.target.closest("button")) return;
      event.target.closest<HTMLElement>(".about-swatch, .about-sample")?.focus({ preventScroll: true });
    }}>
      <SiteHeader />
      {children}
    </main>
  );
}
