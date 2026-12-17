import type { MetadataRoute } from "next";
import { siteOrigin } from "@/src/lib/metadata";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = siteOrigin ?? "http://localhost:3000";

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: new URL("/sitemap.xml", baseUrl).toString(),
  };
}
