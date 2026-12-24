import { describe, expect, it } from "vitest";
import {
  dueeFeatures,
  dueeHowItWorks,
  dueeLogo,
  phamKhangPages,
  portraitImages,
  productConcepts,
  topikScreenshots,
} from "@/lib/ai-builder-content";
import { uploadedImages } from "@/lib/case-studies";

function fileName(src: string) {
  return src.split("/").pop() ?? "";
}

describe("AI Lab and Builder assets", () => {
  it("keeps the five course-book pages in the requested order", () => {
    expect(phamKhangPages.map((image) => fileName(image.src))).toEqual([
      "ailab-phamkhang-cover.jpg",
      "ailab-phamkhang-chapter1.jpg",
      "ailab-phamkhang-angles.jpg",
      "ailab-phamkhang-skin.jpg",
      "ailab-phamkhang-foundation-errors.jpg",
    ]);
  });

  it("registers every supplied image as uploaded", () => {
    for (const image of phamKhangPages) {
      expect(uploadedImages.has(fileName(image.src))).toBe(true);
    }
    for (const image of productConcepts
      .slice(0, 2)
      .flatMap((concept) => concept.images)
      .slice(0, 4)) {
      expect(uploadedImages.has(fileName(image.src))).toBe(true);
    }
    expect(uploadedImages.has(fileName(dueeFeatures[0]?.image.src ?? ""))).toBe(true);
  });

  it("keeps the four TOPIK II screens in learning-flow order", () => {
    expect(topikScreenshots.map((image) => fileName(image.src))).toEqual([
      "topik-daily-dashboard.png",
      "topik-vocabulary-practice.png",
      "topik-reading-practice.png",
      "topik-writing-practice.png",
    ]);
  });

  it("has no remaining AI Lab or Builder placeholders", () => {
    const allImages = [
      ...phamKhangPages,
      ...productConcepts.flatMap((concept) => concept.images),
      ...portraitImages,
      ...topikScreenshots,
      dueeLogo,
      ...dueeFeatures.map((feature) => feature.image),
      dueeHowItWorks,
    ];
    const missing = allImages.filter((image) => image.pending);

    expect(missing.map((image) => fileName(image.src))).toEqual([]);
  });
});
