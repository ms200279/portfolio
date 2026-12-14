import Scramble from "../scramble";
import AboutFrame from "./about-frame";
import ColorCode from "./color-code";
import "./about.css";

const lines = [
  "Structured by logic.",
  "Driven by intuition.",
  "Defined by the space between.",
];

const identity = { name: "Interstice Blue", hex: "#454D80" };
const palette = [
  {
    name: "Blue",
    hex: "#325E92",
    description: "I break a problem down until I can see how each part affects the others.",
  },
  {
    name: "Violet",
    hex: "#583C6E",
    description: "I move between sketches and code to find ideas I’d miss working in just one medium.",
  },
  {
    ...identity,
    description: "I fine-tune the spacing, proportions and timing until each interaction feels natural.",
  },
];

export const metadata = {
  title: "About — Kim Minseok",
  description: `Kim Minseok, designer and developer. ${lines.join(" ")}`,
};

export default function AboutPage() {
  return (
    <AboutFrame>
      <section className="about-cover" aria-label="Introduction">
        <div className="about-swatch" tabIndex={-1}>
          <div className="about-label">
            <p>{identity.name}</p>
            <ColorCode hex={identity.hex} />
          </div>
          <p className="about-signature">
            <strong>Kim Minseok</strong>
            <span>Designer &amp; Developer</span>
          </p>
        </div>
        <h1 className="about-statement">
          <span className="sr-only">{lines.join(" ")}</span>
          {lines.map((line, index) => (
            <Scramble key={line} value={line} delay={590 + 230 * index} speed={30} />
          ))}
        </h1>
      </section>
      <section className="about-personality" aria-labelledby="personality">
        <h2 id="personality">Personality</h2>
        <div className="about-palette">
          {palette.map(({ name, hex, description }) => (
            <div key={hex}>
              <div className="about-sample" tabIndex={-1} style={{ backgroundColor: hex }}>
                <div className="about-label">
                  <h3>{name}</h3>
                  <ColorCode hex={hex} />
                </div>
              </div>
              <p>{description}</p>
            </div>
          ))}
        </div>
      </section>
    </AboutFrame>
  );
}
