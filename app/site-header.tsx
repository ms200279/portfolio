"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import Logo from "./logo";

const sections = ["About", "Contact"] as const;
type Section = (typeof sections)[number];

function SectionContent({ name }: { name: Section }) {
  switch (name) {
    case "About":
      return <p>I’m Kim Minseok, a designer and developer with a background in industrial design engineering. I work across digital interfaces and physical products, from early sketches to working prototypes.</p>;
    case "Contact":
      return <a href="https://github.com/ms200279" target="_blank" rel="noopener noreferrer">GitHub · @ms200279 ↗</a>;
  }
}

export default function SiteHeader({ onReplay }: { onReplay?: () => void }) {
  const [section, setSection] = useState<Section>("About");
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <header>
        <Logo onReplay={onReplay} />
        <nav aria-label="Portfolio">
          <Link href="/domain"><span>Work</span></Link>
          {sections.map(item => (
            <button key={item} aria-haspopup="dialog" onClick={() => {
              setSection(item);
              dialog.current?.showModal();
            }}><span>{item}</span></button>
          ))}
        </nav>
      </header>
      <dialog ref={dialog} aria-labelledby="title" onClick={event => {
        if (event.target === event.currentTarget) dialog.current?.close();
      }}>
        <article>
          <button className="close" onClick={() => dialog.current?.close()}>Close</button>
          <h2 id="title">{section}</h2>
          <SectionContent name={section} />
        </article>
      </dialog>
    </>
  );
}
