import Link from "next/link";
import AnimatedButton from "../../components/AnimatedButton";
import Container from "../../components/layout/Container";
import Reveal from "../../components/Reveal";
import BVPreview from "../../components/sections/BVPreview";
import CaseStudySummary from "../../components/sections/CaseStudySummary";
import ConversionCTA from "../../components/sections/ConversionCTA";
import NextProject from "../../components/sections/NextProject";
import { getProject } from "../../data/projects";
import { createMetadata } from "../../lib/metadata";

const project = getProject("bv-accountability");

export const metadata = createMetadata({
  title: "BV Accountability Case Study",
  description: project.shortDescription,
  path: project.caseStudyHref!,
  image: { url: project.featuredImage!, width: 1440, height: 900, alt: project.imageAlt! },
});

export default function BVAccountabilityCaseStudy() {
  return (
    <article className="overflow-clip bg-canvas text-ink">
      <Container>
        <header className="pt-36 pb-16 sm:pt-44 lg:pt-52">
          <Link href="/work" className="premium-focus section-label">← All work</Link>
          <Reveal>
            <h1 className="mt-12 text-[clamp(2.5rem,8vw,9rem)] font-semibold leading-[0.95] tracking-[-0.065em]">
              {project.title}
            </h1>
            <div className="mt-10 flex flex-wrap items-center justify-between gap-8">
              <p className="max-w-xl text-base leading-8 text-ink/75">{project.shortDescription}</p>
              <AnimatedButton href="https://bvaccountability.com/" external>
                Visit live site ↗
              </AnimatedButton>
            </div>
          </Reveal>
        </header>
        <BVPreview />
        <CaseStudySummary project={project} />
      </Container>
      <NextProject project={getProject("lawn-fadez")} />
      <ConversionCTA
        eyebrow="Start a project"
        title="What do your clients need to find?"
        copy="Tell us about your business and the questions your website needs to answer."
      />
    </article>
  );
}
