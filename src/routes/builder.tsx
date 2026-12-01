import { createFileRoute } from "@tanstack/react-router";
import { PageLayout } from "@/components/portfolio/page-layouts";
import { portfolioHead } from "@/lib/portfolio";

export const Route = createFileRoute("/builder")({
  head: () =>
    portfolioHead(
      "Builder",
      "AI builder projects from Mai Hoang Linh, a final-year Marketing student in Ho Chi Minh City.",
    ),
  component: Page,
});

function Page() {
  return (
    <PageLayout
      title="Builder"
      eyebrow="Ideas into projects"
      sections={["Projects", "Process", "Tools"]}
    />
  );
}
