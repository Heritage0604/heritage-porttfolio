import { profile, education, skills, recognition } from "../data";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

export default function About() {
  return (
    <section id="about" className="mt-24 bg-canvas-alt py-24 dark:bg-[#0d0d0e] sm:mt-32 sm:py-32">
      <div className="mx-auto max-w-[1080px] px-5">
        <div className="grid gap-10 md:grid-cols-[1fr_1fr] md:gap-16">
          <div>
            <SectionHead title="About me." subtitle="Education, skills and what I've been recognised for." />
          </div>
          <div className="space-y-5 text-[18px] leading-relaxed sm:text-[19px]">
            <Reveal as="p">{profile.summary}</Reveal>
            <Reveal as="p" delay={80} className="text-ink-soft dark:text-white/65">{profile.seeking}</Reveal>
          </div>
        </div>

        <div className="mt-16 grid gap-3 sm:grid-cols-2 sm:gap-4">
          {education.map((ed, i) => (
            <Reveal key={ed.degree} delay={i * 80} className="rounded-[28px] bg-white p-7 dark:bg-[#1c1c1e] sm:p-8">
              <p className="text-[14px] text-ink-soft dark:text-white/55">{ed.date}</p>
              <h3 className="mt-2 text-[21px] font-semibold leading-snug tracking-[-0.01em]">{ed.degree}</h3>
              <p className="mt-1 text-[16px] text-ink-soft dark:text-white/65">{ed.school}</p>
              {ed.detail && <p className="mt-4 text-[15px] leading-relaxed">{ed.detail}</p>}
            </Reveal>
          ))}
        </div>

        <Reveal as="h3" className="mt-20 text-[24px] font-semibold tracking-[-0.015em] sm:text-[28px]">Technical skills</Reveal>
        <dl className="mt-6 border-t border-black/10 dark:border-white/15">
          {skills.map((s) => (
            <Reveal key={s.group} className="grid gap-1 border-b border-black/10 py-5 dark:border-white/15 sm:grid-cols-[200px_1fr] sm:gap-8">
              <dt className="text-[17px] font-semibold">{s.group}</dt>
              <dd className="text-[17px] leading-relaxed text-ink-soft dark:text-white/70">{s.items.join(", ")}</dd>
            </Reveal>
          ))}
        </dl>

        <Reveal as="h3" className="mt-20 text-[24px] font-semibold tracking-[-0.015em] sm:text-[28px]">Recognition and leadership</Reveal>
        <ul className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2">
          {recognition.map((r, i) => (
            <Reveal as="li" key={r.title} delay={(i % 2) * 80}>
              <p className="text-[17px] font-semibold">{r.title}</p>
              <p className="mt-0.5 text-[16px] text-ink-soft dark:text-white/60">{r.detail}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
