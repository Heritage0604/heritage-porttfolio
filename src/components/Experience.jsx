import { experience } from "../data";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-[1080px] px-5 pt-24 sm:pt-32">
      <SectionHead title="Experience." subtitle="Working on aircraft systems, and teaching computer vision." />
      <ol className="mt-10 border-t border-black/10 dark:border-white/15">
        {experience.map((e, i) => (
          <Reveal as="li" key={e.role} delay={i * 80} className="grid gap-3 border-b border-black/10 py-8 dark:border-white/15 md:grid-cols-[240px_1fr] md:gap-10 md:py-10">
            <div>
              <p className="text-[15px] text-ink-soft dark:text-white/55">{e.date}</p>
              <p className="mt-1 text-[15px] text-ink-soft dark:text-white/55">{e.place}</p>
            </div>
            <div>
              <h3 className="text-[22px] font-semibold tracking-[-0.01em] sm:text-[24px]">{e.role}</h3>
              <p className="mt-0.5 text-[17px] text-ink-soft dark:text-white/65">{e.org}</p>
              <ul className="mt-4 max-w-[64ch] space-y-2.5 text-[16px] leading-relaxed sm:text-[17px]">
                {e.points.map((p) => (
                  <li key={p} className="relative pl-5 before:absolute before:left-0 before:top-[0.7em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-black/25 dark:before:bg-white/30">
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
