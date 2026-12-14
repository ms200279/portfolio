export const domains = [
  {
    slug: "ai-tech",
    name: "AI & Tech",
    description: "Tools for coordinating people and AI agents across projects.",
    project: "Orbit",
    year: 2026,
    work: "AI workspace · UX/UI design & development",
  },
  {
    slug: "exhibition",
    name: "Exhibition",
    description: "Digital archives that keep exhibitions open after the show ends.",
    project: "Graduation Exhibition",
    year: 2026,
    work: "Digital archive · Web design & development",
  },
  {
    slug: "robot",
    name: "Robot",
    description: "Modular robots that work together to search disaster sites.",
    project: "MYRMEX",
    year: 2026,
    work: "Swarm robotics · Industrial design & prototyping",
  },
  {
    slug: "pet",
    name: "Pet",
    description: "Furniture shaped by how cats climb, rest and eat at home.",
    project: "Modular Cat Tower",
    year: 2026,
    work: "Pet furniture · Industrial design",
  },
] as const;

export type Domain = (typeof domains)[number];
