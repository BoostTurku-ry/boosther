import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: "https://boosther.boostturku.com", changeFrequency: "weekly", priority: 1 }];
}
