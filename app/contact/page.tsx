import Location from "../location";
import Scramble from "../scramble";
import SiteHeader from "../site-header";
import Email from "./email";
import "./contact.css";

export const metadata = {
  title: "Contact — Kim Minseok",
  description: "What can we build together? Get in touch with Kim Minseok, designer and developer.",
};

const headline = ["What can we", "build together?"];
const email = "mgim7772@gmail.com";
const phone = "+82 10 2371 7664";

// LinkedIn and résumé links can join this list when their URLs are ready.
const profiles = [
  { label: "GitHub", href: "https://github.com/ms200279" },
];

export default function ContactPage() {
  return (
    <main className="contact-page">
      <SiteHeader />
      <div className="contact-content">
        <div className="contact-intro">
          <h1>
            <span className="sr-only">{headline.join(" ")}</span>
            {headline.map((line, index) => (
              <Scramble key={line} value={line} delay={180 + index * 220} speed={35} />
            ))}
          </h1>
        </div>
        <div className="contact-right">
          <p className="contact-status">open to work</p>
          <address className="contact-details">
            <Email address={email} />
            <div className="contact-links">
              {profiles.map(({ label, href }) => (
                <a key={href} href={href} target="_blank" rel="noopener noreferrer">
                  {label}
                  <svg viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor">
                    <path pathLength="1" d="M2 18L17.5 2.5H6" />
                  </svg>
                </a>
              ))}
              <a href={`tel:${phone.replaceAll(" ", "")}`}>{phone}</a>
            </div>
          </address>
        </div>
      </div>
      <footer className="site-footer">
        <Location />
        <small>© {new Date().getFullYear()} Kim Minseok</small>
      </footer>
    </main>
  );
}
