import BVPreview from "../components/sections/BVPreview";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Container from "../components/layout/Container";
import Reveal from "../components/Reveal";
import ConversionCTA from "../components/sections/ConversionCTA";
import { getProject, projects, type Project } from "../data/projects";
import { createMetadata } from "../lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Work",
  description:
    "Explore selected brand strategy, identity, website, and marketing work by Kuiken Group.",
  path: "/work",
  image: {
    url: "/work/lawn-fadez-homepage-v2.jpg",
    width: 1586,
    height: 992,
    alt: "Lawn Fadez website design",
  },
});

function ProjectTags({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap gap-2">
      {project.services.map((service) => (
        <span
          key={service}
          className="rounded-full border border-ink/10 px-3 py-1.5 text-[8px] uppercase tracking-[0.18em] text-ink/72"
        >
          {service}
        </span>
      ))}
    </div>
  );
}

function FeaturedProject({
  project,
  index,
  reverse = false,
}: {
  project: Project;
  index: string;
  reverse?: boolean;
}) {
  if (!project.featuredImage || !project.imageAlt || !project.caseStudyHref) return null;

  return (
    <article className="border-t border-ink/10 py-12 lg:py-16">
      <Reveal>
        <Link
          href={project.caseStudyHref}
          className="premium-focus group block rounded-[2rem]"
          aria-label={`View ${project.title} case study`}
        >
          <div className={`grid gap-6 lg:gap-10 lg:items-center ${reverse ? "lg:grid-cols-[0.84fr_1.16fr]" : "lg:grid-cols-[1.16fr_0.84fr]"}`}>
            {project.slug === "bv-accountability" ? (
              <BVPreview />
            ) : (
              <div className={`image-reveal relative aspect-[8/5] overflow-hidden rounded-[2rem] border border-ink/10 ${reverse ? "lg:order-2" : ""}`}>
                <Image
                  src={project.featuredImage}
                  alt={project.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 64vw"
                  className="motion-image object-cover group-hover:scale-[1.025]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 text-[9px] uppercase tracking-[0.24em] text-white">
                  {project.year ? `${project.year} · ` : ""}Selected project
                </div>
              </div>
            )}

            <div className={reverse ? "lg:order-1 lg:pr-10" : "lg:pl-6"}>
              <div className="flex items-center gap-4">
                <span className="text-[10px] font-semibold tracking-[0.28em] text-bronze">{index}</span>
                <span className="h-px w-10 bg-ink/15" />
                {project.year ? <span className="text-[9px] tracking-[0.2em] text-ink/72">{project.year}</span> : null}
              </div>
              <h2 className="section-title mt-4">
                {project.title}
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-ink/72">{project.shortDescription}</p>
              <div className="mt-4"><ProjectTags project={project} /></div>
              <div className="mt-5 inline-flex min-h-11 items-center gap-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-bronze">
                View case study
                <span className="motion-ui group-hover:translate-x-1">→</span>
              </div>
            </div>
          </div>
        </Link>
      </Reveal>
    </article>
  );
}

export default function WorkPage() {
  const lawnFadez = getProject("lawn-fadez");
  const kuikenGroup = getProject("kuiken-group");
  const bv = getProject("bv-accountability");
  const capabilities = Array.from(new Set(projects.flatMap((project) => project.services)));

  return (
    <div className="min-h-screen overflow-clip bg-canvas text-ink">
      <header className="relative isolate overflow-hidden border-b border-ink/10 pt-32 lg:pt-36">
        <div className="absolute -left-40 top-36 h-[30rem] w-[30rem] rounded-full bg-gold/7 blur-[120px]" />
        <Container className="relative pb-10 lg:pb-14">
          <Reveal><div className="section-label">Selected work</div></Reveal>
          <Reveal stagger={1}>
            <h1 className="mt-5 max-w-5xl text-balance text-[clamp(2.5rem,5.8vw,5.25rem)] font-semibold leading-[0.98] tracking-[-0.055em]">
              Built to make the value unmistakable.
            </h1>
          </Reveal>
          <div className="mt-7 grid gap-4 border-t border-ink/10 pt-5 lg:grid-cols-[0.66fr_1.34fr]">
            <Reveal stagger={2}>
              <span className="text-[9px] uppercase tracking-[0.24em] text-ink/72">Strategy · Identity · Digital</span>
            </Reveal>
            <Reveal stagger={3}>
              <p className="max-w-3xl text-balance text-base leading-relaxed text-ink/75 lg:text-lg">
                Every engagement starts with the business problem. The identity, website, and marketing system follow from a clearer position—not a decorative trend.
              </p>
            </Reveal>
          </div>
        </Container>
      </header>

      <Container>
        <FeaturedProject project={lawnFadez} index="01" />
        <FeaturedProject project={kuikenGroup} index="02" reverse />
        <FeaturedProject project={bv} index="03" />
      </Container>

      <section className="border-y border-ink/10 bg-surface py-12 lg:py-16">
        <Container>
          <Reveal>
            <div className="grid gap-6 lg:grid-cols-[0.6fr_1.4fr] lg:items-end">
              <div>
                <div className="section-label">Selected work list</div>
                <p className="mt-4 max-w-sm text-sm leading-7 text-ink/72">Browse the case studies by client and service.</p>
              </div>
              <h2 className="section-title">Project index.</h2>
            </div>
          </Reveal>

          <div className="mt-8 border-t border-ink/10">
            {projects.map((project, index) => {
              const content = (
                <div className="grid gap-6 border-b border-ink/10 py-5 sm:py-6 lg:grid-cols-[0.2fr_0.8fr_1fr_0.4fr] lg:items-center">
                  <span className="text-[10px] tracking-[0.25em] text-bronze">0{index + 1}</span>
                  <h3 className="text-xl font-semibold tracking-[-0.04em] sm:text-2xl">{project.title}</h3>
                  <div><ProjectTags project={project} /></div>
                  <span className="text-[9px] uppercase tracking-[0.2em] text-ink/72 lg:justify-self-end">
                    {project.status === "published" ? "View case study →" : "Case study in progress"}
                  </span>
                </div>
              );

              return (
                <Reveal key={project.slug} stagger={index}>
                  {project.caseStudyHref ? (
                    <Link href={project.caseStudyHref} className="premium-focus group block">{content}</Link>
                  ) : (
                    <article>{content}</article>
                  )}
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="py-12 lg:py-16">
        <Container className="grid gap-8 lg:grid-cols-[0.78fr_1.22fr]">
          <Reveal>
            <div>
              <div className="section-label">Capabilities in practice</div>
              <h2 className="mt-4 max-w-3xl section-title">
                The right mix for the problem.
              </h2>
            </div>
          </Reveal>
          <Reveal stagger={1}>
            <div className="grid sm:grid-cols-2">
              {capabilities.map((capability) => (
                <Link
                  key={capability}
                  href={`/services#${capability.toLowerCase().replaceAll(" ", "-")}`}
                  className="premium-focus group flex min-h-14 items-center justify-between border-b border-ink/10 px-1 py-6 sm:odd:mr-6 sm:even:ml-6"
                >
                  <span className="text-sm text-ink/74">{capability}</span>
                  <span className="motion-ui text-bronze group-hover:translate-x-1">→</span>
                </Link>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      <ConversionCTA
        compact
        eyebrow="Your next chapter"
        title="Your business may be the next story worth telling."
        copy="Start with what feels unclear, outdated, or harder to communicate than it should be."
      />
    </div>
  );
}
