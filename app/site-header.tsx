"use client";

import Link from "next/link";
import { useRef } from "react";
import Logo from "./logo";

export default function SiteHeader({ onReplay }: { onReplay?: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <header>
        <Logo onReplay={onReplay} />
        <nav aria-label="Portfolio">
          <Link href="/domain"><span>Work</span></Link>
          <Link href="/about"><span>About</span></Link>
          <button aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
            <span>Contact</span>
          </button>
        </nav>
      </header>
      <dialog ref={dialog} aria-labelledby="title" onClick={event => {
        if (event.target === event.currentTarget) dialog.current?.close();
      }}>
        <article>
          <button className="close" onClick={() => dialog.current?.close()}>Close</button>
          <h2 id="title">Contact</h2>
          <a href="https://github.com/ms200279" target="_blank" rel="noopener noreferrer">GitHub · @ms200279 ↗</a>
        </article>
      </dialog>
    </>
  );
}
