import { createFileRoute } from "@tanstack/react-router";
import { PageLayout } from "@/components/portfolio/page-layouts";
import { portfolioHead } from "@/lib/portfolio";

export const Route = createFileRoute("/ai-lab")({
  head: () =>
    portfolioHead(
      "AI Lab",
      "AI experiments and writing samples from Mai Hoang Linh’s creative practice.",
    ),
  component: Page,
});

function Page() {
  return (
    <PageLayout
      title="AI Lab"
      eyebrow="Experiments & explorations"
      sections={["Experiments", "Writing samples", "Tools"]}
    />
  );
}
