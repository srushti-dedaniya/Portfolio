import type { Metadata } from "next";
import PageShell from "@/components/layout/PageShell";
import ProjectsSection from "@/components/home/ProjectsSection";

export const metadata: Metadata = {
  title: "Projects | Srushti Dedaniya",
  description:
    "Selected work from Srushti Dedaniya — full-stack platforms, Android apps, and AI tools built to solve real problems, including Civic-Eye, JeevanDoot, TaskNest, Heat Mitigation, and BagFix Pro.",
};

export default function ProjectsPage() {
  return (
    <PageShell>
      <ProjectsSection showFilters />
    </PageShell>
  );
}
