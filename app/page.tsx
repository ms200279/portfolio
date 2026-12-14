"use client";

import { useEffect, useRef, useState } from "react";

const role = "Designer & Developer";
const sections = ["Work", "About", "Contact"] as const;
type Section = (typeof sections)[number];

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

function SectionContent({ name }: { name: Section }) {
  switch (name) {
    case "Work":
      return (
        <ul>
          <li><strong>Orbit</strong>AI workspace · UX/UI & development</li>
          <li><strong>Graduation Exhibition</strong>Digital archive · Web design & development</li>
          <li><strong>Modular Cat Tower</strong>Pet furniture · Industrial design</li>
        </ul>
      );
    case "About":
      return <p>I’m Kim Minseok, a designer and developer with a background in industrial design engineering. I work across digital interfaces and physical products, from early sketches to working prototypes.</p>;
    case "Contact":
      return <a href="https://github.com/ms200279" target="_blank" rel="noopener noreferrer">GitHub · @ms200279 ↗</a>;
  }
}

export default function Home() {
  const [play, setPlay] = useState(0);
  const [section, setSection] = useState<Section>("Work");
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <main>
      <header>
        <button className="logo" aria-label="designed by kim — kim min seok, replay introduction" onClick={() => setPlay(n => n + 1)}>
          <span>designed by kim</span><span>kim min seok</span>
        </button>
        <nav aria-label="Portfolio">
          {sections.map(item => (
            <button key={item} aria-haspopup="dialog" onClick={() => {
              setSection(item);
              dialog.current?.showModal();
            }}><span>{item}</span></button>
          ))}
        </nav>
      </header>
      <Intro key={play} />
      <dialog ref={dialog} aria-labelledby="title" onClick={event => {
        if (event.target === event.currentTarget) dialog.current?.close();
      }}>
        <article>
          <button className="close" onClick={() => dialog.current?.close()}>Close</button>
          <h2 id="title">{section}</h2>
          <SectionContent name={section} />
        </article>
      </dialog>
    </main>
  );
}
