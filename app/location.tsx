"use client";

import { useEffect, useState } from "react";

const seoulClock = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Seoul",
  hourCycle: "h23",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
});

export default function Location() {
  const [showTime, setShowTime] = useState(false);
  const [time, setTime] = useState("");

  useEffect(() => {
    if (!showTime) return;
    let timer: number;
    function tick() {
      const now = Date.now();
      setTime(seoulClock.format(now));
      timer = window.setTimeout(tick, 1000 - now % 1000);
    }
    tick();
    return () => window.clearTimeout(timer);
  }, [showTime]);

  return (
    <button
      className="home-location"
      data-clock={showTime}
      onPointerEnter={event => {
        if (event.pointerType !== "touch") setShowTime(true);
      }}
      onPointerLeave={event => {
        if (event.pointerType !== "touch") setShowTime(false);
      }}
      onClick={() => setShowTime(shown => !shown)}
      onBlur={() => setShowTime(false)}
      onKeyDown={event => {
        if (event.key === "Escape") setShowTime(false);
      }}
    >
      <span aria-hidden={showTime}>located in the Republic of Korea</span>
      <span aria-hidden={!showTime}>local time <time>{time}</time></span>
    </button>
  );
}
