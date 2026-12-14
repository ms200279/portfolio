import Link from "next/link";
import { notFound } from "next/navigation";
import { DomainEntry } from "../domain-motion";
import { domains } from "../domains";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return domains.map(({ slug }) => ({ slug }));
}

async function getDomain({ params }: Props) {
  const { slug } = await params;
  return domains.find(domain => domain.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const domain = await getDomain(props);
  return { title: `${domain.name} — Kim Minseok`, description: domain.description };
}

export default async function DomainWork(props: Props) {
  const domain = await getDomain(props);
  return (
    <DomainEntry slug={domain.slug}>
      <div className="domain-heading">
        <h1>{domain.name}</h1>
        <Link className="domain-back" href="/domain">
          <svg aria-hidden="true" viewBox="0 0 40 16" fill="none" stroke="currentColor">
            <path d="M39 13H2L13 2" pathLength="1" />
          </svg>
          Back
        </Link>
      </div>
      <div className="domain-project" role="group" tabIndex={0} aria-labelledby="project-title">
        <div className="project-info">
          <h2 id="project-title">{domain.project}</h2>
          <p>{domain.work}</p>
          <time dateTime={String(domain.year)}>{domain.year}</time>
        </div>
      </div>
    </DomainEntry>
  );
}
