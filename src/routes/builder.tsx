import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { CaseSection, ImageSlot, Observation } from "@/components/portfolio/proof-components";
import { Button } from "@/components/ui/button";
import { dueeFeatures, dueeHowItWorks, dueeLogo } from "@/lib/ai-builder-content";
import { portfolioHead } from "@/lib/portfolio";

export const Route = createFileRoute("/builder")({
  head: () =>
    portfolioHead(
      "Builder",
      "Product thinking and visual design for Duee Academy and Mai Hoang Linh’s AI-built portfolio.",
    ),
  component: Page,
});

function Page() {
  return (
    <>
      <header className="page-heading reveal">
        <p className="eyebrow">Ideas into projects</p>
        <h1 className="page-title">Builder</h1>
        <p className="page-subtitle">
          I can't code yet – I build with AI, and I own the product thinking and the design.
        </p>
      </header>

      <CaseSection title="Duee Academy – English learning website for an English centre">
        <div className="builder-card-heading">
          <p className="project-kicker">In progress</p>
          <Button asChild>
            <a href="https://anhduee-academy.vercel.app/" target="_blank" rel="noopener noreferrer">
              Visit live website
              <ArrowUpRight />
            </a>
          </Button>
        </div>
        <dl className="builder-meta">
          <div>
            <dt>Role</dt>
            <dd>Product & visual design owner</dd>
          </div>
          <div>
            <dt>Built with</dt>
            <dd>Claude, plus a developer friend for extra code</dd>
          </div>
          <div>
            <dt>Pilot test</dt>
            <dd>~10 students</dd>
          </div>
        </dl>

        <div className="builder-story-grid">
          <figure className="builder-logo-figure">
            <ImageSlot image={dueeLogo} className="builder-logo-image" />
            <figcaption>Approved Duee Academy logo</figcaption>
          </figure>
          <div>
            <h3>Logo story</h3>
            <p>
              I briefed ChatGPT with the idea and generated many versions until the owner approved
              this one: a D with a graduation cap and a curious cat.
            </p>
            <h3>My part</h3>
            <p>
              Visual identity, page layout, and deciding what each page should contain and in which
              order.
            </p>
          </div>
        </div>

        <section className="problem-features" aria-label="Problem to feature">
          <h3>Problem → Feature</h3>
          <div className="problem-feature-list">
            {dueeFeatures.map((item) => (
              <article className="problem-feature-row" key={item.problem}>
                <div className="problem-feature-copy">
                  <p className="problem-label">Problem</p>
                  <p>{item.problem}</p>
                  <ArrowDown aria-hidden="true" />
                  <p className="problem-label">Feature</p>
                  <h4>{item.feature}</h4>
                </div>
                <figure>
                  <ImageSlot image={item.image} className="builder-feature-image" />
                </figure>
              </article>
            ))}
          </div>
        </section>

        <figure className="builder-how-it-works">
          <ImageSlot image={dueeHowItWorks} className="builder-feature-image" />
          <figcaption>
            Teacher assigns → student practises → mistakes saved → teacher re-teaches weak areas.
          </figcaption>
        </figure>
        <Observation>
          <strong>Next step:</strong> Collecting feedback from the pilot group to improve the next
          version.
        </Observation>
      </CaseSection>

      <CaseSection title="This portfolio">
        <p className="project-detail-copy">
          Built with Lovable from my own content plan and prompts – structure, copy and image
          selection by me.
        </p>
      </CaseSection>
    </>
  );
}
