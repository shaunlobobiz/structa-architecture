import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Check, Mail, MessageCircle, Send } from "lucide-react";
import { CinematicVideo, FadeUp, Magnetic, RevealLines, SectionTag } from "../components/ui";
import { V } from "../data/media";

gsap.registerPlugin(ScrollTrigger);

const WHATSAPP_NUMBER = "15550102030";
const EMAIL = "hello@structa.studio";

export function Contact() {
  const rootRef = useRef<HTMLElement>(null);
  const [form, setForm] = useState({ name: "", email: "", type: "Private Residence", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const tween = gsap.to(".contact-bg", {
      yPercent: 12,
      ease: "none",
      scrollTrigger: { trigger: root, start: "top bottom", end: "bottom bottom", scrub: true },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (form.name.trim().length < 2) errs.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "Please enter a valid email.";
    if (form.message.trim().length < 10) errs.message = "Tell us a little more about your project (10+ characters).";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSent(true);
  };

  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hello STRUCTA — I'd like to start a project. (${form.type}) ${form.message || "Please contact me."}`
  )}`;

  return (
    <section id="contact" ref={rootRef} className="grain relative overflow-hidden bg-ink">
      {/* final film */}
      <div className="contact-bg absolute inset-0 -top-[12%] h-[124%] opacity-60">
        <CinematicVideo media={V.final} className="absolute inset-0 h-full w-full" parallax={false} />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/55 to-ink" />

      <div className="relative z-10 px-5 pb-16 pt-28 md:px-10 md:pt-40">
        <SectionTag index="07" label="Start a project" />

        <RevealLines
          as="h2"
          className="mt-8 font-display text-[11vw] font-black uppercase leading-[0.9] tracking-tighter text-bone md:text-[7vw]"
          lines={[
            <>Let’s build</>,
            <>
              something <span className="font-serif font-normal normal-case italic tracking-normal text-bronze">extraordinary.</span>
            </>,
          ]}
        />

        <div className="mt-14 grid gap-12 lg:grid-cols-12">
          {/* form */}
          <div className="lg:col-span-7">
            {sent ? (
              <FadeUp className="border border-bronze/40 bg-ink/60 p-8 backdrop-blur-md md:p-10">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-bronze text-ink">
                  <Check className="h-5 w-5" />
                </span>
                <h3 className="mt-6 font-display text-3xl font-black uppercase tracking-tight text-bone">
                  Brief received, {form.name.split(" ")[0]}.
                </h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-bone/70">
                  Thank you. A STRUCTA partner will reply to {form.email} within one
                  working day. Prefer to talk now? Continue on WhatsApp or email —
                  your brief is already composed.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 bg-bronze px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.2em] text-ink transition-colors hover:bg-bone"
                  >
                    <MessageCircle className="h-4 w-4" /> Continue on WhatsApp
                  </a>
                  <a
                    href={`mailto:${EMAIL}?subject=${encodeURIComponent(`New project enquiry — ${form.type}`)}&body=${encodeURIComponent(
                      `${form.message}\n\nName: ${form.name}\nEmail: ${form.email}`
                    )}`}
                    className="flex items-center justify-center gap-2 border border-bone/30 px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.2em] text-bone transition-colors hover:border-bronze hover:text-bronze"
                  >
                    <Mail className="h-4 w-4" /> Send via email
                  </a>
                </div>
                <button
                  onClick={() => {
                    setSent(false);
                    setForm({ name: "", email: "", type: "Private Residence", message: "" });
                  }}
                  className="mt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-bone/50 underline underline-offset-4 hover:text-bone"
                >
                  Write another brief
                </button>
              </FadeUp>
            ) : (
              <form onSubmit={submit} noValidate className="border border-bone/15 bg-ink/60 p-5 backdrop-blur-md sm:p-8 md:p-10">
                <div className="grid gap-6 md:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="font-mono text-[10px] uppercase tracking-[0.3em] text-bone/60">
                      Your name *
                    </label>
                    <input
                      id="name"
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Alexandra Reyes"
                      className={`field mt-2 w-full border border-bone/20 bg-transparent px-4 py-3.5 text-base text-bone placeholder:text-bone/30 ${errors.name ? "field-error" : ""}`}
                    />
                    {errors.name && <p className="mt-2 text-xs text-red-400">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="email" className="font-mono text-[10px] uppercase tracking-[0.3em] text-bone/60">
                      Email *
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@company.com"
                      className={`field mt-2 w-full border border-bone/20 bg-transparent px-4 py-3.5 text-base text-bone placeholder:text-bone/30 ${errors.email ? "field-error" : ""}`}
                    />
                    {errors.email && <p className="mt-2 text-xs text-red-400">{errors.email}</p>}
                  </div>
                </div>

                <div className="mt-6">
                  <label htmlFor="type" className="font-mono text-[10px] uppercase tracking-[0.3em] text-bone/60">
                    Project type
                  </label>
                  <select
                    id="type"
                    value={form.type}
                    onChange={(e) => setForm({ ...form, type: e.target.value })}
                    className="field mt-2 w-full appearance-none border border-bone/20 bg-transparent px-4 py-3.5 text-base text-bone [&>option]:bg-ink"
                  >
                    {["Private Residence", "Commercial Development", "Structural Engineering", "Interior Design", "Other"].map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </div>

                <div className="mt-6">
                  <label htmlFor="message" className="font-mono text-[10px] uppercase tracking-[0.3em] text-bone/60">
                    About your project *
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Location, scale, timeline — anything that helps us picture the building."
                    className={`field mt-2 w-full resize-none border border-bone/20 bg-transparent px-4 py-3.5 text-base text-bone placeholder:text-bone/30 ${errors.message ? "field-error" : ""}`}
                  />
                  {errors.message && <p className="mt-2 text-xs text-red-400">{errors.message}</p>}
                </div>

                <Magnetic strength={0.15}>
                  <button
                    type="submit"
                    className="group mt-8 flex min-h-[52px] w-full items-center justify-between gap-3 bg-bronze px-4 font-mono text-[11px] uppercase tracking-[0.12em] text-ink transition-colors hover:bg-bone sm:px-5 md:w-auto md:min-w-[280px] md:gap-4 md:px-6 md:text-[12px] md:tracking-[0.25em]"
                  >
                    <span>Request a consultation</span>
                    <Send className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </button>
                </Magnetic>
                <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-bone/40">
                  Frontend only — your brief composes an email / WhatsApp message. No data is stored.
                </p>
              </form>
            )}
          </div>

          {/* direct contact */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <FadeUp>
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-bone/50">Direct lines</p>
            </FadeUp>
            <FadeUp delay={0.05}>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between gap-3 border border-bone/20 bg-ink/60 p-5 backdrop-blur-md transition-colors hover:border-bronze md:p-6"
              >
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-bone/50">WhatsApp</p>
                  <p className="mt-2 font-display text-xl font-black tracking-tight text-bone md:text-2xl">+1 (555) 010-2030</p>
                </div>
                <MessageCircle className="h-6 w-6 shrink-0 text-bronze transition-transform group-hover:scale-110" />
              </a>
            </FadeUp>
            <FadeUp delay={0.1}>
              <a
                href={`mailto:${EMAIL}`}
                className="group flex items-center justify-between gap-3 border border-bone/20 bg-ink/60 p-5 backdrop-blur-md transition-colors hover:border-bronze md:p-6"
              >
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-bone/50">Email</p>
                  <p className="mt-2 break-words font-display text-xl font-black tracking-tight text-bone md:text-2xl">{EMAIL}</p>
                </div>
                <Mail className="h-6 w-6 shrink-0 text-bronze transition-transform group-hover:scale-110" />
              </a>
            </FadeUp>
            <FadeUp delay={0.15}>
              <div className="border border-bone/20 bg-ink/60 p-6 backdrop-blur-md">
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-bone/50">Studio</p>
                <p className="mt-2 text-sm leading-relaxed text-bone/70">
                  By appointment. Site visits and consultations across the region —
                  tell us where your land is, and we’ll come to it.
                </p>
              </div>
            </FadeUp>
            <FadeUp delay={0.2}>
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="group inline-flex min-h-[44px] items-center gap-2 font-mono text-[11px] uppercase tracking-[0.25em] text-bone/60 transition-colors hover:text-bronze"
              >
                Revisit the works
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
              </a>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-bone/10 bg-ink px-5 py-10 md:px-10">
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-4xl font-black tracking-tight text-bone md:text-5xl">
            STRUCTA<span className="text-bronze">®</span>
          </p>
          <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.3em] text-bone/50">
            Architecture · Engineering · Construction
          </p>
        </div>
        <div className="flex flex-col gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-bone/40 md:items-end">
          <p>© {new Date().getFullYear()} STRUCTA Studio. All rights reserved.</p>
          <p>Film footage via Pexels — licensed for free use.</p>
          <p>Built to last.</p>
        </div>
      </div>
    </footer>
  );
}
