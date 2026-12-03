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

  it("keeps every Uncover Your Glow image on an uploaded file", () => {
    for (const file of [
      "glow-poster-main.jpg",
      "glow-team-roles.jpg",
      "glow-timeline.jpg",
      "glow-run-of-show.jpg",
      "glow-kpi-chart.jpg",
      "glow-logo.jpg",
      "glow-fanpage.jpg",
      "glow-teaser-post.jpg",
      "glow-speaker-demo.jpg",
      "glow-participants.jpg",
      "glow-team-photo.jpg",
      "glow-recap-post.jpg",
    ]) {
      expect(uploadedImages.has(file)).toBe(true);
    }
  });
});
