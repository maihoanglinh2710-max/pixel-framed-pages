import { createFileRoute } from "@tanstack/react-router";
import { CaseStudyLayout } from "@/components/portfolio/page-layouts";
import {
  BulletList,
  CaseSection,
  ImageSlot,
  Observation,
  ProofCard,
} from "@/components/portfolio/proof-components";
import { caseImage, dinhHuongOther, dinhHuongTop } from "@/lib/case-studies";
import { portfolioHead } from "@/lib/portfolio";

export const Route = createFileRoute("/work/dinh-huong")({
  head: () =>
    portfolioHead(
      "Dinh Huong Make Up Academy – AI-scripted beauty videos",
      "Ideas and scripts written with AI, edited in CapCut, for a makeup artist and her academy.",
    ),
  component: Page,
});

function Page() {
  return (
    <CaseStudyLayout
      title="Dinh Huong Make Up Academy – AI-scripted beauty videos"
      subtitle="Ideas and scripts written with AI, edited in CapCut, for a makeup artist and her academy."
      meta={{
        Role: "Part-time Content Creator",
        Period: "06/2026 – Present",
        Platforms: "Facebook page (14K followers) + the founder’s personal page",
        Tools: "ChatGPT, Gemini, CapCut",
      }}
    >
      <div className="screenshot-single">
        <ImageSlot
          image={caseImage(
            "dinhhuong-page-14k.jpg",
            "Dinh Huong Make Up Academy Facebook page with 14K followers",
          )}
        />
      </div>
      <CaseSection title="Context">
        <p className="max-w-[760px] leading-relaxed">
          Dinh Huong is a makeup artist (weddings, events, shoots, MV/TVC) who also runs advanced
          makeup courses. I create content for two pages in parallel – the academy page and her
          personal page – to keep engagement steady.
        </p>
      </CaseSection>
      <CaseSection title="What I did">
        <BulletList
          items={[
            "Came up with video ideas and wrote the scripts and on-screen hooks.",
            "Edited every video in CapCut from footage filmed by a teammate.",
          ]}
        />
      </CaseSection>
      <CaseSection title="How I used AI">
        <BulletList
          items={[
            "Brainstorming hooks and topics, and writing scripts for the top-performing videos.",
            "A prompt workflow for ideas, scripts and captions that saves about 1–2 hours per video.",
          ]}
        />
      </CaseSection>
      <CaseSection title="Results">
        <h3>Top 3</h3>
        <div className="proof-grid proof-grid-large mt-5">
          {dinhHuongTop.map((item) => (
            <ProofCard
              key={item.title}
              image={item.image}
              caption={item.title}
              metric={item.metric}
              originalUrl={item.url}
            />
          ))}
        </div>
        <h3 className="mt-12">Other formats</h3>
        <div className="proof-grid proof-grid-small mt-5">
          {dinhHuongOther.map((item) => (
            <ProofCard
              key={item.title}
              image={item.image}
              caption={item.title}
              metric={item.metric}
            />
          ))}
        </div>
        <Observation>
          Product and review formats (18K–35K views) clearly outperformed course-promotion formats
          (1K–3.5K).
        </Observation>
      </CaseSection>
    </CaseStudyLayout>
  );
}
