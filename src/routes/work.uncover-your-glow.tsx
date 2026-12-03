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
      <CaseSection title="Planning documents">
        <Gallery images={planningImages} />
      </CaseSection>
    </CaseStudyLayout>
  );
}
