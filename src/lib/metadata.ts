import type { Metadata } from "next";
import { BRAND_TITLE } from "@/src/lib/brand";

type PageMetadata = {
  title: string;
  description: string;
  path: string;
};

const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

export const siteOrigin = configuredSiteUrl
  ? new URL(configuredSiteUrl).origin
  : undefined;

export function createPageMetadata({
  title,
  description,
  path,
}: PageMetadata): Metadata {
  const pageUrl = siteOrigin ? new URL(path, siteOrigin) : undefined;

  return {
    title,
    description,
    ...(siteOrigin ? { alternates: { canonical: pageUrl } } : {}),
    openGraph: {
      title,
      description,
      type: "website",
      locale: "en_IN",
      siteName: BRAND_TITLE,
      ...(pageUrl ? { url: pageUrl } : {}),
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
  };
}
