import Link from "next/link";

export default function Logo({ onReplay }: { onReplay?: () => void }) {
  const wordmark = (
    <span className="logo-track">
      designed by{" "}<span className="logo-kim">kim<span className="logo-rest"> min seok</span></span>
    </span>
  );

  return onReplay ? (
    <button className="logo" aria-label="designed by kim — kim min seok, replay introduction" onClick={onReplay}>
      {wordmark}
    </button>
  ) : (
    <Link className="logo" href="/" aria-label="designed by kim — kim min seok, home">
      {wordmark}
    </Link>
  );
}
