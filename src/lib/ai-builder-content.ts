import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { CaseSection, ImageSlot, Observation } from "@/components/portfolio/proof-components";
import { Button } from "@/components/ui/button";
import {
  dueeFeatures,
  dueeHowItWorks,
  dueeLogo,
  topikScreenshots,
} from "@/lib/ai-builder-content";
import { portfolioHead } from "@/lib/portfolio";

const topikFeatures = [
  {
    problem: "I forget new words a few days after studying them.",
    feature: "Daily flashcards with spaced repetition, plus a 5-minute quick review",
    image: topikScreenshots[1],
  },
  {
    problem: "Answer keys only show the right option, so I never learn why the others are wrong.",
    feature: "Every question translated, all 4 options explained, and the keywords that give the answer highlighted",
    image: topikScreenshots[2],
  },
  {
    problem: "Writing questions 51–54 feel impossible to start under time pressure.",
    feature: "Writing practice with a timer, live word count and model sentence patterns",
    image: topikScreenshots[3],
  },
];

export const Route = createFileRoute("/builder")({
  head: () =>
    portfolioHead(
      "Builder",
      "Product thinking and visual design for the TOPIK II study app, Duee Academy and Mai Hoang Linh’s AI-built portfolio.",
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

      <CaseSection title="Một ô mỗi ngày – TOPIK II study app (Korean)">
        <div className="builder-card-heading">
          <p className="project-kicker">Live · used daily</p>
          <div className="flex flex-wrap gap-3">
            <Button asChild>
              <a
                href="https://luminous-stardust-a9c98e.netlify.app"
                target="_blank"
                rel="noopener noreferrer"
              >
                Open the app
                <ArrowUpRight />
              </a>
            </Button>
            <Button variant="editorial" asChild>
              <Link to="/work/mot-o-moi-ngay">
                Read the case study
                <ArrowUpRight />
              </Link>
            </Button>
          </div>
        </div>
        <dl className="builder-meta">
          <div>
            <dt>Role</dt>
            <dd>Product owner, designer and first user</dd>
          </div>
          <div>
            <dt>Built with</dt>
            <dd>Claude – every line of code written through prompts</dd>
          </div>
          <div>
            <dt>Runs on</dt>
            <dd>Phone + laptop, synced (Netlify, Firebase)</dd>
          </div>
        </dl>

        <figure className="builder-how-it-works">
          <ImageSlot
            image={topikScreenshots[0]}
            className="builder-feature-image"
          />
          <figcaption>
            One screen a day: review cards, a reading set, a writing prompt – and a panda that
            cheers or sulks.
          </figcaption>
        </figure>

        <section className="problem-features" aria-label="TOPIK problem to feature">
          <h3>Problem → Feature</h3>
          <div className="problem-feature-list">
            {topikFeatures.map((item) => (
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
        <Observation>
          <strong>My part:</strong> I decided what to build from my own study pain points, tested
          every version on my phone, and kept asking for changes until it fit how I learn.
        </Observation>
      </CaseSection>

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
