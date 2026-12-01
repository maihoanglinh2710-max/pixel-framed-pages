import { createFileRoute } from "@tanstack/react-router";
import { CaseStudyLayout } from "@/components/portfolio/page-layouts";
import { portfolioHead } from "@/lib/portfolio";

export const Route = createFileRoute("/work/uncover-your-glow")({
  head: () =>
    portfolioHead(
      "Uncover Your Glow",
      "Uncover Your Glow — a case study in Mai Hoang Linh’s marketing and AI portfolio.",
    ),
  component: Page,
});

function Page() {
  return <CaseStudyLayout title="Uncover Your Glow" />;
}
