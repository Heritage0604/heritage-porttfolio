import { useState } from "react";
import emailjs from "@emailjs/browser";
import { profile } from "../data";
import Reveal from "./Reveal";
import { Mail, GitHub, LinkedIn, Download, Check } from "./Icons";

// EmailJS keys (the ones from your previous site). You can override them in a .env file.
const EMAILJS = {
  service: import.meta.env.VITE_EMAILJS_SERVICE_ID || "service_81pra1l",
  template: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "template_2q9wo43",
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "gI_D8y3wSgSCoQ4qS",
};

const field =
  "w-full rounded-2xl bg-white px-4 py-3.5 text-[17px] text-ink placeholder:text-ink-soft/70 ring-1 ring-inset ring-black/10 outline-none transition-shadow duration-300 focus:ring-2 focus:ring-accent dark:bg-[#2c2c2e] dark:text-white dark:ring-white/10 dark:placeholder:text-white/40";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await emailjs.send(
        EMAILJS.service,
        EMAILJS.template,
        {
          from_name: form.name,
          to_name: profile.name,
          from_email: form.email,
          reply_to: form.email,
          to_email: profile.email,
          message: form.message,
        },
        { publicKey: EMAILJS.publicKey }
      );
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="mx-auto max-w-[1080px] px-5 py-24 sm:py-32">
      <div className="grid gap-12 md:grid-cols-[1fr_1.15fr] md:gap-16">
        <div>
          <Reveal as="h2" className="text-[40px] font-semibold leading-[1.05] tracking-[-0.025em] sm:text-[56px]">
            Let's work together.
          </Reveal>
          <Reveal as="p" delay={80} className="mt-5 max-w-[38ch] text-[18px] leading-relaxed text-ink-soft dark:text-white/65 sm:text-[19px]">
            Have a role, project or idea in embedded systems, robotics or edge AI? Send me a message and I'll reply within a couple of days.
          </Reveal>

          <Reveal delay={160} as="ul" className="mt-8 space-y-1 text-[17px]">
            <li>
              <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-3 py-2 text-accent dark:text-accent-dark hover:underline">
                <Mail /> {profile.email}
              </a>
            </li>
            <li>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 py-2 hover:underline">
                <LinkedIn /> LinkedIn
              </a>
            </li>
            <li>
              <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 py-2 hover:underline">
                <GitHub /> GitHub
              </a>
            </li>
            <li>
              <a href={profile.cv} download className="inline-flex items-center gap-3 py-2 hover:underline">
                <Download /> Download my CV (PDF)
              </a>
            </li>
          </Reveal>
        </div>

        <Reveal delay={120} className="rounded-[32px] bg-canvas-alt p-6 dark:bg-[#1c1c1e] sm:p-9">
          {status === "sent" ? (
            <div className="flex min-h-[420px] flex-col items-center justify-center text-center" role="status">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-[#30d158] text-white rise">
                <Check width="26" height="26" />
              </span>
              <p className="mt-5 text-[24px] font-semibold tracking-[-0.01em]">Message sent</p>
              <p className="mt-2 max-w-[30ch] text-[17px] text-ink-soft dark:text-white/60">Thanks for reaching out. I'll reply to the email address you gave.</p>
              <button type="button" onClick={() => setStatus("idle")} className="mt-6 text-[17px] font-medium text-accent dark:text-accent-dark hover:underline">
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-4">
              <label className="block">
                <span className="mb-2 block text-[15px] font-medium">Name</span>
                <input name="name" required autoComplete="name" value={form.name} onChange={update} placeholder="Your name" className={field} />
              </label>
              <label className="block">
                <span className="mb-2 block text-[15px] font-medium">Email</span>
                <input name="email" type="email" required autoComplete="email" value={form.email} onChange={update} placeholder="you@company.com" className={field} />
              </label>
              <label className="block">
                <span className="mb-2 block text-[15px] font-medium">Message</span>
                <textarea name="message" required rows={6} value={form.message} onChange={update} placeholder="Tell me about the role or project" className={`${field} resize-none`} />
              </label>

              {status === "error" && (
                <p className="rounded-2xl bg-[#ff3b30]/10 px-4 py-3 text-[15px] text-[#d70015] dark:text-[#ff6961]" role="alert">
                  The message didn't send. Check your connection and try again, or email me directly at {profile.email}.
                </p>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full rounded-full bg-accent py-3.5 text-[17px] font-medium text-white transition-[background-color,transform,opacity] duration-300 ease-apple hover:bg-accent-hover active:scale-[0.98] disabled:opacity-60"
              >
                {status === "sending" ? "Sending…" : "Send message"}
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
