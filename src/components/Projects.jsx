import { projects } from "../data";
import Reveal from "./Reveal";
import { ArrowUpRight } from "./Icons";

const tones = {
  blue: "text-[#0071e3] dark:text-[#2997ff]",
  green: "text-[#248a3d] dark:text-[#30d158]",
  orange: "text-[#c93400] dark:text-[#ff9f0a]",
  purple: "text-[#8944ab] dark:text-[#bf5af2]",
  teal: "text-[#0e7c86] dark:text-[#40c8e0]",
};

export default function Projects() {
  return (
    <section className="mx-auto max-w-[1080px] px-3 pt-16 sm:px-5 sm:pt-20">
      <Reveal as="h3" className="px-2 text-[26px] font-semibold tracking-[-0.015em] sm:px-0 sm:text-[32px]">
        More projects
      </Reveal>
      <Reveal as="p" delay={80} className="mt-2 max-w-[52ch] px-2 text-[17px] text-ink-soft dark:text-white/60 sm:px-0 sm:text-[19px]">
        Computer vision on the edge, robotics and sensor systems. Every project has its code on GitHub.
      </Reveal>

      <div className="mt-10 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
        {projects.map((p, i) => (
          <Reveal
            key={p.title}
            delay={(i % 3) * 80}
            className={`group flex flex-col rounded-[28px] bg-canvas-alt p-7 dark:bg-[#1c1c1e] sm:p-8 ${p.size === "wide" ? "lg:col-span-2" : ""}`}
          >
            {p.note && <p className={`text-[14px] font-semibold ${tones[p.tone]}`}>{p.note}</p>}
            <h3 className={`text-[24px] font-semibold leading-tight tracking-[-0.015em] ${p.note ? "mt-1" : ""} ${p.size === "wide" ? "sm:text-[32px]" : ""}`}>
              {p.title}
            </h3>
            {p.metric && (
              <p className="mt-5">
                <span className={`text-[44px] font-semibold tracking-[-0.03em] ${tones[p.tone]}`}>{p.metric.value}</span>
                <span className="ml-2 text-[15px] text-ink-soft dark:text-white/55">{p.metric.label}</span>
              </p>
            )}
            <p className={`mt-4 text-[16px] leading-relaxed text-ink-soft dark:text-white/65 ${p.size === "wide" ? "max-w-[60ch] sm:text-[17px]" : ""}`}>
              {p.description}
            </p>
            <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-7">
              <p className="text-[13px] text-ink-soft dark:text-white/50">{p.stack.join(" / ")}</p>
              <a
                href={p.link}
                target="_blank"
                rel="noreferrer"
                aria-label={`${p.title} on GitHub`}
                className="inline-flex items-center gap-1 text-[15px] font-medium text-accent dark:text-accent-dark hover:underline"
              >
                Code <ArrowUpRight />
              </a>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
