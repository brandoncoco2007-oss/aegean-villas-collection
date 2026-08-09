/*
  ROLLBACK STRATEGY
  -----------------
  This site deploys as a static export to Netlify. Every deploy is kept
  as an immutable snapshot. To roll back: Netlify dashboard → Deploys →
  select a previous deploy → "Publish deploy". Takes under 60 seconds.
  No database, no migrations, no server state — rollback is total.
*/
import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aegean Villas Collection: Private Villas in Cyprus",
  description:
    "Eleven private villas across the Limassol coast, the Paphos peninsula, and the Troodos foothills, each visited and inspected personally before it joins the collection.",
  openGraph: {
    title: "Aegean Villas Collection: Private Villas in Cyprus",
    description:
      "A small portfolio of private Cyprus villas, personally inspected, direct from the owners.",
    type: "website",
    locale: "en_GB",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
