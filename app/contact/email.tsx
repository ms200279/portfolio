"use client";

import { CopyIcon, useCopyText } from "../clipboard";

export default function Email({ address }: { address: string }) {
  const { label, copy, message } = useCopyText(address);

  return (
    <div className="contact-email">
      <a href={`mailto:${address}`}><span ref={label}>{address}</span></a>
      <button type="button" onClick={copy} aria-label="Copy email address">
        <CopyIcon />
      </button>
      <span role="status">{message}</span>
    </div>
  );
}
