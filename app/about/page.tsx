import type { Metadata } from "next";
import Image from "next/image";
import AnimatedButton from "../components/AnimatedButton";
import CTA from "../components/sections/CTA";
import Container from "../components/layout/Container";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/ui/SectionHeading";
import { createMetadata } from "../lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "About",
  description:
    "Meet Kuiken Group, a principal-led marketing firm helping ambitious businesses build sharper brands, websites, and growth systems.",
  path: "/about",
});

const capabilities = [
  ["01", "Position", "Brand strategy and messaging that clarify what makes the business valuable and why the right audience should care."],
  ["02", "Express", "Identity and creative direction that turn the strategy into a recognizable, credible visual system."],
  ["03", "Build", "Websites and digital experiences designed to make the offer clear, the business trustworthy, and action easy."],
  ["04", "Grow", "Digital marketing and lead-generation systems that create consistent, measurable momentum."],
];

const principles = [
  ["Design through reduction", "The visual system should remove doubt, strengthen hierarchy, and make the central idea easier to recognize—not decorate around it."],
  ["Marketing that earns attention", "The strongest marketing connects a useful message, a credible experience, and a clear next step instead of relying on more noise."],
  ["Direct collaboration", "Brady stays close to the work throughout the engagement, from the first strategic question to the final review."],
  ["Built beyond launch", "A finished system should remain useful as the business, audience, channels, and opportunities continue to evolve."],
];

