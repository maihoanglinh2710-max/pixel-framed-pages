import topikAsset from "@/assets/topik-daily-dashboard.png.asset.json";

const asset = topikAsset as unknown as { url?: string; src?: string } | string;
const topikImage =
  typeof asset === "string" ? asset : asset.url ?? asset.src ?? "";

export const homeStats = [
  { number: "121K", label: "followers on the FansViet page I create content for" },
  { number: "107.9K", label: "views on my top TikTok clip" },
  { number: "35K", label: "views on my top AI-scripted beauty video" },
  { number: "9.8K", label: "followers on the ISFM page I co-founded" },
] as const;

export const selectedWork = [
  {
    title: "Một ô mỗi ngày – TOPIK II Study App",
    description: "Korean study app built with Claude",
    metric: "Live · phone + laptop sync",
    image: topikImage,
    alt: "TOPIK II study app daily dashboard with flashcards and reading practice",
    path: "/work/mot-o-moi-ngay",
  },
  {
    title: "FansViet",
    description: "Content for an event staffing brand",
    metric: "107.9K views",
    image: "fanviet-tt-anh-trai-say-hi-107k.jpg",
    alt: "FansViet’s Anh Trai Say Hi TikTok clip showing the event crowd and 107.9K views",
    path: "/work/fanviet",
  },
  {
    title: "Dinh Huong Make Up",
    description: "AI-scripted beauty videos",
    metric: "35K views",
    image: "dinhhuong-sephora-35k.jpg",
    alt: "Dinh Huong’s Sephora sale beauty video with makeup products and 35K views",
    path: "/work/dinh-huong",
  },
  {
    title: "ISFM – UFM",
    description: "Co-founded the official page",
    metric: "9.8K followers",
    image: "isfm-post-look-like-duo.jpg",
    alt: "ISFM – UFM official Facebook page’s Look like Duo post featuring a classroom inside a folding phone",
    path: "/work/isfm",
  },
  {
    title: "Uncover Your Glow",
    description: "Makeup workshop, Event Leader",
    metric: "9.6/10 satisfaction",
    image: "glow-poster-main.jpg",
    alt: "Uncover Your Glow makeup workshop poster featuring makeup artist Pham Khang and model MH Linh",
    path: "/work/uncover-your-glow",
  },
  {
    title: "PhamKhang Makeup Class",
    description: "AI-made course book",
    metric: "Gemini · ChatGPT · Claude",
    image: "ailab-phamkhang-cover.jpg",
    alt: "PhamKhang Makeup Class advanced makeup education course book cover in Vietnamese and English",
    path: "/ai-lab",
  },
  {
    title: "Duee Academy",
    description: "English learning website built with AI",
    metric: "~10 pilot students",
    image: "duee-hero.jpg",
    alt: "Duee Academy English learning website showing its Vietnamese welcome page and learning dashboard",
    path: "/builder",
  },
];

export const toolkit = [
  "ChatGPT",
  "Gemini",
  "Claude",
  "NotebookLM",
  "Google AI Studio",
  "Google Flow",
  "CapCut AI",
  "Canva AI",
  "Canva Pro",
  "Photoshop",
] as const;
