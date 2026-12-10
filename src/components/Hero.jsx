import { profile } from "../data";
import { Download, Mail, LinkedIn, GitHub } from "./Icons";
import Computer3D from "./Computer3D";
import photo from "../heritage.webp";

const iconLink =
  "grid h-11 w-11 place-items-center rounded-full text-ink/75 ring-1 ring-inset ring-black/10 transition-[background-color,color,transform] duration-300 ease-apple hover:bg-black/[0.04] hover:text-ink active:scale-95 dark:text-white/75 dark:ring-white/15 dark:hover:bg-white/10 dark:hover:text-white";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-16 sm:pt-36 lg:pb-24">
      <div className="mx-auto grid max-w-[1080px] items-center gap-6 px-5 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-4">
        <div>
          <div className="rise flex items-center gap-4" style={{ "--delay": "0ms" }}>
            <img
              src={photo}
              alt="Portrait of Heritage Adegbite"
              width="160"
              height="160"
              fetchpriority="high"
              className="h-20 w-20 rounded-full object-cover shadow-[0_12px_30px_-12px_rgba(0,0,0,0.4)] ring-4 ring-white dark:ring-[#1c1c1e] sm:h-24 sm:w-24"
            />
            <div className="text-[15px] leading-snug text-ink-soft dark:text-white/60">
              <p className="font-medium text-ink dark:text-white">{profile.role}</p>
              <p>{profile.location}</p>
            </div>
          </div>

          <h1 className="rise mt-8 text-[48px] font-semibold leading-[1.02] tracking-[-0.03em] sm:text-[68px] lg:text-[76px]" style={{ "--delay": "100ms" }}>
            {profile.name}
          </h1>
          <p className="rise mt-4 max-w-[22ch] text-[24px] font-semibold leading-[1.15] tracking-[-0.015em] text-ink-soft dark:text-white/55 sm:text-[30px]" style={{ "--delay": "180ms" }}>
            {profile.tagline}
          </p>

          <div className="rise mt-6 max-w-[52ch] space-y-3 text-[17px] leading-relaxed sm:text-[18px]" style={{ "--delay": "260ms" }}>
            {profile.intro.map((p) => <p key={p}>{p}</p>)}
          </div>

          <div className="rise mt-8 flex flex-wrap items-center gap-3" style={{ "--delay": "340ms" }}>
            <a
              href={profile.cv}
              download
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-[17px] font-medium text-white transition-[background-color,transform] duration-300 ease-apple hover:bg-accent-hover active:scale-[0.97]"
            >
              <Download /> Download CV
            </a>
            <a
              href="#contact"
              className="inline-flex items-center rounded-full px-6 py-3 text-[17px] font-medium text-accent ring-1 ring-inset ring-accent/40 transition-[background-color,transform] duration-300 ease-apple hover:bg-accent/5 active:scale-[0.97] dark:text-accent-dark dark:ring-accent-dark/40"
            >
              Get in touch
            </a>
            <span className="mx-1 hidden h-6 w-px bg-black/10 dark:bg-white/15 sm:block" aria-hidden="true" />
            <div className="flex gap-2">
              <a href={`mailto:${profile.email}`} className={iconLink} aria-label="Email" title="Email"><Mail /></a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className={iconLink} aria-label="LinkedIn" title="LinkedIn"><LinkedIn /></a>
              <a href={profile.github} target="_blank" rel="noreferrer" className={iconLink} aria-label="GitHub" title="GitHub"><GitHub /></a>
            </div>
          </div>
        </div>

        <div className="rise lg:-mr-16" style={{ "--delay": "420ms" }}>
          <Computer3D />
        </div>
      </div>
    </section>
  );
}
