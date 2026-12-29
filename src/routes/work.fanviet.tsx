import { createFileRoute } from "@tanstack/react-router";
import { CaseStudyLayout } from "@/components/portfolio/page-layouts";
import {
  BulletList,
  CaseSection,
  ImageSlot,
  Observation,
  ProofCard,
} from "@/components/portfolio/proof-components";
import { caseImage, fanvietFacebook, fanvietTikTok } from "@/lib/case-studies";
import { portfolioHead } from "@/lib/portfolio";

export const Route = createFileRoute("/work/fanviet")({
  head: () =>
    portfolioHead(
      "FansViet – Content for an event staffing brand",
      "Short videos and posts for a 121K-follower event staffing page, made on the ground at concerts and shows.",
    ),
  component: Page,
});

function Page() {
  return (
    <CaseStudyLayout
      title="FansViet – Content for an event staffing brand"
      subtitle="Short videos and posts for a 121K-follower page, made on the ground at concerts and shows."
      meta={{
        Role: "Content & Operations Collaborator (part-time)",
        Period: "08/2025 – Present",
        Platforms: "Facebook (121K followers), TikTok (25K followers, 301.5K likes)",
        Tools: "ChatGPT, Gemini, CapCut",
      }}
    >
      <div className="screenshot-pair">
        <div>
          <ImageSlot
            image={caseImage(
              "fanviet-fb-page-121k.jpg",
              "FansViet Facebook page with 121K followers",
            )}
          />
        </div>
        <div>
          <ImageSlot
            image={caseImage(
              "fanviet-tiktok-channel-25k.jpg",
              "FansViet TikTok channel with 25K followers and 301.5K likes",
            )}
          />
        </div>
      </div>
      <CaseSection title="Context">
        <p className="max-w-[760px] leading-relaxed">
          FansViet supplies event staff, security and equipment for concerts and shows across Vietnam
          – from Anh Trai Say Hi to HIEUTHUHAI’s ‘Mat Nham Mat Mo’ and My Tam’s ‘See The Light’. I
          joined as a per-show collaborator and grew into content and staff coordination.
        </p>
      </CaseSection>
      <CaseSection title="What I did">
        <BulletList
          items={[
            "Wrote posts and made short videos across 20–30 events.",
            "Filmed on site and edited in CapCut; every clip is published on both Facebook and TikTok.",
            "Coordinated 20–50 event staff per show: positions, briefings, on-site issues.",
          ]}
        />
      </CaseSection>
      <CaseSection title="How I used AI">
        <BulletList
          items={[
            "Spotting trends and formats that are heating up, then picking the angle for our page.",
            "Planning shot by shot: which frames to film on site so the edit tells a story.",
            "Drafting and tightening post copy before I finalise it myself.",
          ]}
        />
      </CaseSection>
      <CaseSection title="Results">
        <h3>TikTok</h3>
        <div className="proof-grid mt-5">
          {fanvietTikTok.map((item) => (
            <ProofCard
              key={item.title}
              image={item.image}
              caption={item.title}
              metric={item.metric}
              originalUrl={item.url}
            />
          ))}
        </div>
        <h3 className="mt-12">Facebook</h3>
        <div className="proof-grid mt-5">
          {fanvietFacebook.map((item) => (
            <ProofCard
              key={item.title}
              image={item.image}
              caption={item.title}
              metric={item.metric}
              originalUrl={item.url}
            />
          ))}
        </div>
        <Observation>
          Same clip, different platform: ‘Truyền thống FansViet vươn tầm thế giới’ reached 121K
          views on Facebook but about 6.5K on TikTok – so I track each platform separately.
        </Observation>
      </CaseSection>
      <CaseSection title="Writing sample">
        <details className="observation mt-0" lang="vi">
          <summary className="cursor-pointer font-medium" lang="en">
            Sample post – brand explainer
          </summary>
          <div className="mt-4 space-y-3 whitespace-pre-line">
            {`🌟 ĐẰNG SAU MỘT SỰ KIỆN CHỈN CHU, EKIP FANSVIET CẦN CHUẨN BỊ NHỮNG GÌ?
🤔 Khi nhắc đến thiết bị sự kiện, mọi người thường nghĩ ngay đến bộ đàm, loa cầm tay hay intercom phục vụ công tác điều phối. Nhưng để ekip có thể bắt đầu công việc một cách thuận lợi, FansViet còn chuẩn bị nhiều thiết bị và vật dụng cần thiết khác trước khi bắt đầu công việc.
👕 Đầu tiên là trang phục, áo dạ quang, dây đeo thẻ và nón…`}
          </div>
        </details>
      </CaseSection>
    </CaseStudyLayout>
  );
}
