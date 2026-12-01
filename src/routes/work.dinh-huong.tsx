import { createFileRoute } from "@tanstack/react-router";
import { CaseStudyLayout } from "@/components/portfolio/page-layouts";
import { portfolioHead } from "@/lib/portfolio";

export const Route = createFileRoute("/work/dinh-huong")({
  head: () =>
    portfolioHead(
      "Dinh Huong Make Up",
      "Dinh Huong Make Up — a case study in Mai Hoang Linh’s marketing and AI portfolio.",
    ),
  component: Page,
});

function Page() {
  return <CaseStudyLayout title="Dinh Huong Make Up" />;
}
