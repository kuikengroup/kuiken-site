import Link from "next/link";
import AnimatedButton from "./AnimatedButton";
import Container from "./layout/Container";
import FeaturedWork from "./sections/FeaturedWork";

export default function HomeShell() {
  return (
    <>
      <FeaturedWork />
      <section id="approach" className="py-14 lg:py-20">
        <Container className="flex flex-wrap items-center justify-between gap-8">
          <div id="about" className="max-w-2xl">
            <div className="section-label">Our approach</div>
            <h2 className="mt-4 text-balance text-4xl font-semibold tracking-[-0.055em] sm:text-5xl">
              Work directly with Brady Kuiken.
            </h2>
            <p className="mt-4 text-base leading-7 text-ink/75">
              From the first conversation through launch, Brady leads strategy, design, and communication.
            </p>
            <div className="mt-5 flex gap-6 text-[10px] font-semibold uppercase tracking-[0.2em] text-bronze">
              <Link href="/about" className="premium-focus">About Kuiken ↗</Link>
              <Link href="/services#process" className="premium-focus">Our process ↗</Link>
            </div>
          </div>
          <div id="contact">
            <AnimatedButton href="/contact">Start a conversation</AnimatedButton>
          </div>
        </Container>
      </section>
    </>
  );
}
