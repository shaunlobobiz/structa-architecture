import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CinematicVideo, FadeUp, RevealLines, SectionTag } from "../components/ui";
import { V } from "../data/media";

gsap.registerPlugin(ScrollTrigger);

const MARQUEE = ["Architecture", "Engineering", "Construction", "Built to last", "Precision", "Structure"];

export function Intro() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const tween = gsap.to(".intro-big", {
      xPercent: -12,
      ease: "none",
      scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: true },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <section id="about" ref={rootRef} className="relative overflow-hidden bg-ink">
      {/* marquee */}
      <div className="overflow-hidden border-y border-bone/10 py-4">
        <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
          {[...MARQUEE, ...MARQUEE].map((word, i) => (
            <span key={i} className="flex items-center gap-8 font-display text-sm font-bold uppercase tracking-[0.25em] text-bone/50">
              {word}
              <span className="h-1.5 w-1.5 rotate-45 bg-bronze" />
            </span>
          ))}
        </div>
      </div>

      <div className="relative px-5 py-24 md:px-10 md:py-36">
        <SectionTag index="01" label="Who we are" />

        <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-8">
            <RevealLines
              as="h2"
              className="font-display text-[13vw] font-black uppercase leading-[0.9] tracking-tighter text-bone md:text-[7.5vw]"
              lines={[
                <>Vision into</>,
                <>
                  <span className="text-stroke">structure.</span>
                </>,
              ]}
            />
          </div>
          <div className="flex flex-col justify-end gap-6 lg:col-span-4">
            <FadeUp>
              <p className="text-base leading-relaxed text-bone/75 md:text-lg">
                STRUCTA is an architecture and construction studio operating as one
                accountable team. We design, engineer and build — so the idea on paper
                and the building on the ground are the same thing.
              </p>
            </FadeUp>
            <FadeUp delay={0.1}>
              <p className="text-sm leading-relaxed text-bone/55">
                From private residences to commercial landmarks, every project is
                treated as a single work: concept, structure, envelope and finish
                resolved together, built by our own hands, delivered without compromise.
              </p>
            </FadeUp>
            <FadeUp delay={0.2}>
              <div className="grid grid-cols-3 gap-4 border-t border-bone/10 pt-6 sm:gap-10">
                <div>
                  <p className="font-display text-3xl font-black text-bone">01</p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.25em] text-bone/50">Team, one contract</p>
                </div>
                <div>
                  <p className="font-display text-3xl font-black text-bone">100%</p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.25em] text-bone/50">Design to delivery</p>
                </div>
                <div>
                  <p className="font-display text-3xl font-black text-bone">50<span className="text-bronze">+</span></p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.25em] text-bone/50">Years, built to last</p>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </div>

      {/* full-bleed film strip */}
      <div className="relative h-[62svh] min-h-[380px] overflow-hidden">
        <div className="intro-big absolute inset-y-0 left-0 w-[115%]">
          <CinematicVideo media={V.intro} className="absolute inset-0 h-full w-full" />
        </div>
        <div className="absolute bottom-6 left-5 right-5 z-10 md:left-10 md:right-10">
          <p className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.24em] text-bone/70 md:tracking-[0.3em]">
            Scene 02 — The city, from above · {V.intro.credit}
          </p>
        </div>
      </div>
    </section>
  );
}
