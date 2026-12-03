import { createFileRoute } from "@tanstack/react-router";
import { CaseStudyLayout } from "@/components/portfolio/page-layouts";
import { BulletList, CaseSection, ImageSlot, Note } from "@/components/portfolio/proof-components";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { caseImage, isfmWritingSamples } from "@/lib/case-studies";
import { portfolioHead } from "@/lib/portfolio";

export const Route = createFileRoute("/work/isfm")({
  head: () =>
    portfolioHead(
      "ISFM – UFM – Launching an official page",
      "Co-founding the institute’s first official Facebook page and writing admissions, campaign and event content.",
    ),
  component: Page,
});

function Page() {
  return (
    <CaseStudyLayout
      title="ISFM – UFM – Launching an official page"
      subtitle="Co-founded the institute's first official Facebook page and keep writing for it."
      meta={{
        Role: "Co-founder & content writer",
        Period: "2024 – Present",
        Platforms: "Facebook (9.8K followers)",
      }}
    >
      <div className="screenshot-single">
        <ImageSlot
          image={caseImage(
            "isfm-page-9k8.jpg",
            "Official ISFM – UFM Facebook page showing 9.8K followers",
          )}
        />
      </div>
      <CaseSection title="Context">
        <p className="max-w-[760px] leading-relaxed">
          The International School of Finance – Marketing (UFM, in partnership with HELP
          University) had no official Facebook page. With fellow students, I helped create one to
          bring all program information together and raise awareness.
        </p>
      </CaseSection>
      <CaseSection title="What I did">
        <BulletList
          items={[
            "Co-founded the page and write admissions, campaign and event posts.",
            "Coordinated 20–30 student collaborators with Google Sheets and supported campus events of 100–200 attendees.",
            "Worked with the design team: they create the visuals, I write the copy.",
          ]}
        />
      </CaseSection>
      <CaseSection title="Writing samples – three voices">
        <Tabs defaultValue="playful" className="writing-tabs">
          <TabsList className="writing-tab-list" aria-label="Writing sample voices">
            {isfmWritingSamples.map((sample) => (
              <TabsTrigger className="writing-tab-trigger" value={sample.id} key={sample.id}>
                {sample.label}
              </TabsTrigger>
            ))}
          </TabsList>
          {isfmWritingSamples.map((sample) => (
            <TabsContent value={sample.id} key={sample.id} className="writing-tab-content">
              <figure className="writing-sample-image">
                <ImageSlot image={sample.image} />
                {sample.metric && (
                  <figcaption className="mt-3 text-xs text-muted-foreground">
                    {sample.metric}
                  </figcaption>
                )}
              </figure>
              <div>
                <div className="writing-sample-copy" lang="vi">
                  {sample.text}
                </div>
                {sample.id === "event-recap" && (
                  <Note>The supplied brief ends here; the remaining text can be added next.</Note>
                )}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </CaseSection>
    </CaseStudyLayout>
  );
}
