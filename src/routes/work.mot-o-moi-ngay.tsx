import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { CaseStudyLayout } from "@/components/portfolio/page-layouts";
import { BulletList, CaseSection, Gallery } from "@/components/portfolio/proof-components";
import { Button } from "@/components/ui/button";
import { topikScreenshots } from "@/lib/ai-builder-content";
import { portfolioHead } from "@/lib/portfolio";

export const Route = createFileRoute("/work/mot-o-moi-ngay")({
  head: () =>
    portfolioHead(
      "Một ô mỗi ngày – TOPIK II Study App",
      "A mobile-friendly TOPIK II study app for Vietnamese learners, designed and built with Claude by Mai Hoang Linh.",
    ),
  component: Page,
});

function Page() {
  return (
    <CaseStudyLayout
      title={'Một ô mỗi ngày ("One box a day") – TOPIK II Study App'}
      subtitle="A mobile-friendly web app I built with Claude to practise for TOPIK II (levels 3–4) every day."
      meta={{
        Role: "Creator – idea, learning content structure, design direction, prompting & testing",
        Date: "12/2026",
        Tools: "Claude, Netlify",
      }}
    >
      <div className="pb-10">
        <Button asChild>
          <a
            href="https://luminous-stardust-a9c98e.netlify.app"
            target="_blank"
            rel="noopener noreferrer"
          >
            Open live app
            <ArrowUpRight />
          </a>
        </Button>
      </div>

      <CaseSection title="The problem">
        <p className="max-w-[760px] leading-relaxed">
          I'm learning Korean, and preparing for TOPIK II means practising vocabulary, reading and
          writing every day – but my materials were scattered across books, PDFs and notes.
        </p>
      </CaseSection>

      <CaseSection title="What I built">
        <p className="max-w-[760px] leading-relaxed">
          One app for daily practice, designed for Vietnamese learners:
        </p>
        <div className="mt-5">
          <BulletList
            items={[
              "Vocabulary flashcards and fill-in-the-blank sentences",
              "Sentence patterns and notes drawn from real exam questions",
              "Reading practice by question type, timed or untimed, with wrong-answer review",
              "Writing practice for questions 51–54 – type an answer or upload a photo of a handwritten essay for grading",
              "Upload exam PDFs, images or notes to extract content",
            ]}
          />
        </div>
      </CaseSection>

      <CaseSection title="Design">
        <p className="max-w-[760px] leading-relaxed">
          A red-and-white look inspired by Korean manuscript grid paper (원고지), so practising
          feels like writing in a real TOPIK answer sheet.
        </p>
        <div className="mt-8">
          <Gallery images={topikScreenshots} />
        </div>
      </CaseSection>

      <CaseSection title="How I worked with AI">
        <p className="max-w-[760px] leading-relaxed">
          I described each learning problem to Claude, turned it into features, tested every screen
          myself and refined the prompts until it worked, then deployed it on Netlify.
        </p>
      </CaseSection>

      <CaseSection title="What it shows">
        <p className="max-w-[760px] leading-relaxed">
          I can turn a real personal need into a working product with AI – from idea to live link.
        </p>
      </CaseSection>
    </CaseStudyLayout>
  );
}
