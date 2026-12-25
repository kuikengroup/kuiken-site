import AnimatedButton from "../components/AnimatedButton";
import Container from "../components/layout/Container";
import Process from "../components/sections/Process";
import { createMetadata } from "../lib/metadata";

export const metadata = createMetadata({
  title: "Our Process",
  description: "See how Brady Kuiken guides brand, website, and marketing projects from the first conversation through launch.",
  path: "/process",
});

export default function ProcessPage() {
  return (
    <>
      <Container className="pb-10 pt-32 lg:pb-14 lg:pt-36">
        <header>
          <div className="section-label">Our process</div>
          <h1 className="mt-5 max-w-5xl text-balance text-[clamp(2.5rem,5.8vw,5.25rem)] font-semibold leading-[0.98] tracking-[-0.055em]">
            From first conversation to launch.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink/75 lg:text-lg">
            You work directly with Brady Kuiken, Founder &amp; Principal. Brady leads strategy, creative direction, and communication, bringing in specialists when your project calls for them.
          </p>
        </header>
      </Container>
      <Process />
      <Container className="flex flex-wrap items-center justify-between gap-6 py-12 lg:py-16">
        <h2 className="text-3xl font-semibold tracking-[-0.045em]">What are you working on?</h2>
        <div className="flex flex-wrap gap-3">
          <AnimatedButton href="/work" variant="secondary">View work</AnimatedButton>
          <AnimatedButton href="/contact">Start a conversation</AnimatedButton>
        </div>
      </Container>
    </>
  );
}
