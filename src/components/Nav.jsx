import { useEffect, useState } from "react";
import { profile } from "../data";
import { Download } from "./Icons";
import ThemeToggle from "./ThemeToggle";

const links = [
  { href: "#work", label: "Work" },
  { href: "#research", label: "Papers" },
  { href: "#experience", label: "Experience" },
  { href: "#about", label: "About" },
  { href: "#milestones", label: "Milestones" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-500 ease-apple border-b ${
        scrolled || open
          ? "bg-white/75 dark:bg-black/70 backdrop-blur-xl backdrop-saturate-150 border-black/[0.08] dark:border-white/[0.1]"
          : "bg-transparent border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-14 max-w-[1080px] items-center justify-between px-5" aria-label="Main">
        <a href="#top" className="text-[17px] font-semibold tracking-tight" onClick={() => setOpen(false)}>
          Heritage Adegbite
        </a>

        <ul className="hidden items-center gap-8 text-[14px] text-ink/80 dark:text-white/80 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="transition-colors hover:text-ink dark:hover:text-white">{l.label}</a>
            </li>
          ))}
          <li className="-mx-3">
            <ThemeToggle />
          </li>
          <li>
            <a
              href={profile.cv}
              download
              className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-1.5 text-[13px] font-medium text-white transition-colors hover:bg-accent-hover"
            >
              <Download width="15" height="15" /> CV
            </a>
          </li>
        </ul>

        <div className="flex items-center gap-1 md:hidden">
        <ThemeToggle />
        <button
          type="button"
          className="relative -mr-2 grid h-10 w-10 place-items-center md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span className={`absolute h-[1.5px] w-[18px] bg-current transition-transform duration-500 ease-spring ${open ? "rotate-45" : "-translate-y-[4px]"}`} />
          <span className={`absolute h-[1.5px] w-[18px] bg-current transition-transform duration-500 ease-spring ${open ? "-rotate-45" : "translate-y-[4px]"}`} />
        </button>
        </div>
      </nav>

      {/* Mobile sheet */}
      <div
        className={`md:hidden overflow-hidden transition-[max-height,opacity] duration-500 ease-spring ${
          open ? "max-h-[100dvh] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="h-[calc(100dvh-56px)] px-8 pt-6">
          {links.map((l, i) => (
            <li
              key={l.href}
              className={`transition-[opacity,transform] duration-500 ease-spring ${open ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"}`}
              style={{ transitionDelay: open ? `${60 + i * 40}ms` : "0ms" }}
            >
              <a href={l.href} onClick={() => setOpen(false)} className="block py-2.5 text-[28px] font-semibold tracking-tight">
                {l.label}
              </a>
            </li>
          ))}
          <li className={`mt-6 transition-opacity duration-500 ${open ? "opacity-100 delay-200" : "opacity-0"}`}>
            <a href={profile.cv} download className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-[17px] font-medium text-white">
              <Download /> Download CV
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
