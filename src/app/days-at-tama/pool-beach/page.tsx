import type { Metadata } from "next";
import { DayPageView } from "@/components/sections/DayPageView";
import { getPoolBeachPage, getSiteSettings } from "@/lib/content";

export const metadata: Metadata = { title: "Pool & Beach" };

export default async function PoolBeachPage() {
  const [page, site] = await Promise.all([getPoolBeachPage(), getSiteSettings()]);
  return <DayPageView page={page} back={site.backCta} />;
}
