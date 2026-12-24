import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Download } from "lucide-react";
import {
  PortfolioNotFound,
  PortfolioRouteError,
} from "@/components/portfolio/page-layouts";
import { CaseSection, ImageSlot } from "@/components/portfolio/proof-components";
import { Button } from "@/components/ui/button";
import { caseImage } from "@/lib/case-studies";
import { getRequestOrigin } from "@/lib/origin.functions";
import { portfolioHead } from "@/lib/portfolio";

export const Route = createFileRoute("/about")({
  loader: async () => ({ origin: await getRequestOrigin() }),
  head: ({ loaderData }) =>
    portfolioHead(
      "About me",
      "About Mai Hoang Linh, a final-year Marketing student in Ho Chi Minh City using AI as her main creative tool.",
      loaderData?.origin,
    ),
  errorComponent: PortfolioRouteError,
  notFoundComponent: PortfolioNotFound,
  component: Page,
});

type Experience = {
  period: string;
  role: string;
  organization: string;
  path?: "/work/fanviet" | "/work/dinh-huong" | "/work/isfm";
  description?: string;
};

const experiences: readonly Experience[] = [
  {
    period: "08/2025 – Present",
    role: "Content & Operations Collaborator",
    organization: "Fanviet",
    path: "/work/fanviet",
  },
  {
    period: "06/2026 – Present",
    role: "Part-time AI Content Creator",
    organization: "Dinh Huong Make Up Academy",
    path: "/work/dinh-huong",
  },
  {
    period: "09/2026 – 11/2026",
    role: "TikTok Advertising Operations Intern",
    organization: "Kans Vietnam",
    description:
      "Supported ~20 KOLs and 100 KOCs across 3 makeup campaigns; daily ROI reporting.",
  },
  {
    period: "2024 – Present",
    role: "Communications & Marketing Support",
    organization: "ISFM – UFM",
    path: "/work/isfm",
  },
];

const scholarshipImage = caseImage(
  "about-scholarship-award.jpg",
  "Mai Hoang Linh receiving her Academic Excellence Scholarship at UFM",
);

function Page() {
  return (
    <>
      <header className="about-hero reveal">
        <figure className="about-portrait">
          <img
            src="/images/about-profile.jpg"
            alt="Portrait of Mai Hoang Linh in a black shirt"
            width={746}
            height={1000}
            fetchPriority="high"
          />
        </figure>
        <div className="about-intro">
          <p className="eyebrow">Mai Hoang Linh</p>
          <h1 className="page-title">Hi, I'm Linh.</h1>
          <div className="about-intro-copy">
            <p>
              I'm a final-year Marketing student in UFM's international program with HELP
              University (Malaysia), where every class is taught in English by international
              lecturers.
            </p>
            <p>
              AI is part of almost everything I do – studying, daily life and work. What I enjoy
              most is the prompt itself: turning a picture in my head into words a model
              understands, then iterating until the result feels alive. Working this way makes me
              more creative, not less.
            </p>
            <p>
              I try something new with AI almost every day, and I want to go deep into prompt
              design and AI-powered creative work.
            </p>
          </div>
        </div>
      </header>

      <CaseSection title="Education">
        <div className="about-education">
          <div className="about-education-list">
            <article>
              <h3>University of Finance – Marketing (UFM) × HELP University</h3>
              <p>Bachelor of Marketing, expected 12/2026 – taught entirely in English.</p>
            </article>
            <article>
              <h3>Academic Excellence Scholarship</h3>
              <p>(semester GPA 3.6/4.0), 2024–2025</p>
            </article>
          </div>
          <figure className="about-award">
            <ImageSlot image={scholarshipImage} className="about-award-image" />
            <figcaption>Academic Excellence Scholarship, 2024–2025</figcaption>
          </figure>
        </div>
      </CaseSection>

      <CaseSection title="Experience">
        <ol className="about-timeline">
          {experiences.map((item) => (
            <li key={`${item.period}-${item.organization}`}>
              <p className="about-timeline-period">{item.period}</p>
              <div>
                <h3>{item.role}</h3>
                {item.path ? (
                  <Link to={item.path} className="text-link about-timeline-link">
                    {item.organization}
                    <ArrowUpRight />
                  </Link>
                ) : (
                  <p className="about-timeline-organization">{item.organization}</p>
                )}
                {item.description ? (
                  <p className="about-timeline-description">{item.description}</p>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      </CaseSection>

      <CaseSection title="Languages">
        <ul className="about-languages">
          <li>
            <strong>English</strong>
            <span>IELTS 5.5, studying in English daily</span>
          </li>
          <li>
            <strong>Korean</strong>
            <span>Basic, currently studying</span>
          </li>
        </ul>
      </CaseSection>

      <CaseSection title="Contact">
        <div className="about-contact">
          <a href="mailto:maihoanglinh2710@gmail.com" className="contact-email">
            maihoanglinh2710@gmail.com
            <ArrowUpRight />
          </a>
          <Button variant="editorial" asChild>
            <a href="https://drive.google.com/file/d/1dAXgWt70_PP44xOLcxLsKwbBZuSJXGmG/view?usp=sharing" target="_blank" rel="noopener noreferrer">
              <Download />
              Download CV
            </a>
          </Button>
        </div>
      </CaseSection>
    </>
  );
}
