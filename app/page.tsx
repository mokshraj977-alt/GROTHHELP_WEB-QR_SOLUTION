import type { Metadata } from "next";
import { ContactCta } from "@/components/home/contact-cta";
import { Faq } from "@/components/home/faq";
import { FeaturedProject } from "@/components/home/featured-project";
import { Hero } from "@/components/home/hero";
import { Process } from "@/components/home/process";
import { ServicesOverview } from "@/components/home/services-overview";
import { WhyGrowthHelp } from "@/components/home/why-growth-help";
import { BRAND_TITLE } from "@/src/lib/brand";
import { createPageMetadata } from "@/src/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: BRAND_TITLE,
  description:
    "GrowthHelp creates business websites, restaurant QR menus, and practical local discovery tools for small businesses in Bilaspur, Chhattisgarh.",
  path: "/",
});

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesOverview />
      <FeaturedProject />
      <Process />
      <WhyGrowthHelp />
      <Faq />
      <ContactCta />
    </>
  );
}
