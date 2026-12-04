import type { Metadata } from "next";
import PageShell from "@/components/layout/PageShell";
import AboutSection from "@/components/home/AboutSection";

export const metadata: Metadata = {
  title: "About | Srushti Dedaniya",
  description:
    "The story behind Srushti Dedaniya — a Computer Engineering student and full-stack developer who learns by building real products, not just demos.",
};

export default function AboutPage() {
  return (
    <PageShell>
      <AboutSection />
    </PageShell>
  );
}
