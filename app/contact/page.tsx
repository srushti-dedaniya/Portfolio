import type { Metadata } from "next";
import PageShell from "@/components/layout/PageShell";
import ContactSection from "@/components/home/ContactSection";

export const metadata: Metadata = {
  title: "Contact | Srushti Dedaniya",
  description:
    "Have something worth building? Contact Srushti Dedaniya about internships, collaborations, and full-stack product work.",
};

export default function ContactPage() {
  return (
    <PageShell>
      <ContactSection />
    </PageShell>
  );
}
