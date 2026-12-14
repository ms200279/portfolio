import { domains } from "./domains";
import DomainPanels from "./domain-panels";

export const metadata = {
  title: "Work — Kim Minseok",
  description: `Explore Kim Minseok’s work in ${domains.map(domain => domain.name).join(", ")}.`,
};

export default function DomainPage() {
  return (
    <>
      <h1 className="sr-only">Work by domain</h1>
      <DomainPanels />
    </>
  );
}
