import { createFileRoute, Link } from "@tanstack/react-router";
import {
  CaseSection,
  Gallery,
  Note,
  PageFlipGallery,
  ToolChips,
} from "@/components/portfolio/proof-components";
import { Button } from "@/components/ui/button";
import {
  aiToolkit,
  aiWorkflow,
  phamKhangPages,
  portraitImages,
  productConcepts,
  topikProject,
} from "@/lib/ai-builder-content";
import { portfolioHead } from "@/lib/portfolio";

export const Route = createFileRoute("/ai-lab")({
  head: () =>
    portfolioHead(
      "AI Lab",
      "AI-assisted course books, product concepts and community portrait edits by Mai Hoang Linh.",
    ),
  component: Page,
});

function Page() {
  return (
    <>
      <header className="page-heading reveal">
        <p className="eyebrow">Experiments & explorations</p>
        <h1 className="page-title">AI Lab</h1>
        <p className="page-subtitle">How I work with AI:</p>
        <ol className="ai-workflow" aria-label="How I work with AI">
          {aiWorkflow.map((step, index) => (
            <li key={step}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <p>{step}</p>
            </li>
          ))}
        </ol>
      </header>

      <CaseSection title="Featured">
        <article>
          <div className="project-detail-heading">
            <div>
              <p className="project-kicker">Freelance · In progress</p>
              <h3>PhamKhang Makeup Class – Advanced makeup course book</h3>
            </div>
          </div>
          <p className="project-detail-copy">
            A course book for professional makeup artist Pham Khang. I used AI to write the lesson
            content, get layout advice and generate a consistent set of model images across angles
            and chapters, then finished the pages in Canva Pro.
          </p>
          <ToolChips tools={["Gemini", "ChatGPT", "Claude", "Canva Pro"]} />
          <PageFlipGallery images={phamKhangPages} label="PhamKhang course book pages" />
          <Note>Shared with the permission of makeup artist Pham Khang.</Note>
        </article>
      </CaseSection>

      <CaseSection title="Projects">
        <article className="concept-card">
          <p className="project-kicker">{topikProject.tag}</p>
          <h3 className="mt-3">{topikProject.title}</h3>
          <p>{topikProject.description}</p>
          <Button variant="editorial" asChild className="mt-6">
            <Link to={topikProject.path}>View case study</Link>
          </Button>
        </article>
      </CaseSection>

      <CaseSection title="Product concepts">
        <p className="project-kicker">Academic projects</p>
        <p className="project-detail-copy">
          For marketing courses I turn my own product ideas into visuals: I prompt ChatGPT and
          Google Flow with the features from my report, generate until the image matches the idea,
          then add text and fix details in Canva Pro and Photoshop.
        </p>
        <div className="concept-list">
          {productConcepts.map((concept) => (
            <article className="concept-card" key={concept.title}>
              <h3>{concept.title}</h3>
              <p>{concept.description}</p>
              <Gallery images={concept.images} />
            </article>
          ))}
        </div>
        <Note>
          Academic concepts – not affiliated with American Tourister, Minh Long or Crystal Jade.
        </Note>
      </CaseSection>

      <CaseSection title="AI for good">
        <h3>Helping older people get a proper portrait</h3>
        <p className="project-detail-copy">
          In a Facebook photo-editing community I regularly make free AI edits for older members –
          for example turning a casual snapshot into a formal portrait for a family memorial. One of
          these replies drew around 73 reactions.
        </p>
        <Gallery images={portraitImages} />
        <Note>Faces and names blurred for privacy.</Note>
      </CaseSection>

      <CaseSection title="My AI toolkit">
        <div className="ai-toolkit-groups">
          {aiToolkit.map((group) => (
            <section key={group.label} aria-label={group.label}>
              <h3>{group.label}</h3>
              <ToolChips tools={group.tools} />
            </section>
          ))}
        </div>
      </CaseSection>
    </>
  );
}
