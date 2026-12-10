import { research } from "../data";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import { ArrowUpRight, GitHub } from "./Icons";

/* ---------- DeiT: token flow diagram ---------- */
function DeitDiagram() {
  // a rough "7" on a 4x4 patch grid
  const lit = new Set([0, 1, 2, 3, 7, 10, 14]);
  return (
    <svg viewBox="0 0 360 330" className="h-auto w-full" role="img" aria-label="Diagram: an image is split into 16 patches, joined by a class token and a distillation token, passed through a transformer encoder, then two heads learn from the true labels and from a ResNet50 teacher.">
      <g className="fill-ink-soft dark:fill-white/55" fontSize="11">
        <text x="20" y="22">28×28 image → 16 patches</text>
        <text x="20" y="132">Token sequence</text>
        <text x="340" y="322" textAnchor="end">Teacher: ResNet50</text>
      </g>
      {Array.from({ length: 16 }).map((_, i) => (
        <rect key={i} x={20 + (i % 4) * 22} y={34 + Math.floor(i / 4) * 18} width="20" height="16" rx="3"
          className={lit.has(i) ? "fill-ink dark:fill-white" : "fill-black/[0.07] dark:fill-white/10"} />
      ))}
      <path d="M118 70h26" className="stroke-black/25 dark:stroke-white/30" strokeWidth="1.5" markerEnd="url(#ah)" />
      <g fontSize="11" fontWeight="600">
        <rect x="152" y="54" width="54" height="30" rx="8" className="fill-accent" />
        <text x="179" y="73" textAnchor="middle" className="fill-white">CLS</text>
        <rect x="212" y="54" width="54" height="30" rx="8" className="fill-[#ff9f0a]" />
        <text x="239" y="73" textAnchor="middle" className="fill-black">DIST</text>
      </g>
      <text x="280" y="73" fontSize="11" className="fill-ink-soft dark:fill-white/55">+ 16</text>
      {/* sequence row */}
      {Array.from({ length: 18 }).map((_, i) => (
        <rect key={i} x={20 + i * 18} y="142" width="15" height="15" rx="3"
          className={i === 0 ? "fill-accent" : i === 1 ? "fill-[#ff9f0a]" : "fill-black/15 dark:fill-white/25"} />
      ))}
      <path d="M180 166v16" className="stroke-black/25 dark:stroke-white/30" strokeWidth="1.5" markerEnd="url(#ah)" />
      <rect x="20" y="188" width="320" height="34" rx="10" className="fill-black/[0.05] dark:fill-white/10" />
      <text x="180" y="209" textAnchor="middle" fontSize="12" fontWeight="600" className="fill-ink dark:fill-white">Transformer encoder (self-attention)</text>
      <path d="M100 224v16" className="stroke-black/25 dark:stroke-white/30" strokeWidth="1.5" markerEnd="url(#ah)" />
      <path d="M262 224v16" className="stroke-black/25 dark:stroke-white/30" strokeWidth="1.5" markerEnd="url(#ah)" />
      <g fontSize="11">
        <rect x="20" y="246" width="160" height="44" rx="10" className="fill-accent/10" />
        <text x="100" y="264" textAnchor="middle" fontWeight="600" className="fill-accent dark:fill-accent-dark">CLS head</text>
        <text x="100" y="280" textAnchor="middle" className="fill-ink-soft dark:fill-white/60">trained on true labels</text>
        <rect x="184" y="246" width="156" height="44" rx="10" className="fill-[#ff9f0a]/15" />
        <text x="262" y="264" textAnchor="middle" fontWeight="600" className="fill-[#c93400] dark:fill-[#ff9f0a]">DIST head</text>
        <text x="262" y="280" textAnchor="middle" className="fill-ink-soft dark:fill-white/60">trained on the teacher</text>
      </g>
      <defs>
        <marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 0l10 5-10 5z" className="fill-black/35 dark:fill-white/40" />
        </marker>
      </defs>
    </svg>
  );
}

/* ---------- NanoVLM: loss curve + retrieval ---------- */
const COLORS = { blue: "#0a84ff", yellow: "#ffcc00", orange: "#ff9f0a" };
const POS = { "top-left": [0, 0], top: [1, 0], "top-right": [2, 0], left: [0, 1], center: [1, 1], right: [2, 1], "bottom-left": [0, 2], bottom: [1, 2], "bottom-right": [2, 2] };

function ShapeThumb({ caption }) {
  const [color, shape, pos] = caption.split(" ");
  const [cx, cy] = POS[pos];
  const x = 8 + cx * 14, y = 8 + cy * 14;
  return (
    <svg viewBox="0 0 50 50" className="h-11 w-11 shrink-0 rounded-lg bg-black/[0.05] dark:bg-white/10" aria-hidden="true">
      {shape === "circle" && <circle cx={x + 5} cy={y + 5} r="5.5" fill={COLORS[color]} />}
      {shape === "square" && <rect x={x} y={y} width="11" height="11" fill={COLORS[color]} />}
      {shape === "triangle" && <path d={`M${x + 5.5} ${y}l5.5 11h-11z`} fill={COLORS[color]} />}
    </svg>
  );
}