export default function AboutPage() {
  return (
    <div className="min-h-screen overflow-clip bg-canvas text-ink">
      <section className="relative isolate overflow-hidden border-b border-ink/10 pt-32 lg:pt-36">
        <div className="absolute -right-48 top-20 h-[34rem] w-[34rem] rounded-full bg-gold/8 blur-[120px]" />
        <Container className="relative pb-10 lg:pb-14">
          <Reveal>
            <div className="section-label">About Kuiken Group</div>
          </Reveal>
          <Reveal stagger={1}>
            <h1 className="mt-5 max-w-5xl text-balance text-[clamp(2.5rem,5.8vw,5.25rem)] font-semibold leading-[0.98] tracking-[-0.055em]">
              A sharper point of view for brands ready to grow.
            </h1>
          </Reveal>
          <div className="mt-7 grid gap-4 border-t border-ink/10 pt-5 lg:grid-cols-[0.7fr_1.3fr] lg:items-start">
            <Reveal stagger={2}>
              <p className="text-[10px] uppercase tracking-[0.24em] text-ink/72">
                Independent · Principal-led · Midwest based
              </p>
            </Reveal>
            <Reveal stagger={3}>
              <p className="max-w-3xl text-balance text-base leading-relaxed text-ink/75 lg:text-lg">
                Kuiken Group brings strategy, identity, web, and marketing into one focused partnership—helping ambitious businesses communicate their value with more confidence.
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="border-b border-ink/10 bg-surface py-12 lg:py-16">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="What we do"
              title="From business ambition to a brand people understand."
              copy="The work connects strategic thinking with polished execution, so every touchpoint reinforces the same position."
              align="split"
            />
          </Reveal>
          <div className="mt-8 border-t border-ink/10">
            {capabilities.map(([number, title, copy], index) => (
              <Reveal key={title} stagger={index}>
                <article className="grid gap-6 border-b border-ink/10 py-5 sm:py-6 lg:grid-cols-[0.22fr_0.58fr_1.2fr] lg:items-center">
                  <span className="text-[10px] tracking-[0.25em] text-bronze">{number}</span>
                  <h2 className="text-xl font-semibold tracking-[-0.035em] sm:text-2xl">{title}</h2>
                  <p className="max-w-xl text-sm leading-7 text-ink/72 lg:justify-self-end">{copy}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-12 lg:py-16">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[0.76fr_1.24fr] lg:items-center">
            <Reveal>
              <div className="image-reveal relative aspect-[3/2] lg:aspect-square overflow-hidden rounded-[2rem] border border-ink/10 bg-surface">
                <Image
                  src="/work/kuiken-identity-logo-v3.jpg"
                  alt="Kuiken Group identity materials with the KG logo"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-7 left-7 text-[9px] uppercase tracking-[0.24em] text-white">
                  Strategy made visible
                </div>
              </div>
            </Reveal>
            <Reveal stagger={1}>
              <div>
                <div className="section-label">Why the firm exists</div>
                <h2 className="mt-4 max-w-4xl section-title">
                  Good businesses are often better than their brands make them appear.
                </h2>
                <div className="mt-5 grid gap-8 border-t border-ink/10 pt-5 sm:grid-cols-2">
                  <p className="text-sm leading-7 text-ink/72">
                    Kuiken Group exists to close that gap. Clearer positioning and considered design help the right people recognize a business&apos;s value before the first conversation.
                  </p>
                  <p className="text-sm leading-7 text-ink/72">
                    The goal is not to make a business look fashionable. It is to build a credible, useful system that supports where the business is going next.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="border-y border-ink/10 bg-surface py-12 lg:py-16">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr]">
            <Reveal>
              <div>
                <div className="section-label">Principal-led</div>
                <p className="mt-4 max-w-sm text-sm leading-7 text-ink/72">
                  One point of contact, direct accountability, and senior attention throughout the work.
                </p>
              </div>
            </Reveal>
            <Reveal stagger={1}>
              <div>
                <h2 className="section-title">
                  Clients work directly with Brady Kuiken.
                </h2>
                <p className="mt-5 max-w-2xl text-base leading-7 text-ink/72">
                  Kuiken Group is intentionally structured around direct collaboration. Brady leads the strategy, creative direction, and client relationship, bringing in specialized support only when the work requires it. That keeps communication clear and the original thinking intact from brief to launch.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-5">
                  <div>
                    <div className="text-lg font-semibold">Brady Kuiken</div>
                    <div className="mt-1 text-[9px] uppercase tracking-[0.22em] text-bronze">Founder &amp; Principal</div>
                  </div>
                  <AnimatedButton href="/contact" variant="secondary">
                    Start a Conversation
                  </AnimatedButton>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="py-12 lg:py-16">
        <Container>
          <Reveal>
            <SectionHeading eyebrow="Core principles" title="The standard behind the work." />
          </Reveal>
          <div className="mt-8 grid gap-px overflow-hidden rounded-[2rem] border border-ink/10 bg-ink/10 md:grid-cols-2">
            {principles.map(([title, copy], index) => (
              <Reveal key={title} stagger={index} className="h-full">
                <article className="h-full bg-surface p-6 sm:p-7">
                  <span className="text-[10px] tracking-[0.25em] text-bronze">0{index + 1}</span>
                  <h3 className="mt-4 text-xl font-semibold tracking-[-0.04em] sm:text-2xl">{title}</h3>
                  <p className="mt-4 max-w-md text-sm leading-7 text-ink/72">{copy}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-y border-ink/10 bg-surface py-12 lg:py-16">
        <Container className="grid gap-8 lg:grid-cols-[0.78fr_1.22fr]">
          <Reveal>
            <SectionHeading eyebrow="Who we work with" title="Ambitious businesses at a point of change." />
          </Reveal>
          <Reveal stagger={1}>
            <div className="grid gap-4">
              {[
                ["Growing service businesses", "Ready to move beyond an improvised identity and compete with more established brands."],
                ["Founder-led companies", "Looking for a direct creative partner who understands both the business and the brand."],
                ["Established organizations", "Launching something new, repositioning an offer, or modernizing an outdated digital presence."],
              ].map(([title, copy]) => (
                <article key={title} className="rounded-[1.5rem] border border-ink/10 bg-surface p-5 sm:p-6">
                  <h3 className="text-xl font-semibold tracking-[-0.03em]">{title}</h3>
                  <p className="mt-3 text-sm leading-7 text-ink/72">{copy}</p>
                </article>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      <CTA />
    </div>
  );
}
