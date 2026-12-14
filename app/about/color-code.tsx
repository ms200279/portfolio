"use client";

import { CopyIcon, useCopyText } from "../clipboard";

export default function ColorCode({ hex }: { hex: string }) {
  const { label, copy, message } = useCopyText(hex);

  return (
    <button className="about-code" onClick={copy} aria-label={`Copy ${hex}`}>
      <span ref={label}>{hex}</span>
      <CopyIcon />
      <span role="status">{message}</span>
    </button>
  );
}
