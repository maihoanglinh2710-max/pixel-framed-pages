import { createFileRoute } from "@tanstack/react-router";
import { CaseStudyLayout } from "@/components/portfolio/page-layouts";
import {
  BulletList,
  CaseSection,
  Gallery,
  ImageSlot,
  StatCard,
} from "@/components/portfolio/proof-components";
import { caseImage, glowResults } from "@/lib/case-studies";
import { portfolioHead } from "@/lib/portfolio";

export const Route = createFileRoute("/work/uncover-your-glow")({
  head: () =>
    portfolioHead(
      "Uncover Your Glow – Makeup workshop",
      "Leading the planning and delivery of a hands-on makeup workshop with 9.6/10 participant satisfaction.",
    ),
  component: Page,
});

const promotionImages = [
  caseImage(
    "glow-logo.jpg",
    "Glow MAKEUP brand logo with a makeup brush forming the letter l",
  ),
  caseImage(
    "glow-fanpage.jpg",
    "Uncover Your Glow Facebook page with 161 likes and 165 followers",
  ),
  caseImage(
    "glow-teaser-post.jpg",
    "Uncover Your Glow coming soon teaser Facebook post with 13 comments and 5 shares",
  ),
];

const eventDayImages = [
  caseImage(
    "glow-speaker-demo.jpg",
    "Makeup artist Pham Khang demonstrating techniques on a model during the workshop",
  ),
  caseImage(
    "glow-participants.jpg",
    "Participants practising makeup techniques at workshop tables with the event team guiding them",
  ),
  caseImage(
    "glow-team-photo.jpg",
    "Event team and participants posing with the Uncover Your Glow roll-up banner at check-in",
  ),
];

const planningImages = [
  caseImage(
    "glow-team-roles.jpg",
    "Uncover Your Glow team structure, responsibilities and speaker coordination",
  ),
  caseImage(
    "glow-timeline.jpg",
    "Uncover Your Glow planning timeline from invitations to confirmation emails",
  ),
  caseImage(
    "glow-run-of-show.jpg",
    "Uncover Your Glow event-day run of show and team responsibilities",
  ),
];

function Page() {
  return (
    <CaseStudyLayout
      title="Uncover Your Glow – Makeup workshop"
      subtitle="Leading a hands-on beauty workshop from early planning to event-day delivery."
      meta={{
        Role: "Event Leader",
        Period: "9 August 2025",
        Platforms: "In-person workshop",
      }}
    >
      <div className="screenshot-single glow-poster">
        <ImageSlot
          image={caseImage(
            "glow-poster-main.jpg",
            "Uncover Your Glow workshop poster featuring artist Pham Khang and model MH Linh",
          )}
        />
      </div>
      <CaseSection title="Context">
        <p className="max-w-[760px] leading-relaxed">
          Uncover Your Glow was a free, hands-on workshop at UFM × HELP University, led by makeup
          artist Pham Khang. Participants learned skin preparation, base makeup, eye makeup and
          lip techniques, then practised with guidance from the event team.
        </p>
      </CaseSection>
      <CaseSection title="What I did">
        <BulletList
          items={[
            "Oversaw overall planning and execution, ensuring all teams worked in sync.",
            "Coordinated four working teams covering content and programming, logistics, media and PR, and finance, alongside the speaker and assistants.",
            "Coordinated the planning timeline and event-day flow, from check-in and the live demonstration to practice, feedback and closing.",
          ]}
        />
      </CaseSection>
      <CaseSection title="Promotion">
        <Gallery images={promotionImages} />
        <p className="mt-4 text-xs text-muted-foreground">
          Event Facebook page: 161 likes · 165 followers. Teaser post: 13 comments · 5 shares.
        </p>
      </CaseSection>
      <CaseSection title="Event day">
        <Gallery images={eventDayImages} />
      </CaseSection>
      <CaseSection title="Results">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {glowResults.map((result) => (
            <StatCard key={result.label} number={result.number} label={result.label} />
          ))}
        </div>
        <figure className="mt-8">
          <ImageSlot
            image={caseImage(
              "glow-kpi-chart.jpg",
              "Uncover Your Glow KPI dashboard showing attendance, check-in, revenue and satisfaction results",
            )}
            className="rounded-lg border"
          />
          <figcaption className="mt-3 text-xs text-muted-foreground">
            Final event KPI dashboard: targets and actual results.
          </figcaption>
        </figure>
      </CaseSection>
      <CaseSection title="After the event">
        <figure className="screenshot-single">
          <ImageSlot
            image={caseImage(
              "glow-recap-post.jpg",
              "Uncover Your Glow recap Facebook post published 11 August 2025 with workshop photographs",
            )}
          />
          <figcaption className="p-5 text-xs text-muted-foreground">
            #RECAP post published on the event page after the workshop.
          </figcaption>
        </figure>
      </CaseSection>
      <CaseSection title="Planning documents">
        <Gallery images={planningImages} />
      </CaseSection>
    </CaseStudyLayout>
  );
}
