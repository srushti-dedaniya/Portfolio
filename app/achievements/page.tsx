import type { Metadata } from "next";
import PageShell from "@/components/layout/PageShell";
import CertificatesMarquee from "@/components/home/CertificatesMarquee";
import LeadershipSection from "@/components/achievements/LeadershipSection";

export const metadata: Metadata = {
  title: "Achievements | Srushti Dedaniya",
  description:
    "Hackathons, certifications, and leadership work from Srushti Dedaniya — proof of what happens when curiosity meets follow-through.",
};

export default function AchievementsPage() {
  return (
    <PageShell>
      <CertificatesMarquee />
      <LeadershipSection />
    </PageShell>
  );
}
