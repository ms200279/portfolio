"use client";

import SiteHeader from "./site-header";
import { useEffect, useRef, useState } from "react";

const role = "Designer & Developer";

function Role() {
  const text = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = text.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!node || reduced.matches) return;
    const glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ<>/{}*+";
    const start = performance.now() + 800;
    let frame: number;
    let previous = -1;
    function animate(now: number) {
      if (!node) return;
      const tick = Math.floor((now - start) / 42);
      if (reduced.matches || tick >= role.length + 4) {
        node.textContent = role;
        return;
      }
      if (tick >= 0 && tick !== previous) {
        previous = tick;
        node.textContent = [...role].map((letter, index) => {
          if (tick < index) return "";
          if (tick >= index + 4 || /[ &]/.test(letter)) return letter;
          return glyphs[(index * 7 + tick * 5) % glyphs.length];
        }).join("");
      }
      frame = requestAnimationFrame(animate);
    }
    node.textContent = "";
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <p className="role">
      <span className="sr-only">{role}</span>
      <span ref={text} aria-hidden="true">{role}</span>
    </p>
  );
}

function Intro() {
  return (
    <section className="intro" aria-label="Introduction">
      <h1><span>Kim</span>{" "}<span>Minseok</span></h1>
      <p className="phrase shape">Shape<br />the way<br />it feels.</p>
      <p className="phrase build">Build<br />the way<br />it works.</p>
      <Role />
    </section>
  );
}

export default function Home() {
  const [play, setPlay] = useState(0);

  return (
    <main>
      <SiteHeader onReplay={() => setPlay(n => n + 1)} />
      <Intro key={play} />
    </main>
  );
}
