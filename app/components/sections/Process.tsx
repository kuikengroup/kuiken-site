import Container from "../layout/Container";
import Reveal from "../Reveal";

const steps = [
  ["Discover", "We talk through your goals, customers, and current marketing. Together we identify the problem the project needs to solve.", "Project brief"],
  ["Define", "We agree on the audience, message, scope, and how to judge the result. You review the direction before design begins.", "Creative direction"],
  ["Design", "We develop the identity, website, or campaign. You review the work at agreed milestones so we can refine it together.", "Design review"],
  ["Deliver", "We check the final details, launch the work, and walk you through the files or tools you’ll use. We agree on what to measure next.", "Launch and handoff"],
];

export default function Process() {
  return (
    <section aria-label="Project stages" className="border-y border-ink/10 bg-surface py-5 lg:py-8">
      <Container>
        {steps.map(([title, copy, milestone], index) => (
          <Reveal key={title} stagger={index}>
            <article className="process-story grid gap-4 border-b border-ink/12 py-7 md:grid-cols-[1fr_2fr] md:items-center md:gap-8 lg:py-9">
              <div className="flex items-center gap-5">
                <span className="text-xs font-semibold tracking-[0.2em] text-bronze">0{index + 1}</span>
                <h2 className="text-3xl font-semibold tracking-[-0.045em] lg:text-4xl">{title}</h2>
              </div>
              <div>
                <div className="case-meta-label">{milestone}</div>
                <p className="max-w-2xl text-base leading-7 text-ink/75">{copy}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </Container>
    </section>
  );
}
