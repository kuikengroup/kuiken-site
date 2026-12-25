import { contactEmail } from "./address";
import type { Metadata } from "next";
import AnimatedButton from "../components/AnimatedButton";
import Container from "../components/layout/Container";
import Reveal from "../components/Reveal";
import { createMetadata } from "../lib/metadata";
import InquiryForm from "./InquiryForm";
import GoldBorder from "../components/ui/GoldBorder";

export const metadata: Metadata = createMetadata({
  title: "Contact",
  description:
    "Start a conversation with Kuiken Group about brand strategy, web design, digital marketing, lead generation, or creative direction.",
  path: "/contact",
});

const faqs = [
  [
    "What should I include in my inquiry?",
    "Share the business context, the problem you want to solve, the services you are considering, and what a strong outcome would look like. A polished brief is not required.",
  ],
  [
    "Do I need to know the exact scope or budget?",
    "No. Early conversations often help define the right scope. An approximate budget or investment range is useful when available, but it is optional.",
  ],
  [
    "Can Kuiken Group support more than one discipline?",
    "Yes. Engagements can connect strategy, identity, web, creative direction, digital marketing, and lead generation when the work benefits from an integrated approach.",
  ],
  [
    "Who will I work with?",
    "Kuiken Group is principal-led. Brady Kuiken remains close to the strategy, creative direction, and client relationship throughout the engagement.",
  ],
  [
    "Can we begin with a conversation instead?",
    "Absolutely. Schedule an initial conversation if talking through the opportunity is a better first step than completing the form.",
  ],
];

export default function ContactPage() {
  return (
    <div className="min-h-screen overflow-clip bg-canvas text-ink">
      <section className="relative isolate overflow-hidden border-b border-ink/10 pt-32 lg:pt-36">
        <div className="absolute -right-48 top-20 h-[36rem] w-[36rem] rounded-full bg-gold/9 blur-[120px]" />
        <Container className="relative pb-10 lg:pb-14">
          <Reveal>
            <div className="section-label">Start a conversation</div>
          </Reveal>
          <Reveal stagger={1}>
            <h1 className="mt-5 max-w-5xl text-balance text-[clamp(2.5rem,5.8vw,5.25rem)] font-semibold leading-[0.98] tracking-[-0.055em]">
              Let&apos;s make the next move count.
            </h1>
          </Reveal>
          <div className="mt-7 grid gap-4 border-t border-ink/10 pt-5 lg:grid-cols-[0.7fr_1.3fr]">
            <Reveal stagger={2}>
              <p className="text-[10px] uppercase tracking-[0.24em] text-ink/72">
                Strategy · Identity · Digital · Growth
              </p>
            </Reveal>
            <Reveal stagger={3}>
              <p className="max-w-3xl text-balance text-base leading-relaxed text-ink/75 lg:text-lg">
                Tell us where the business is going, what is getting in the way, and what you want the work to change.
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="py-12 lg:py-16">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[0.62fr_1.38fr] lg:gap-12">
            <Reveal>
              <aside className="lg:sticky lg:top-32 lg:self-start">
                <div className="section-label">Project inquiry</div>
                <h2 className="mt-4 max-w-lg section-title">
                  A focused first step.
                </h2>
                <p className="mt-4 max-w-md text-sm leading-7 text-ink/72">
                  The details below help us understand the opportunity before we speak. If a live conversation is more useful, you can schedule one directly.
                </p>
                <div className="mt-5">
                  <AnimatedButton
                    href="https://cal.com/kuikengroup/initial-conversation"
                    external
                    variant="secondary"
                  >
                    Schedule a Conversation
                  </AnimatedButton>
                </div>
                <dl className="mt-6 grid gap-4 border-t border-ink/10 pt-5 text-sm">
                  <div>
                    <dt className="case-meta-label">Email</dt>
                    <dd>
                      <a href={`mailto:${contactEmail}`} className="text-ink/78 hover:text-bronze">
                        {contactEmail}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="case-meta-label">Phone</dt>
                    <dd>
                      <a href="tel:+17125412550" className="text-ink/78 hover:text-bronze">
                        712.541.2550
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="case-meta-label">Based</dt>
                    <dd className="text-ink/72">Midwest · Working across markets</dd>
                  </div>
                </dl>
              </aside>
            </Reveal>

            <Reveal stagger={1}>
              <div className="relative isolate rounded-[2rem] border border-ink/10 bg-surface p-5 sm:p-7 lg:p-8">
                <GoldBorder strong />
                <InquiryForm />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="border-y border-ink/10 bg-surface py-12 lg:py-16">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[0.62fr_1.38fr] lg:gap-12">
            <Reveal>
              <div>
                <div className="section-label">Before we begin</div>
                <h2 className="mt-4 section-title">
                  A few useful answers.
                </h2>
              </div>
            </Reveal>
            <div className="border-t border-ink/10">
              {faqs.map(([question, answer], index) => (
                <Reveal key={question} stagger={index}>
                  <details className="group border-b border-ink/10 py-4">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold tracking-[-0.025em]">
                      <span>{question}</span>
                      <span aria-hidden="true" className="motion-ui text-bronze group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="max-w-2xl pt-5 text-sm leading-7 text-ink/72">{answer}</p>
                  </details>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
