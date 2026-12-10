import { useState } from "react";
import { profile } from "../data";
import Reveal from "./Reveal";
import { Mail, GitHub, LinkedIn, Download, Check, ArrowUpRight } from "./Icons";

const row =
  "flex items-center gap-4 rounded-2xl px-4 py-3.5 transition-colors duration-300 hover:bg-black/[0.04] dark:hover:bg-white/[0.06]";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: the address is visible on screen anyway */
    }
  };

  return (
    <section id="contact" className="mx-auto max-w-[1080px] px-5 py-24 sm:py-32">
      <div className="grid items-center gap-12 md:grid-cols-[1fr_1.1fr] md:gap-16">
        <div>
          <Reveal as="h2" className="text-[40px] font-semibold leading-[1.05] tracking-[-0.025em] sm:text-[56px]">
            Let's work together.
          </Reveal>
          <Reveal as="p" delay={80} className="mt-5 max-w-[38ch] text-[18px] leading-relaxed text-ink-soft dark:text-white/65 sm:text-[19px]">
            Have a role, project or idea in embedded systems, robotics or edge AI? Email me and I'll reply within a couple of days.
          </Reveal>
        </div>

        <Reveal delay={120} className="rounded-[32px] bg-canvas-alt p-6 dark:bg-[#1c1c1e] sm:p-8">
          <p className="text-[15px] text-ink-soft dark:text-white/55">Email</p>
          <p className="mt-1 break-all text-[19px] font-semibold tracking-[-0.015em] min-[400px]:text-[21px] sm:text-[26px]">{profile.email}</p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-[17px] font-medium text-white transition-[background-color,transform] duration-300 ease-apple hover:bg-accent-hover active:scale-[0.97]"
            >
              <Mail /> Email me
            </a>
            <button
              type="button"
              onClick={copy}
              aria-live="polite"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-[17px] font-medium ring-1 ring-inset ring-black/15 transition-[background-color,transform] duration-300 ease-apple hover:bg-black/[0.04] active:scale-[0.97] dark:ring-white/20 dark:hover:bg-white/10"
            >
              {copied ? <><Check className="text-[#30d158]" /> Copied</> : "Copy address"}
            </button>
          </div>

          <div className="mt-6 border-t border-black/10 pt-3 dark:border-white/10">
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className={row}>
              <LinkedIn /> <span className="flex-1 text-[17px]">LinkedIn</span> <ArrowUpRight className="text-ink-soft dark:text-white/50" />
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className={row}>
              <GitHub /> <span className="flex-1 text-[17px]">GitHub</span> <ArrowUpRight className="text-ink-soft dark:text-white/50" />
            </a>
            <a href={profile.cv} download className={row}>
              <Download /> <span className="flex-1 text-[17px]">Download my CV</span> <span className="text-[14px] text-ink-soft dark:text-white/50">PDF</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
