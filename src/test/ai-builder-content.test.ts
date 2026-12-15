import { describe, expect, it } from "vitest";
import {
  dueeFeatures,
  dueeHowItWorks,
  dueeLogo,
  phamKhangPages,
  portraitImages,
  productConcepts,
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

  it("shows a named placeholder for each of the nine missing images", () => {
    const expectedMissing = new Set([
      "ailab-minhlong-app.jpg",
      "ailab-crystaljade-blueprint.jpg",
      "ailab-portrait-before-blurred.jpg",
      "ailab-portrait-after-blurred.jpg",
      "duee-logo.jpg",
      "duee-exam-screen.jpg",
      "duee-my-mistakes.jpg",
      "duee-flashcard.jpg",
      "duee-how-it-works.jpg",
    ]);
    const allImages = [
      ...phamKhangPages,
      ...productConcepts.flatMap((concept) => concept.images),
      ...portraitImages,
      dueeLogo,
      ...dueeFeatures.map((feature) => feature.image),
      dueeHowItWorks,
    ];
    const missing = allImages.filter((image) => expectedMissing.has(fileName(image.src)));

    expect(missing).toHaveLength(expectedMissing.size);
    for (const image of missing) {
      expect(image.pending).toBe(true);
      expect(fileName(image.src)).not.toBe("");
    }
  });
});
