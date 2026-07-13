import type { MetadataRoute } from "next";
import { DEMOS } from "@/content/demos";

export const dynamic = "force-static";

const BASE = "https://alchivon.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/game"].map((p) => ({
    url: `${BASE}${p}`,
    lastModified: new Date(),
  }));
  const demos = DEMOS.map((d) => ({
    url: `${BASE}/work/${d.slug}`,
    lastModified: new Date(),
  }));
  return [...routes, ...demos];
}
