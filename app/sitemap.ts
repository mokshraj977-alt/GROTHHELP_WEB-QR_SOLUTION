import type { MetadataRoute } from "next";
import { siteOrigin } from "@/src/lib/metadata";

const paths = [
  "/",
  "/services",
  "/work",
  "/work/restaurant-qr-menu",
  "/about",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteOrigin ?? "http://localhost:3000";

  return paths.map((path) => ({
    url: new URL(path, baseUrl).toString(),
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : path === "/work/restaurant-qr-menu" ? 0.8 : 0.7,
  }));
}
