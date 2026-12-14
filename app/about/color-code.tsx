"use client";

import { useEffect, useRef, useState } from "react";

export default function ColorCode({ hex }: { hex: string }) {
  const [message, setMessage] = useState("");
  const label = useRef<HTMLSpanElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(hex);
      setMessage("Copied");
    } catch {
      // Local previews can lack clipboard access. Select just the hex code.
      if (!label.current) return;
      const range = document.createRange();
      range.selectNodeContents(label.current);
      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
      setMessage("Copy manually");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMessage(""), 2200);
  }

  return (
    <button className="about-code" onClick={copy} aria-label={`Copy ${hex}`}>
      <span ref={label}>{hex}</span>
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
        <rect x="5.5" y="5.5" width="9" height="9" rx="1.3" />
        <path d="M3 10.5h-.2c-.72 0-1.3-.58-1.3-1.3V2.8c0-.72.58-1.3 1.3-1.3h6.4c.72 0 1.3.58 1.3 1.3V3" />
      </svg>
      <span role="status">{message}</span>
    </button>
  );
}
