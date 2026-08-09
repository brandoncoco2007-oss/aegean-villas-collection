import type { Metadata } from "next";
import PrivacyPolicy from "@/components/PrivacyPolicy";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy: Aegean Villas Collection",
  description:
    "How Aegean Villas Collection collects, uses, and protects the personal data submitted through our villa enquiry form.",
};

export default function PrivacyPage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <PrivacyPolicy />
      <Footer />
    </div>
  );
}
