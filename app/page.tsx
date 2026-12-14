"use client";

import SiteHeader from "./site-header";
import Location from "./location";
import { useState } from "react";
import Scramble from "./scramble";

const role = "Designer & Developer";

function Intro() {
  return (
    <section className="intro" aria-label="Introduction">
      <h1><span>Kim</span>{" "}<span>Minseok</span></h1>
      <p className="phrase shape">Shape<br />the way<br />it feels.</p>
      <p className="phrase build">Build<br />the way<br />it works.</p>
      <p className="role">
        <span className="sr-only">{role}</span>
        <Scramble value={role} delay={800} />
      </p>
    </section>
  );
}

export default function Home() {
  const [play, setPlay] = useState(0);

  return (
    <main className="home-page">
      <SiteHeader onReplay={() => setPlay(n => n + 1)} />
      <Intro key={play} />
      <footer className="site-footer">
        <Location />
      </footer>
    </main>
  );
}
