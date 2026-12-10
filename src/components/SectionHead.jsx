import Reveal from "./Reveal";

// Section title with a one-line subtitle underneath.
export default function SectionHead({ title, subtitle, className = "" }) {
  return (
    <div className={className}>
      <Reveal as="h2" className="text-[32px] font-semibold tracking-[-0.02em] sm:text-[48px]">{title}</Reveal>
      {subtitle && (
        <Reveal as="p" delay={80} className="mt-2 max-w-[52ch] text-[17px] text-ink-soft dark:text-white/60 sm:text-[19px]">
          {subtitle}
        </Reveal>
      )}
    </div>
  );
}
