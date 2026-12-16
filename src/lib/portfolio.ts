export const projects = [
  { title: "Fanviet", path: "/work/fanviet", number: "01" },
  { title: "Dinh Huong Make Up", path: "/work/dinh-huong", number: "02" },
  { title: "ISFM – UFM", path: "/work/isfm", number: "03" },
  { title: "Uncover Your Glow", path: "/work/uncover-your-glow", number: "04" },
] as const;

export function portfolioHead(title: string, description: string, origin?: string) {
  const fullTitle = `${title} | Mai Hoang Linh`;
  const shareImage = origin ? `${origin}/images/about-profile-share.jpg` : undefined;
  return {
    meta: [
      { title: fullTitle },
      { name: "description", content: description },
      { property: "og:title", content: fullTitle },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(shareImage
        ? [
            { property: "og:image", content: shareImage },
            { property: "og:image:width", content: "1200" },
            { property: "og:image:height", content: "630" },
            { property: "og:image:alt", content: "Portrait of Mai Hoang Linh" },
            { name: "twitter:image", content: shareImage },
          ]
        : []),
    ],
  };
}
