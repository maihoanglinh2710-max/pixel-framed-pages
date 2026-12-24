import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

export function PortfolioRouteError() {
  return (
    <section className="empty-section" aria-labelledby="portfolio-error-title">
      <h1 id="portfolio-error-title">This page didn't load</h1>
      <Link to="/" className="text-link">
        Return home
      </Link>
    </section>
  );
}

export function PortfolioNotFound() {
  return (
    <section className="empty-section" aria-labelledby="portfolio-not-found-title">
      <h1 id="portfolio-not-found-title">Page not found</h1>
      <Link to="/" className="text-link">
        Return home
      </Link>
    </section>
  );
}

export function EmptySection({ title }: { title: string }) {
  return (
    <section className="empty-section scroll-reveal" aria-label={title}>
      <h2>{title}</h2>
    </section>
  );
}

export function PageLayout({
  title,
  eyebrow,
  sections,
}: {
  title: string;
  eyebrow: string;
  sections: readonly string[];
}) {
  return (
    <>
      <header className="page-heading reveal">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="page-title">{title}</h1>
      </header>
      {sections.map((section) => (
        <EmptySection title={section} key={section} />
      ))}
    </>
  );
}

export function CaseStudyLayout({
  title,
  subtitle,
  meta,
  children,
}: {
  title: string;
  subtitle?: string;
  meta?: Partial<Record<"Role" | "Period" | "Date" | "Platforms" | "Tools", string>>;
  children?: ReactNode;
}) {
  const metaLabels = [
    "Role",
    meta?.Date === undefined ? "Period" : "Date",
    "Platforms",
    "Tools",
  ] as const;
  return (
    <>
      <header className="page-heading reveal">
        <Link to="/" className="text-link">
          <ArrowLeft className="size-4" />
          All work
        </Link>
        <h1 className="page-title">{title}</h1>
        {subtitle ? (
          <p className="page-subtitle">{subtitle}</p>
        ) : (
          <div className="h-6" aria-hidden="true" />
        )}
      </header>
      <dl className="meta-row">
        {metaLabels.map((label) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{meta?.[label] ?? ""}</dd>
          </div>
        ))}
      </dl>
      {children ??
        ["Context", "What I did", "How I used AI", "Results", "Gallery"].map((section) => (
          <EmptySection key={section} title={section} />
        ))}
    </>
  );
}
