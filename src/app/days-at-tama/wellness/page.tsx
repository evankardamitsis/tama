import type { Metadata } from "next";
import { DayPageView } from "@/components/sections/DayPageView";
import { getWellnessPage, getSiteSettings } from "@/lib/content";

export const metadata: Metadata = { title: "Wellness & Fitness" };

export default async function WellnessPage() {
  const [page, site] = await Promise.all([getWellnessPage(), getSiteSettings()]);
  return <DayPageView page={page} back={site.backCta} />;
}
