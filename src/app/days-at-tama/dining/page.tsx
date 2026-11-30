import type { Metadata } from "next";
import { DayPageView } from "@/components/sections/DayPageView";
import { getDiningPage, getSiteSettings } from "@/lib/content";

export const metadata: Metadata = { title: "Dining" };

export default async function DiningPage() {
  const [page, site] = await Promise.all([getDiningPage(), getSiteSettings()]);
  return <DayPageView page={page} back={site.backCta} />;
}
