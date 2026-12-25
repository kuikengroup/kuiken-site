import { contactEmail } from "./contact/address";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import "./globals.css";
import Navigation from "./components/Navigation";

export const metadata: Metadata = {
  metadataBase: new URL("https://kuikengroup.com"),
  title: {
    default: "Kuiken Group | Premium Marketing & Web Design",
    template: "%s | Kuiken Group",
  },
  description:
    "Kuiken Group helps growing businesses sharpen their brand, strengthen their digital presence, and turn attention into measurable growth.",
  alternates: { canonical: "/" },
  keywords: ["brand strategy", "website design", "digital marketing", "lead generation", "creative agency"],
  openGraph: {
    title: "Kuiken Group | Premium Marketing & Web Design",
    description: "Strategy, identity, and digital experiences for ambitious businesses ready to grow.",
    url: "/",
    siteName: "Kuiken Group",
    type: "website",
    images: [{ url: "/work/kuiken-identity-logo-v3.jpg", width: 1448, height: 1086, alt: "Kuiken Group identity system" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kuiken Group | Premium Marketing & Web Design",
    description: "Strategy, identity, and digital experiences for ambitious businesses ready to grow.",
    images: ["/work/kuiken-identity-logo-v3.jpg"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="bg-canvas text-ink antialiased">
        <a
          href="#main-content"
          className="motion-ui fixed left-4 top-4 z-[100] -translate-y-24 rounded-full bg-gold px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-ink focus:translate-y-0"
        >
          Skip to content
        </a>
        <Navigation />
        <main id="main-content" tabIndex={-1}>{children}</main>
        <footer className="site-footer border-t border-ink/10 bg-surface">
          <div className="mx-auto max-w-[90rem] px-6 py-14 sm:px-8 lg:px-12 lg:py-18">
            <div className="grid gap-12 lg:grid-cols-[1.25fr_0.75fr_0.75fr]">
              <div>
                <Link href="/" className="inline-flex items-center gap-3">
                  <Image src="/kuiken-logo.png" alt="" width={75} height={63} className="h-10 w-auto" />
                  <div>
                    <div className="text-[9px] uppercase tracking-[0.32em] text-bronze">Marketing Firm</div>
                    <div className="mt-1 text-xs font-semibold tracking-[0.22em]">KUIKEN GROUP</div>
                  </div>
                </Link>
                <p className="mt-6 max-w-md text-sm leading-7 text-ink/72">
                  Strategy, design, and digital execution for businesses ready to look sharper and grow with confidence.
                </p>
              </div>

              <div>
                <div className="section-label">Navigate</div>
                <div className="mt-5 grid gap-3 text-sm text-ink/72">
                  <Link href="/about" className="hover:text-bronze">About</Link>
                  <Link href="/work" className="hover:text-bronze">Work</Link>
                  <Link href="/services" className="hover:text-bronze">Services</Link>
                  <Link href="/#approach" className="hover:text-bronze">Process</Link>
                  <Link href="/contact" className="hover:text-bronze">Contact</Link>
                  <Link href="/login" className="hover:text-bronze">Portal</Link>
                </div>
              </div>

              <div>
                <div className="section-label">Contact</div>
                <div className="mt-5 grid gap-3 text-sm text-ink/72">
                  <a href={`mailto:${contactEmail}`} className="hover:text-bronze">{contactEmail}</a>
                  <a href="tel:+17125412550" className="hover:text-bronze">712.541.2550</a>
                  <span>Brady Kuiken · Founder &amp; Principal</span>
                </div>
              </div>
            </div>

            <div className="mt-12 flex flex-col gap-3 border-t border-ink/10 pt-6 text-[10px] uppercase tracking-[0.18em] text-ink/72 sm:flex-row sm:items-center sm:justify-between">
              <span>© {new Date().getFullYear()} Kuiken Group. All rights reserved.</span>
              <span>Brand Strategy · Digital Marketing · Web Design</span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
