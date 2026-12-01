import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { EmptySection } from "@/components/portfolio/page-layouts";
import { projects, portfolioHead } from "@/lib/portfolio";

export const Route = createFileRoute("/")({
  head: () =>
    portfolioHead(
      "Marketing & AI Portfolio",
      "Mai Hoang Linh, a final-year Marketing student in Ho Chi Minh City, working with AI as her main creative tool. Explore her work, AI Lab, and builder projects.",
    ),
  component: Index,
});

function Index() {
  return (
    <>
      <header className="home-intro reveal">
        <p className="eyebrow">Marketing · AI · Communication</p>
        <h1 className="home-title">
          Mai Hoang Linh<span className="text-primary">.</span>
        </h1>
        <div className="intro-bottom">
          <div>
            <p className="intro-copy">
              A final-year Marketing student in Ho Chi Minh City,
              <br className="hidden md:block" /> with AI as my main creative tool.
            </p>
            <p className="interest-line">
              AI Communication <span className="mx-2">/</span> AI Builder{" "}
              <span className="mx-2">/</span> Marketing
            </p>
          </div>
          <a href="#selected-work" className="text-link">
            Explore my work <ArrowDown className="size-4" />
          </a>
        </div>
      </header>
      <section id="selected-work" className="work-section">
        <div className="section-heading">
          <h2>Selected work</h2>
          <span className="text-xs text-muted-foreground">01 — 04</span>
        </div>
        <div className="work-grid">
          {projects.map((project) => (
            <Link to={project.path} key={project.path} className="work-card scroll-reveal">
              <div className="work-card-space" aria-hidden="true">
                <span className="work-number">{project.number}</span>
              </div>
              <div className="work-card-caption">
                <h3>{project.title}</h3>
                <ArrowUpRight />
              </div>
            </Link>
          ))}
        </div>
      </section>
      <EmptySection title="AI Lab" />
      <EmptySection title="Builder" />
    </>
  );
}
