import { describe, expect, it } from "vitest";
import { homeStats, selectedWork } from "@/lib/home-content";

describe("Owner-provided portfolio results", () => {
  it("attributes 121K followers to the Fanviet page", () => {
    expect(homeStats.find((stat) => stat.label.includes("Fanviet"))?.number).toBe("121K");
  });
  it("keeps the top TikTok result at 107.9K views", () => {
    expect(homeStats.find((stat) => stat.label.includes("TikTok"))?.number).toBe("107.9K");
    expect(selectedWork.find((work) => work.path === "/work/fanviet")?.metric).toBe("107.9K views");
  });
  it("keeps the beauty video result at 35K views", () => {
    expect(homeStats.find((stat) => stat.label.includes("beauty"))?.number).toBe("35K");
    expect(selectedWork.find((work) => work.path === "/work/dinh-huong")?.metric).toBe("35K views");
  });
  it("keeps the co-founded ISFM page at 9.8K followers", () => {
    expect(homeStats.find((stat) => stat.label.includes("ISFM"))?.number).toBe("9.8K");
    expect(selectedWork.find((work) => work.path === "/work/isfm")?.metric).toBe("9.8K followers");
  });
  it("keeps workshop satisfaction at 9.6 out of 10", () => {
    expect(selectedWork.find((work) => work.path === "/work/uncover-your-glow")?.metric).toBe(
      "9.6/10 satisfaction",
    );
  });
  it("keeps Duee’s pilot student count approximate", () => {
    expect(selectedWork.find((work) => work.path === "/builder")?.metric).toBe(
      "~10 pilot students",
    );
  });
});
