import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Enquiry Received: Aegean Villas Collection",
  description: "Your enquiry has been received. We reply within 24 hours.",
  robots: { index: false },
};

export default function ThankYouPage() {
  return (
    <>
      <main className="flex min-h-dvh flex-col">
        <header className="flex items-center justify-between px-6 py-8 sm:px-10">
          <Link
            href="/"
            className="font-display text-lg font-semibold tracking-[0.06em] text-foreground sm:text-xl"
          >
            Aegean Villas Collection
          </Link>
        </header>
        <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-start justify-center px-6 pb-24 sm:px-10">
          <p className="mb-6 text-xs font-medium uppercase tracking-[0.2em] text-accent-text">
            Enquiry Received
          </p>
          <h1 className="font-display text-4xl font-semibold leading-snug text-foreground sm:text-5xl">
            Thank you. We&apos;re on it.
          </h1>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">
            Your enquiry has reached us and we&apos;ll check availability directly
            with the owner before writing back, usually within 24 hours.
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            If your plans change in the meantime, or you&apos;d rather talk it
            through, call us on{" "}
            <a
              href="tel:+35799555222"
              className="text-foreground hover:text-accent-text"
            >
              +357 99 555222
            </a>
            .
          </p>
          <Link
            href="/"
            className="mt-10 inline-flex h-12 items-center border border-foreground/30 px-8 text-sm uppercase tracking-[0.15em] text-foreground transition-colors hover:border-accent hover:text-accent-text"
          >
            Return to Aegean Villas Collection
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
