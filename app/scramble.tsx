"use client";

import { useEffect, useRef } from "react";

const glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ<>/{}*+";

export default function Scramble({ value, delay, speed = 42 }: {
  value: string;
  delay: number;
  speed?: number;
}) {
  const text = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = text.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!node) return;
    const letters = Array.from(node.children) as HTMLSpanElement[];
    const originals = Array.from(value);
    const pools = originals.map(letter => /[ilI.]/.test(letter) ? "il!|:/" : glyphs);
    const settleAt = letters.map(() => 0);
    const start = performance.now() + delay;
    let intro = !reduced.matches;
    let hovered = -1;
    let frame: number | undefined;

    function animate(now: number) {
      frame = undefined;
      const tick = Math.floor((now - start) / speed);
      if (reduced.matches || tick >= letters.length + 4) intro = false;
      let active = intro;

      letters.forEach((letter, index) => {
        const original = originals[index];
        const pool = pools[index];
        const distance = hovered < 0 ? Infinity : Math.abs(index - hovered);
        let glyph = original;
        if (intro && tick < index) {
          glyph = "";
        } else if (original !== " " && !reduced.matches) {
          if (distance <= 1) settleAt[index] = now + (distance ? 105 : 175);
          if (now < settleAt[index]) {
            active = true;
            const step = Math.floor(now / (distance === 0 ? 60 : 95));
            glyph = pool[(index * 7 + step * 5) % pool.length];
          } else if (intro && tick < index + 4 && original !== "&") {
            glyph = pool[(index * 7 + tick * 5) % pool.length];
          }
        }
        if (glyph === original) {
          if (letter.dataset.glyph !== undefined) delete letter.dataset.glyph;
        } else if (letter.dataset.glyph !== glyph) {
          letter.dataset.glyph = glyph;
        }
      });
      if (active) frame = requestAnimationFrame(animate);
    }

    function onHover(event: PointerEvent) {
      if (event.pointerType === "touch" || reduced.matches) return;
      hovered = letters.indexOf(event.target as HTMLSpanElement);
      if (frame === undefined) frame = requestAnimationFrame(animate);
    }
    function onLeave() {
      hovered = -1;
    }
    if (intro) frame = requestAnimationFrame(animate);
    node.addEventListener("pointerover", onHover);
    node.addEventListener("pointerleave", onLeave);
    node.addEventListener("pointercancel", onLeave);
    return () => {
      if (frame !== undefined) cancelAnimationFrame(frame);
      node.removeEventListener("pointerover", onHover);
      node.removeEventListener("pointerleave", onLeave);
      node.removeEventListener("pointercancel", onLeave);
    };
  }, [value, delay, speed]);

  return (
    <span ref={text} className="letters" aria-hidden="true">
      {Array.from(value, (letter, index) => <span key={index}>{letter}</span>)}
    </span>
  );
}
