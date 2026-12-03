import { describe, expect, it } from "vitest";
import { glowResults, isfmWritingSamples, uploadedImages } from "@/lib/case-studies";

describe("Case study results", () => {
  it("keeps the Glow satisfaction result at 9.6 out of 10", () => {
    expect(glowResults.find((result) => result.label === "participant satisfaction")?.number).toBe(
      "9.6/10",
    );
  });

  it("keeps all three ISFM writing samples on uploaded screenshots", () => {
    expect(isfmWritingSamples).toHaveLength(3);
    for (const sample of isfmWritingSamples) {
      const file = sample.image.src.split("/").pop();
      expect(file && uploadedImages.has(file)).toBe(true);
    }
  });
});
