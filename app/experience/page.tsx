import type { Metadata } from "next";
import PageShell from "@/components/layout/PageShell";
import ExperienceSection from "@/components/experience/ExperienceSection";

export const metadata: Metadata = {
  title: "Experience | Srushti Dedaniya",
  description:
    "The professional experience of Srushti Dedaniya, including her Software Developer Intern role at HackKro Private Limited — building live frontend, backend, and APIs.",
};

export default function ExperiencePage() {
  return (
    <PageShell>
      <ExperienceSection />
    </PageShell>
  );
}
