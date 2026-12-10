import { useEffect, useState } from "react";

const isDark = () => document.documentElement.classList.contains("dark");

export default function ThemeToggle({ className = "" }) {
  const [dark, setDark] = useState(isDark);

  // Follow the system setting until the visitor picks a theme themselves.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = (e) => {
      let saved = null;
      try { saved = localStorage.getItem("theme"); } catch {}
      if (!saved) apply(e.matches, false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const apply = (next, save = true) => {
    const run = () => {
      document.documentElement.classList.toggle("dark", next);
      document.querySelector('meta[name="theme-color"]')?.setAttribute("content", next ? "#000000" : "#ffffff");
      setDark(next);
    };
    if (save) try { localStorage.setItem("theme", next ? "dark" : "light"); } catch {}
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce) {
      root.classList.add("theme-anim");
      clearTimeout(window.__themeT);
      window.__themeT = setTimeout(() => root.classList.remove("theme-anim"), 500);
    }
    run();
  };

  return (
    <button
      type="button"
      onClick={() => apply(!dark)}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      title={dark ? "Light mode" : "Dark mode"}
      className={`relative grid h-9 w-9 place-items-center rounded-full text-ink/80 transition-colors hover:bg-black/5 hover:text-ink dark:text-white/80 dark:hover:bg-white/10 dark:hover:text-white ${className}`}
    >
      {/* Sun */}
      <svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"
        className={`absolute transition-[transform,opacity] duration-500 ease-spring ${dark ? "rotate-90 scale-50 opacity-0" : "rotate-0 scale-100 opacity-100"}`}>
        <circle cx="12" cy="12" r="4.2" />
        <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" />
      </svg>
      {/* Moon */}
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor"
        className={`absolute transition-[transform,opacity] duration-500 ease-spring ${dark ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-50 opacity-0"}`}>
        <path d="M20.3 14.6A8.5 8.5 0 0 1 9.4 3.7a.6.6 0 0 0-.8-.7A9.5 9.5 0 1 0 21 15.4a.6.6 0 0 0-.7-.8Z" />
      </svg>
    </button>
  );
}
