import { useEffect, useRef, useState } from "react";

export default function Computer3D() {
  const ref = useRef(null);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cleanup;
    let cancelled = false;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const interactive = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    const start = () =>
      import("./computerScene.js").then(({ mountComputer }) => {
        if (cancelled || !ref.current) return;
        cleanup = mountComputer(ref.current, { onLoad: () => setLoaded(true), onError: () => setFailed(true), interactive, still });
      });

    // Wait until the page has rendered before loading 3D.
    const id = "requestIdleCallback" in window ? requestIdleCallback(start, { timeout: 1200 }) : setTimeout(start, 300);
    return () => {
      cancelled = true;
      "cancelIdleCallback" in window ? cancelIdleCallback(id) : clearTimeout(id);
      cleanup?.();
    };
  }, []);

  if (failed) return null;

  return (
    <div className="relative mx-auto h-[300px] w-full max-w-[880px] sm:h-[440px]">
      {/* soft floor shadow */}
      <div className="absolute inset-x-[18%] bottom-[8%] h-10 rounded-[50%] bg-black/[0.08] blur-2xl" aria-hidden="true" />
      <div
        ref={ref}
        role="img"
        aria-label="3D model of a desktop computer"
        className={`absolute inset-0 transition-[opacity,transform] duration-[1400ms] ease-spring [&>canvas]:h-full [&>canvas]:w-full [&>canvas]:cursor-grab [&>canvas:active]:cursor-grabbing ${
          loaded ? "opacity-100 scale-100" : "opacity-0 scale-[0.96]"
        }`}
      />
      {!loaded && (
        <div className="absolute inset-0 grid place-items-center" aria-hidden="true">
          <span className="h-6 w-6 animate-spin rounded-full border-2 border-black/10 border-t-accent" />
        </div>
      )}
    </div>
  );
}
