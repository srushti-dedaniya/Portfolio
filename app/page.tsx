import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import HomeIntro from "@/components/home/HomeIntro";
import ProjectsSection from "@/components/home/ProjectsSection";
import AchievementsPreview from "@/components/home/AchievementsPreview";
import HomeCTA from "@/components/home/HomeCTA";

export const metadata: Metadata = {
  title: "Srushti Dedaniya | Full-Stack Developer",
  description:
    "Messy problems, clear systems, real products. Explore the work of Srushti Dedaniya — a Computer Engineering student building full-stack web, Android, and AI projects.",
};

export default function Home() {
  return (
    <>
      <Hero />
      <HomeIntro />
      <ProjectsSection limit={3} showViewAll />
      <AchievementsPreview />
      <HomeCTA />
    </>
  );
}
