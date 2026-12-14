"use client";

import { createContext, useContext, useLayoutEffect, useRef, type ReactNode } from "react";

type Origin = {
  slug: string;
  left: number;
  centerY: number;
  angle: number;
  fontSize: number;
  fontWeight: string;
  color: string;
};

const MotionContext = createContext<React.RefObject<Origin | null> | null>(null);

export function DomainMotion({ children }: { children: ReactNode }) {
  // The domain layout survives navigation between the list and a project.
  const origin = useRef<Origin | null>(null);
  return <MotionContext.Provider value={origin}>{children}</MotionContext.Provider>;
}

export function useDomainOrigin() {
  const origin = useContext(MotionContext);
  return (slug: string, panel: HTMLElement) => {
    const title = panel.querySelector(".domain-title");
    if (!origin || !title) return;
    const rect = title.getBoundingClientRect();
    const style = getComputedStyle(title);
    // A click can interrupt the clockwise rotation anywhere between 0° and 90°.
    // Recover the left-center pivot from the rotated bounding box.
    const { a, b } = new DOMMatrixReadOnly(style.transform);
    const halfHeight = parseFloat(style.height) / 2;
    origin.current = {
      slug,
      left: rect.left + b * halfHeight,
      centerY: rect.top + a * halfHeight,
      angle: Math.atan2(b, a),
      fontSize: parseFloat(style.fontSize),
      fontWeight: style.fontWeight,
      color: style.color,
    };
  };
}

export function DomainEntry({ slug, children }: { slug: string; children: ReactNode }) {
  const origin = useContext(MotionContext);
  const section = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const from = origin?.current;
    const root = section.current;
    const title = root?.querySelector("h1");
    if (!from || !root || !title || !origin) return;
    origin.current = null;
    if (from.slug !== slug || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Position the real heading at the clicked label before the first paint.
    const to = title.getBoundingClientRect();
    const size = parseFloat(getComputedStyle(title).fontSize);
    root.style.setProperty("--from-x", `${from.left - to.left}px`);
    root.style.setProperty("--from-y", `${from.centerY - to.top - to.height / 2}px`);
    root.style.setProperty("--from-angle", `${from.angle}rad`);
    root.style.setProperty("--from-scale", String(from.fontSize / size));
    root.style.setProperty("--from-weight", from.fontWeight);
    root.style.setProperty("--from-color", from.color);
    root.dataset.moving = "true";
  }, [origin, slug]);

  return <section className="domain-work" ref={section}>{children}</section>;
}
