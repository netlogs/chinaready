import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL } from "@/lib/constants";

const CONTACT_EMAIL = "ventong112358@gmail.com";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with the ChinaReady team. Email us with questions, corrections, or feedback about preparing for travel to China — we reply within 48 hours.",
  alternates: { canonical: `${SITE_URL}/contact` },
  openGraph: {
    title: "Contact | ChinaReady",
    description:
      "Get in touch with the ChinaReady team. Questions, corrections, or feedback — we reply within 48 hours.",
    url: `${SITE_URL}/contact`,
    siteName: "ChinaReady",
    type: "website",
    images: [{ url: "/images/og-image.png", width: 1200, height: 630, alt: "ChinaReady" }],
  },
};

const contactJsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "@id": `${SITE_URL}/contact#contactpage`,
  url: `${SITE_URL}/contact`,
  name: "Contact ChinaReady",
  isPartOf: { "@id": `${SITE_URL}/#website` },
  about: { "@id": `${SITE_URL}/#organization` },
  mainEntity: {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: "ChinaReady",
    url: SITE_URL,
    email: CONTACT_EMAIL,
    contactPoint: {
      "@type": "ContactPoint",
      email: CONTACT_EMAIL,
      contactType: "customer support",
      availableLanguage: ["English"],
    },
  },
};

export default function ContactPage() {
  return (
    <main className="bg-white min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />

      <div className="border-b border-slate-100 bg-[linear-gradient(180deg,#f8fafc_0%,#ffffff_100%)] py-12 lg:py-16">
        <div className="mx-auto max-w-2xl px-4 sm:px-6">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-600 mb-3">
            Contact
          </p>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            Get in touch
          </h1>
          <p className="mt-3 text-slate-500 leading-relaxed max-w-xl">
            Questions about preparing for China, a correction to one of our guides, or
            feedback on the app? We read every message and aim to reply within 48 hours.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-2xl px-4 sm:px-6 py-12 lg:py-16">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_20px_60px_rgba(15,23,42,0.06)] sm:p-8">
          <h2 className="text-lg font-bold text-slate-900">Email us</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-500">
            The fastest way to reach the team is by email. Please include your travel
            dates and departure country if your question is trip-specific — it helps us
            give you a precise answer.
          </p>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="mt-5 inline-flex items-center rounded-full bg-slate-950 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-slate-800"
          >
            {CONTACT_EMAIL}
          </a>
          <p className="mt-4 text-xs text-slate-400">
            Typical response time: within 48 hours.
          </p>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-sm font-bold text-slate-900">Guides &amp; corrections</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-500">
              Spotted something out of date? Travel rules for China change often — tell us
              and we will verify against official sources and update the{" "}
              <Link href="/guides" className="text-sky-700 hover:underline">
                guides
              </Link>
              .
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-sm font-bold text-slate-900">App support</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-500">
              Using the iOS or Android app and need help? Email us with your device and a
              short description of the issue and we will follow up.
            </p>
          </div>
        </div>

        <p className="mt-8 text-sm text-slate-500">
          Want to know who is behind ChinaReady?{" "}
          <Link href="/about" className="text-sky-700 hover:underline">
            Read our About page →
          </Link>
        </p>
      </div>
    </main>
  );
}
