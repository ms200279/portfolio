import SiteHeader from "../site-header";
import { DomainMotion } from "./domain-motion";
import "./domain.css";

export default function DomainLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="domain-page">
      <SiteHeader />
      <DomainMotion>{children}</DomainMotion>
    </main>
  );
}
