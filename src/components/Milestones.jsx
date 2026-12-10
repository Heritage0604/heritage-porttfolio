import { milestones } from "../data";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

export default function Milestones() {
  return (
    <section id="milestones" className="mx-auto max-w-[1080px] px-5 pt-24 sm:pt-32">
      <SectionHead title="Milestones." subtitle="Recent milestones and updates, newest first." />
      <ol className="relative mt-10 ml-1 border-l border-black/10 dark:border-white/15">
        {milestones.map((m, i) => (
          <Reveal as="li" key={m.text} delay={(i % 3) * 60} className="relative pb-8 pl-7 last:pb-0 sm:grid sm:grid-cols-[120px_1fr] sm:gap-6 sm:pl-9">
            <span
              className={`absolute -left-[6px] top-[7px] h-[11px] w-[11px] rounded-full ring-4 ring-white dark:ring-black ${i === 0 ? "bg-accent" : "bg-black/25 dark:bg-white/35"}`}
              aria-hidden="true"
            />
            <p className="whitespace-nowrap text-[15px] font-medium text-ink-soft dark:text-white/55">{m.date}</p>
            <p className="mt-1 max-w-[60ch] text-[17px] leading-relaxed sm:mt-0">{m.text}</p>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
