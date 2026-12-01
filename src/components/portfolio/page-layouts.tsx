import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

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
  meta?: Partial<Record<"Role" | "Period" | "Platforms" | "Tools", string>>;
  children?: ReactNode;
}) {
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
        {(["Role", "Period", "Platforms", "Tools"] as const).map((label) => (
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
