import Link from "next/link";
import Logo from "./logo";

export default function SiteHeader({ onReplay }: { onReplay?: () => void }) {
  return (
    <header>
      <Logo onReplay={onReplay} />
      <nav aria-label="Portfolio">
        <Link href="/domain"><span>Work</span></Link>
        <Link href="/about"><span>About</span></Link>
        <Link href="/contact"><span>Contact</span></Link>
      </nav>
    </header>
  );
}
