import { featured } from "../data";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import { ArrowUpRight } from "./Icons";

export default function Featured() {
  return (
    <section id="work" className="px-3 sm:px-5">
      <SectionHead className="mx-auto mb-10 max-w-[1080px] px-2 sm:px-0 lg:px-5" title="Projects." subtitle="From flight controllers to computer vision running on small devices." />
      <div className="mx-auto max-w-[1180px] overflow-hidden rounded-[32px] bg-canvas-alt text-ink dark:bg-[#1c1c1e] dark:text-[#f5f5f7]">
        <div className="px-6 pt-14 pb-12 text-center sm:px-12 sm:pt-20">
          <Reveal as="p" className="text-[17px] font-semibold text-[#c93400] dark:text-[#ff9f0a]">{featured.kicker}</Reveal>
          <Reveal as="h2" delay={80} className="mx-auto mt-2 max-w-[18ch] text-[36px] font-semibold leading-[1.08] tracking-[-0.02em] sm:text-[56px]">
            {featured.title}
          </Reveal>
          <Reveal as="p" delay={160} className="mx-auto mt-5 max-w-[56ch] text-[17px] leading-relaxed text-ink-soft dark:text-white/60 sm:text-[19px]">
            {featured.description}
          </Reveal>
        </div>

        <dl className="grid grid-cols-2 border-t border-black/[0.08] dark:border-white/10 lg:grid-cols-4">
          {featured.specs.map((s, i) => (
            <Reveal
              key={s.label}
              delay={i * 90}
              className={`px-6 py-10 text-center sm:py-12 ${i % 2 ? "border-l border-black/[0.08] dark:border-white/10" : ""} ${i > 1 ? "border-t border-black/[0.08] dark:border-white/10 lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}
            >
              <dd className="bg-gradient-to-b from-ink to-ink/55 dark:from-white dark:to-white/60 bg-clip-text text-[40px] font-semibold tracking-[-0.03em] text-transparent sm:text-[56px]">
                {s.value}
              </dd>
              <dt className="mt-1 text-[14px] text-ink-soft dark:text-white/60 sm:text-[15px]">{s.label}</dt>
            </Reveal>
          ))}
        </dl>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-black/[0.08] dark:border-white/10 px-6 py-6 text-[14px] text-ink-soft dark:text-white/60 sm:flex-row sm:px-12">
          <p>{featured.footnote} Built with {featured.stack.join(", ")}.</p>
          <a href={featured.link} target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center gap-1 font-medium text-accent dark:text-accent-dark hover:underline">
            View on GitHub <ArrowUpRight />
          </a>
        </div>
      </div>
    </section>
  );
}
