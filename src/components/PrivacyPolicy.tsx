import Link from "next/link";

const sections = [
  {
    heading: "1. Who we are",
    body: [
      "Aegean Villas Collection is a villa rental agency based in Limassol, Cyprus. For the purposes of the EU General Data Protection Regulation (GDPR, Regulation (EU) 2016/679), Aegean Villas Collection is the data controller for personal data collected through this website.",
      "For any question or request concerning your personal data, contact us at hello@aegeanvillas.com.",
    ],
  },
  {
    heading: "2. What we collect",
    body: [
      "The only personal data this website collects is what you choose to submit through the enquiry form: your full name, email address, phone number, villa of interest, preferred dates, number of guests, and your message to us.",
      "This website does not use analytics, advertising trackers, or marketing cookies. No data is collected passively beyond the standard technical logs kept by our hosting provider (Netlify) to operate the service.",
    ],
  },
  {
    heading: "3. Why we collect it",
    body: [
      "Enquiry data is used for one purpose: responding to your enquiry and, if you go ahead, arranging your stay with the villa owner. We do not use it for marketing, we do not sell it, and we do not share it with third parties except the form-processing service of our hosting provider, which stores submissions so we can read them.",
    ],
  },
  {
    heading: "4. How long we keep it",
    body: [
      "Enquiry submissions are retained for 12 months from the date of submission, after which they are deleted. This lets us reference your preferences if you get in touch again within the year.",
    ],
  },
  {
    heading: "5. Your rights",
    body: [
      "Under the GDPR you have the right to access, correct, or delete the personal data we hold about you, to restrict or object to its processing, and to receive it in a portable format. To exercise any of these rights, including requesting deletion before the 12-month retention period ends, email hello@aegeanvillas.com. We respond within 30 days.",
      "You also have the right to lodge a complaint with the Office of the Commissioner for Personal Data Protection of the Republic of Cyprus.",
    ],
  },
  {
    heading: "6. Cookies and analytics",
    body: [
      "This website currently sets no marketing or analytics cookies. If analytics or any other tracking technology is added in the future, a cookie consent banner will be introduced and no such script will load before you have given consent.",
    ],
  },
  {
    heading: "7. Governing law",
    body: [
      "This policy is governed by the laws of the Republic of Cyprus and the EU General Data Protection Regulation (Regulation (EU) 2016/679).",
    ],
  },
];

export default function PrivacyPolicy() {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-20 sm:px-10">
      <p className="mb-6 text-xs font-medium uppercase tracking-[0.2em] text-accent-text">
        Aegean Villas Collection, Limassol, Cyprus
      </p>
      <h1 className="font-display text-4xl font-semibold text-foreground sm:text-5xl">
        Privacy Policy
      </h1>
      <p className="mt-4 text-sm text-muted-foreground">
        Last updated: 9 August 2026
      </p>
      <div className="mt-12 space-y-10">
        {sections.map((section) => (
          <section key={section.heading}>
            <h2 className="font-display text-2xl font-semibold text-foreground">
              {section.heading}
            </h2>
            {section.body.map((paragraph) => (
              <p
                key={paragraph.slice(0, 40)}
                className="mt-4 text-base leading-relaxed text-muted-foreground"
              >
                {paragraph}
              </p>
            ))}
          </section>
        ))}
      </div>
      <Link
        href="/"
        className="mt-16 inline-flex h-12 items-center border border-foreground/30 px-8 text-sm uppercase tracking-[0.15em] text-foreground transition-colors hover:border-accent hover:text-accent-text"
      >
        Return to Aegean Villas Collection
      </Link>
    </main>
  );
}
