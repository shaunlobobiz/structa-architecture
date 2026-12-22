import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CinematicVideo, FadeUp, RevealLines, SectionTag } from "../components/ui";
import { PRINCIPLES, V } from "../data/media";

gsap.registerPlugin(ScrollTrigger);

export function WhyUs() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const items = root.querySelectorAll(".principle-item");
    const tween = gsap.fromTo(
      items,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.1,
        scrollTrigger: { trigger: root, start: "top 65%", once: true },
      }
    );
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <section ref={rootRef} className="relative overflow-hidden bg-coal">
      {/* ambient construction film */}
      <div className="absolute inset-0 opacity-25">
        <CinematicVideo media={V.pour} className="absolute inset-0 h-full w-full" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-coal via-coal/60 to-coal" />

      <div className="relative z-10 px-5 py-24 md:px-10 md:py-36">
        <SectionTag index="05" label="Why STRUCTA" />
        <RevealLines
          as="h2"
          className="mt-8 max-w-5xl font-display text-[12vw] font-black uppercase leading-[0.92] tracking-tighter text-bone md:text-[5vw]"
          lines={[
            <>Trust is built</>,
            <>
              like a building<span className="text-bronze">.</span>
            </>,
          ]}
        />

        <div className="mt-16 grid gap-px overflow-hidden border border-bone/10 bg-bone/10 md:grid-cols-2">
          {PRINCIPLES.map((p, i) => (
            <div key={p.title} className="principle-item bg-coal/90 p-8 backdrop-blur-sm md:p-10">
              <p className="font-mono text-[11px] tracking-[0.3em] text-bronze">/ 0{i + 1}</p>
              <h3 className="mt-4 font-display text-3xl font-black uppercase tracking-tight text-bone md:text-4xl">
                {p.title}
              </h3>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-bone/65 md:text-base">{p.text}</p>
            </div>
          ))}
        </div>

        <FadeUp className="mt-10">
          <p className="max-w-2xl text-sm leading-relaxed text-bone/55">
            We don’t publish invented numbers. Instead, we publish our method:
            documented progress, open budgets and a single accountable team on every
            project — so trust is earned in the open, not claimed in a brochure.
          </p>
        </FadeUp>
      </div>
    </section>
  );
}

export function Interior() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const tween = gsap.fromTo(
      ".interior-img",
      { scale: 1.15 },
      {
        scale: 1,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: true },
      }
    );
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <section ref={rootRef} className="relative bg-bone text-ink">
      <div className="grid lg:grid-cols-2">
        <div className="relative h-[55svh] min-h-[360px] overflow-hidden lg:h-auto lg:min-h-[640px]">
          <div className="interior-img absolute inset-0">
            <CinematicVideo media={V.interior} className="absolute inset-0 h-full w-full" parallax={false} />
          </div>
          <p className="absolute bottom-5 left-5 z-10 font-mono text-[10px] uppercase tracking-[0.3em] text-bone/70">
            Interior film · {V.interior.credit}
          </p>
        </div>

        <div className="flex flex-col justify-center px-5 py-20 md:px-12 md:py-28">
          <SectionTag index="06" label="Interior design — secondary" dark />
          <RevealLines
            as="h2"
            className="mt-8 font-display text-[11vw] font-black uppercase leading-[0.92] tracking-tighter md:text-[3.8vw]"
            lines={[
              <>Interiors,</>,
              <>
                <span className="font-serif font-normal normal-case italic tracking-normal text-bronze">quietly.</span>
              </>,
            ]}
          />
          <FadeUp className="mt-6">
            <p className="max-w-md text-base leading-relaxed text-ink/70">
              Interior design is our secondary discipline — an extension of the
              architecture, not a separate product. Materials, light and furniture
              are composed with the same restraint as the building itself.
            </p>
          </FadeUp>
          <FadeUp delay={0.1} className="mt-8">
            <ul className="space-y-3 border-t border-ink/10 pt-6">
              {["Space planning & material palettes", "Bespoke joinery & furniture curation", "Lighting design & art placement"].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-ink/70">
                  <span className="h-1.5 w-1.5 rotate-45 bg-bronze" />
                  {item}
                </li>
              ))}
            </ul>
          </FadeUp>
          <FadeUp delay={0.2} className="mt-10">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/40">
              Architecture & construction remain the primary focus
            </p>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