function NanoVlmPanel({ curve, matches }) {
  const W = 320, H = 110, max = 2.6;
  const pts = (arr) => arr.map((v, i) => `${(i / (arr.length - 1)) * W},${H - (v / max) * H}`).join(" ");
  return (
    <div>
      <p className="text-[13px] font-medium text-ink-soft dark:text-white/55">Contrastive loss over 10 epochs</p>
      <svg viewBox={`-4 -6 ${W + 8} ${H + 12}`} className="mt-2 h-auto w-full" role="img" aria-label={`Validation loss falls from ${curve.val[0]} to ${curve.val.at(-1)} over 10 epochs.`}>
        <line x1="0" x2={W} y1={H} y2={H} className="stroke-black/10 dark:stroke-white/15" />
        <polyline points={pts(curve.train)} fill="none" strokeWidth="2" className="stroke-black/20 dark:stroke-white/25" />
        <polyline points={pts(curve.val)} fill="none" strokeWidth="2.5" strokeLinejoin="round" className="stroke-accent dark:stroke-accent-dark" />
        <circle cx={W} cy={H - (curve.val.at(-1) / max) * H} r="4" className="fill-accent dark:fill-accent-dark" />
      </svg>
      <p className="mt-1 flex gap-4 text-[12px] text-ink-soft dark:text-white/55">
        <span><span className="mr-1.5 inline-block h-[3px] w-4 rounded bg-accent align-middle" />Validation</span>
        <span><span className="mr-1.5 inline-block h-[3px] w-4 rounded bg-black/20 align-middle dark:bg-white/25" />Training</span>
      </p>

      <p className="mt-6 text-[13px] font-medium text-ink-soft dark:text-white/55">Image → best-matching caption</p>
      <ul className="mt-2 space-y-2">
        {matches.map((m) => (
          <li key={m.caption} className="flex items-center gap-3">
            <ShapeThumb caption={m.caption} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[14px] font-medium">“{m.caption}”</p>
              <div className="mt-1 h-1.5 rounded-full bg-black/[0.06] dark:bg-white/10">
                <div className="h-full rounded-full bg-[#30d158]" style={{ width: `${m.score * 100}%` }} />
              </div>
            </div>
            <span className="w-10 text-right text-[13px] tabular-nums text-ink-soft dark:text-white/60">{m.score.toFixed(2)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Research() {
  return (
    <section id="research" className="mx-auto max-w-[1080px] px-5 pt-24 sm:pt-32">
      <SectionHead title="Papers I've implemented." subtitle="Research by other people that I studied and then coded myself, from scratch, to learn how it works. The ideas and results belong to the original authors, credited on each project." />

      <div className="mt-10 space-y-4">
        {research.map((r, i) => (
          <Reveal key={r.title} delay={i * 60} className="grid overflow-hidden rounded-[28px] bg-canvas-alt dark:bg-[#1c1c1e] md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
            <div className="p-7 sm:p-9">
              <p className="text-[14px] font-semibold text-[#8944ab] dark:text-[#bf5af2]">My implementation of published research</p>
              <h3 className="mt-1 text-[26px] font-semibold leading-tight tracking-[-0.015em] sm:text-[30px]">{r.title}</h3>

              <figure className="mt-5 rounded-2xl bg-white p-4 ring-1 ring-inset ring-black/[0.06] dark:bg-white/[0.04] dark:ring-white/10">
                <figcaption className="text-[13px] font-medium text-ink-soft dark:text-white/55">Original research by</figcaption>
                <p className="mt-1 text-[14px] leading-relaxed">{r.paper.authors}</p>
                <p className="mt-1 text-[14px] leading-relaxed text-ink-soft dark:text-white/60">
                  <a href={r.paper.url} target="_blank" rel="noreferrer" className="italic underline decoration-black/20 underline-offset-2 hover:decoration-current dark:decoration-white/30">{r.paper.title}</a>. {r.paper.org}, {r.paper.venue}.
                </p>
              </figure>

              <p className="mt-5 text-[16px] leading-relaxed sm:text-[17px]">{r.description}</p>
              <p className="mt-5 text-[14px] font-semibold">What I implemented</p>
              <ul className="mt-2 space-y-2 text-[15px] leading-relaxed text-ink-soft dark:text-white/70">
                {r.built.map((b) => (
                  <li key={b} className="relative pl-5 before:absolute before:left-0 before:top-[0.65em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-[#8944ab]/60 dark:before:bg-[#bf5af2]/70">{b}</li>
                ))}
              </ul>
              <p className="mt-5 text-[14px] leading-relaxed text-ink-soft dark:text-white/60"><span className="font-semibold text-ink dark:text-white">How mine differs: </span>{r.differs}</p>
              <p className="mt-5 text-[13px] text-ink-soft dark:text-white/50">{r.stack.join(" / ")}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                <a href={r.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-[14px] font-medium text-white transition-transform duration-300 ease-apple active:scale-[0.97] dark:bg-white dark:text-black">
                  <GitHub width="16" height="16" /> My code and notebook
                </a>
                <a href={r.paper.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[14px] font-medium ring-1 ring-inset ring-black/15 transition-colors hover:bg-black/[0.04] dark:ring-white/20 dark:hover:bg-white/10">
                  Read the original paper <ArrowUpRight width="14" height="14" />
                </a>
              </div>
            </div>
            <div className="flex flex-col justify-center border-t border-black/[0.06] bg-white/60 p-7 dark:border-white/10 dark:bg-white/[0.03] sm:p-9 md:border-l md:border-t-0">
              {r.visual === "deit" ? <DeitDiagram /> : <NanoVlmPanel curve={r.curve} matches={r.matches} />}
              {r.note && <p className="mt-5 text-[13px] leading-relaxed text-ink-soft dark:text-white/55">{r.note}</p>}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
