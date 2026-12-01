import { createFileRoute } from "@tanstack/react-router";
import { PageLayout } from "@/components/portfolio/page-layouts";
import { portfolioHead } from "@/lib/portfolio";

export const Route = createFileRoute("/about")({
  head: () =>
    portfolioHead(
      "About me",
      "About Mai Hoang Linh, a final-year Marketing student in Ho Chi Minh City using AI as her main creative tool.",
    ),
  component: Page,
});

function Page() {
  return (
    <PageLayout
      title="About me"
      eyebrow="Mai Hoang Linh"
      sections={["Background", "Skills", "Tools"]}
    />
  );
}
