import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight, Download, Clapperboard, Sparkles, Blocks } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  PortfolioNotFound,
  PortfolioRouteError,
} from "@/components/portfolio/page-layouts";
import { StatCard, ToolChips } from "@/components/portfolio/proof-components";
import { getRequestOrigin } from "@/lib/origin.functions";
import { portfolioHead } from "@/lib/portfolio";
import { homeStats, selectedWork, toolkit } from "@/lib/home-content";

const imgSrc = (image: string) =>
  image.startsWith("http") || image.startsWith("/") ? image : `/images/${image}`;

export const Route = createFileRoute("/")({
  loader: async () => ({ origin: await getRequestOrigin() }),
  head: ({ loaderData }) =>
    portfolioHead(
      "Marketing & AI Portfolio",
      "Mai Hoang Linh, a final-year Marketing student in Ho Chi Minh City, working with AI as her main creative tool. Explore her work, AI Lab, and builder projects.",
      loaderData?.origin,
    ),
  errorComponent: PortfolioRouteError,
  notFoundComponent: PortfolioNotFound,
  component: Index,
});

function Index() {
  return (
    <>
      <header className="home-hero reveal">
        <div className="hero-copy">
          <p className="eyebrow">Mai Hoang Linh · Marketing × AI</p>
          <h1 className="hero-headline">
            I turn ideas into content with AI – from viral clips to working prototypes.
          </h1>
          <p className="hero-description">
            Final-year Marketing student at UFM × HELP University (taught entirely in English). I
            script and edit short videos, write for pages with up to 121K followers, design AI
            visuals, and build small products with AI.
          </p>
          <div className="hero-actions">
            <Button variant="cv" asChild>
              <a href="#selected-work">
                See my work
                <ArrowDown />
              </a>
            </Button>
            <Button variant="editorial" asChild>
              <a href="https://drive.google.com/file/d/1dAXgWt70_PP44xOLcxLsKwbBZuSJXGmG/view?usp=sharing" target="_blank" rel="noopener noreferrer">
                <Download />
                Download CV
              </a>
            </Button>
          </div>
        </div>
        <figure className="hero-portrait">
          <img
            src="/images/about-profile.jpg"
            alt="Portrait of Mai Hoang Linh in a black shirt"
            fetchPriority="high"
            width={746}
            height={1000}
          />
        </figure>
      </header>
      <section className="home-stats" aria-label="Portfolio results">
        {homeStats.map((stat) => (
          <StatCard key={stat.number} number={stat.number} label={stat.label} />
        ))}
      </section>
      <section className="hiring-section scroll-reveal" aria-labelledby="hiring-heading">
        <div className="section-heading">
          <h2 id="hiring-heading">What are you hiring for?</h2>
        </div>
        <div className="hiring-grid">
          <article className="hiring-card">
            <Clapperboard className="hiring-icon" />
            <h3>Content &amp; Social</h3>
            <p>Scripts, short videos and posts that grow pages.</p>
            <div className="hiring-links">
              <Link to="/work/fanviet" className="text-link">
                FansViet
                <ArrowUpRight />
              </Link>
              <Link to="/work/dinh-huong" className="text-link">
                Dinh Huong Make Up
                <ArrowUpRight />
              </Link>
              <Link to="/work/isfm" className="text-link">
                ISFM
                <ArrowUpRight />
              </Link>
            </div>
          </article>
          <article className="hiring-card">
            <Sparkles className="hiring-icon" />
            <h3>AI Creative</h3>
            <p>Prompt → generate → select → refine by hand.</p>
            <div className="hiring-links">
              <Link to="/ai-lab" className="text-link">
                AI Lab
                <ArrowUpRight />
              </Link>
            </div>
          </article>
          <article className="hiring-card">
            <Blocks className="hiring-icon" />
            <h3>AI Builder</h3>
            <p>Products and prototypes built with AI.</p>
            <div className="hiring-links">
              <Link to="/builder" className="text-link">
                Builder
                <ArrowUpRight />
              </Link>
              <Link to="/work/mot-o-moi-ngay" className="text-link">
                TOPIK II Study App
                <ArrowUpRight />
              </Link>
            </div>
          </article>
        </div>
      </section>
      <section id="selected-work" className="work-section">
        <div className="section-heading">
          <h2>Selected work</h2>
          <span className="text-xs text-muted-foreground">
            01 — {String(selectedWork.length).padStart(2, "0")}
          </span>
        </div>
        <div className="work-grid">
          {selectedWork.map((project) => (
            <Link
              to={project.path}
              key={project.path + project.title}
              className="work-card project-card scroll-reveal"
            >
              <div className="project-image">
                <img src={imgSrc(project.image)} alt={project.alt} loading="lazy" />
              </div>
              <div className="project-caption">
                <span className="metric-badge">{project.metric}</span>
                <div className="project-title-row">
                  <h3>{project.title}</h3>
                  <ArrowUpRight />
                </div>
                <p>{project.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section className="toolkit-section scroll-reveal" aria-labelledby="toolkit-heading">
        <h2 id="toolkit-heading">My toolkit</h2>
        <ToolChips tools={toolkit} />
      </section>
      <section className="contact-band scroll-reveal">
        <p className="eyebrow">Let’s create something</p>
        <h2>Have a brief? Let's make it.</h2>
        <a href="mailto:maihoanglinh2710@gmail.com" className="contact-email">
          maihoanglinh2710@gmail.com
          <ArrowUpRight />
        </a>
      </section>
    </>
  );
}
