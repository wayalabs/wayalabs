import { describe, expect, it } from "vitest";
import nextConfig from "../../../next.config";

describe("redirects", () => {
  it("keeps the English redirects and mirrors them for Spanish", async () => {
    const redirects = await nextConfig.redirects!();
    for (const rule of [
      { source: "/services", destination: "/offers" },
      { source: "/es/services", destination: "/es/offers" },
      {
        source: "/research/ai-policy-fragmented-world-nov-2026",
        destination: "/insights/ai-policy-fragmented-world-dec-2026",
      },
      {
        source: "/es/research/ai-policy-fragmented-world-nov-2026",
        destination: "/es/insights/ai-policy-fragmented-world-dec-2026",
      },
    ]) {
      expect(redirects).toContainEqual({ ...rule, permanent: true });
    }
  });
});
