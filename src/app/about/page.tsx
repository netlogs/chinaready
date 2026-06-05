import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL, APP_STORE_URL, GOOGLE_PLAY_URL } from "@/lib/constants";

const CONTACT_EMAIL = "ventong112358@gmail.com";

export const metadata: Metadata = {
  title: "About",
  description:
    "ChinaReady is a travel preparation app and guide for first-time visitors to China. Learn about our mission, who maintains it, and the official sources our checklists and guides are built from.",
  alternates: { canonical: `${SITE_URL}/about` },
  openGraph: {
    title: "About ChinaReady",
    description:
      "Who we are and how ChinaReady's China travel checklists and guides are researched and kept up to date.",
    url: `${SITE_URL}/about`,
    siteName: "ChinaReady",
    type: "website",
    images: [{ url: "/images/og-image.png", width: 1200, height: 630, alt: "ChinaReady" }],
  },
};

const aboutJsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": `${SITE_URL}/about#aboutpage`,
  url: `${SITE_URL}/about`,
  name: "About ChinaReady",
  isPartOf: { "@id": `${SITE_URL}/#website` },
  about: { "@id": `${SITE_URL}/#organization` },
  mainEntity: {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: "ChinaReady",
    url: SITE_URL,
    email: CONTACT_EMAIL,
    logo: { "@type": "ImageObject", url: `${SITE_URL}/icon.png` },
    sameAs: [APP_STORE_URL, GOOGLE_PLAY_URL],
  },
};

export default function AboutPage() {
  return (
    <main className="bg-white min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />

      <div className="border-b border-slate-100 bg-[linear-gradient(180deg,#f8fafc_0%,#ffffff_100%)] py-12 lg:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-600 mb-3">
            About
          </p>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            About ChinaReady
          </h1>
          <p className="mt-3 text-lg text-slate-500 leading-relaxed max-w-2xl">
            ChinaReady helps first-time travelers arrive in China fully prepared — with
            payments, internet, navigation, and the right documents sorted before they
            land.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 sm:px-6 py-12 lg:py-16">
        <div className="prose prose-slate max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4 prose-p:leading-relaxed prose-p:text-slate-600 prose-li:text-slate-600 prose-a:text-sky-700 prose-a:no-underline hover:prose-a:underline prose-strong:text-slate-900">
          <h2>Our mission</h2>
          <p>
            Traveling to China for the first time means dealing with things that work
            differently than almost anywhere else: mobile payments instead of cards, a
            different set of map and ride-hailing apps, and an internet where many of the
            tools you rely on every day are blocked. Most of this has to be set up{" "}
            <strong>before</strong> you arrive — some apps cannot even be downloaded once
            you are inside the country.
          </p>
          <p>
            ChinaReady exists to remove that uncertainty. We turn the scattered, often
            outdated advice spread across forums and blogs into a single, ordered checklist
            and a set of step-by-step guides, so you know exactly what to do and in what
            order before departure.
          </p>

          <h2>Who maintains ChinaReady</h2>
          <p>
            {/* TODO: replace "the ChinaReady team" with the real maintainer/founder
                name for a stronger E-E-A-T trust signal (the SEO audit recommends
                naming a responsible person on at least one page). */}
            ChinaReady is built and maintained by a small independent team, working with
            travelers who have recently spent time in China. We are not affiliated with any
            government agency, payment provider, or telecom operator — which means our
            guidance is based on what actually works on the ground, not on what any single
            company wants to promote.
          </p>

          <h2>How we research our guides</h2>
          <p>
            Travel rules for China change frequently, so every checklist item and guide is
            cross-checked against primary sources rather than copied from other sites. Our
            research draws on:
          </p>
          <ul>
            <li>
              <strong>Official government and immigration announcements</strong> for visa,
              visa-free transit, and entry policy.
            </li>
            <li>
              <strong>First-party app documentation</strong> from Alipay, WeChat Pay, and
              eSIM providers for payment and connectivity setup.
            </li>
            <li>
              <strong>Recent, first-hand traveler experience</strong> to confirm that
              steps still work in practice — not just in theory.
            </li>
          </ul>
          <p>
            When something changes or we find a step that no longer works, we update the
            relevant guide and note it. If you spot something out of date, please{" "}
            <Link href="/contact">tell us</Link> — corrections from readers are a big part
            of how we stay accurate.
          </p>
          <p className="text-sm text-slate-500">
            ChinaReady provides general informational content to help you prepare. It is
            not legal, immigration, or financial advice — always confirm current
            requirements with official sources before you travel. See our{" "}
            <Link href="/terms">Terms</Link> and{" "}
            <Link href="/policy">Privacy Policy</Link> for details.
          </p>

          <h2>Explore ChinaReady</h2>
          <p>
            Start with the <Link href="/guides">travel guides</Link>, try the interactive{" "}
            <Link href="/preview">readiness checklist</Link>, or get the app on{" "}
            <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer">
              the App Store
            </a>{" "}
            and{" "}
            <a href={GOOGLE_PLAY_URL} target="_blank" rel="noopener noreferrer">
              Google Play
            </a>
            . Questions? Reach us at{" "}
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
          </p>
        </div>
      </div>
    </main>
  );
}
