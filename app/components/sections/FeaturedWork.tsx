import Image from "next/image";
import Link from "next/link";
import { projects } from "../../data/projects";
import Container from "../layout/Container";
import Reveal from "../Reveal";

export default function FeaturedWork() {
  return (
    <section id="work" className="border-y border-ink/10 bg-surface py-12 lg:py-20">
      <Container>
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <h2 className="text-4xl font-semibold tracking-[-0.055em] sm:text-5xl">Selected work</h2>
          <Link href="/work" className="premium-focus inline-flex min-h-11 items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-bronze">
            All work <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="mt-7 grid gap-5 md:grid-cols-3 lg:mt-10 lg:gap-8">
          {projects.map(({ slug, title, caseStudyHref, featuredImage, imageAlt }, index) => {
            if (!caseStudyHref || !featuredImage) return null;

            return (
              <Reveal key={slug} stagger={index}>
                <Link href={caseStudyHref} className="premium-focus group flex items-center gap-4 rounded-2xl md:block">
                  <div className="relative aspect-[8/5] w-1/3 shrink-0 overflow-hidden rounded-xl border border-ink/10 md:w-full md:rounded-2xl">
                    <Image
                      src={featuredImage}
                      alt={imageAlt ?? ""}
                      fill
                      sizes="(max-width: 1440px) 31vw, 427px"
                      className="motion-image object-cover group-hover:scale-[1.035]"
                    />
                  </div>
                  <h3 className="flex flex-1 items-center justify-between gap-2 text-lg font-semibold tracking-[-0.04em] md:mt-4 lg:text-2xl">
                    {title}
                    <span aria-hidden="true" className="motion-ui text-bronze group-hover:translate-x-1">↗</span>
                  </h3>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
