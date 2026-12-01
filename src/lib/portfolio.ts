export const projects = [
  { title: "Fanviet", path: "/work/fanviet", number: "01" },
  { title: "Dinh Huong Make Up", path: "/work/dinh-huong", number: "02" },
  { title: "ISFM – UFM", path: "/work/isfm", number: "03" },
  { title: "Uncover Your Glow", path: "/work/uncover-your-glow", number: "04" },
] as const;

export function portfolioHead(title: string, description: string) {
  const fullTitle = `${title} | Mai Hoang Linh`;
  return {
    meta: [
      { title: fullTitle },
      { name: "description", content: description },
      { property: "og:title", content: fullTitle },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
