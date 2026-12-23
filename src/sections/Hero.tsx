import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown } from "lucide-react";
import { CinematicVideo } from "../components/ui";
import { V } from "../data/media";

gsap.registerPlugin(ScrollTrigger);

export function Hero({ started }: { started: boolean }) {
  const rootRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!started) return;
    const spans = titleRef.current?.querySelectorAll(".hero-span");
    if (spans?.length) {
      gsap.fromTo(
        spans,
        { yPercent: 115 },
        { yPercent: 0, duration: 1.3, ease: "power4.out", stagger: 0.14, delay: 0.15 }
      );
    }
    gsap.fromTo(
      ".hero-fade",
      { y: 24, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out", stagger: 0.1, delay: 0.7 }
    );
  }, [started]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const tween = gsap.to(".hero-content", {
      yPercent: -18,
      opacity: 0.15,
      ease: "none",
      scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <section id="home" ref={rootRef} className="grain relative h-[100svh] min-h-[620px] overflow-hidden bg-ink">
      <CinematicVideo media={V.hero} eager className="absolute inset-0 h-full w-full" />

      <div className="hero-content relative z-10 flex h-full flex-col justify-end px-5 pb-24 md:px-10 md:pb-16" style={{ paddingBottom: "max(96px, calc(64px + env(safe-area-inset-bottom)))" }}>
        <div className="hero-fade mb-5 flex items-center gap-3 md:mb-6 md:gap-4">
          <span className="h-px w-8 shrink-0 bg-bronze md:w-12" />
          <span className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.24em] text-bone/80 md:text-[11px] md:tracking-[0.35em]">
            Architecture · Engineering · Construction
          </span>
        </div>

        <div ref={titleRef} className="font-display font-black uppercase leading-[0.88] tracking-tighter text-bone">
          <span className="mask-line">
            <span className="hero-span text-[15vw] md:text-[11vw] lg:text-[9.5vw]">We build</span>
          </span>
          <span className="mask-line">
            <span className="hero-span text-[15vw] md:text-[11vw] lg:text-[9.5vw]">
              beyond <span className="font-serif font-normal normal-case italic tracking-normal text-bronze">expectations.</span>
            </span>
          </span>
        </div>

        <div className="mt-6 flex flex-col gap-5 md:mt-8 md:flex-row md:items-end md:justify-between md:gap-6">
          <p className="hero-fade max-w-md text-[15px] leading-relaxed text-bone/80 md:text-lg">
            Architecture. Engineering. Construction. Built to last.
            <span className="mt-2 block text-[13px] leading-relaxed text-bone/60 md:text-sm">
              A cinematic studio for buildings that outlive trends — and expectations.
            </span>
          </p>
          <div className="hero-fade flex items-center gap-6">
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.3em] text-bone/50 md:block">
              Scroll to enter the film
            </span>
            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-bone/40" aria-hidden="true">
              <ArrowDown className="animate-cue h-4 w-4 text-bone" />
            </span>
          </div>
        </div>
      </div>

      {/* side meta */}
      <div className="hero-fade absolute right-5 top-1/2 z-10 hidden -translate-y-1/2 rotate-90 font-mono text-[10px] uppercase tracking-[0.4em] text-bone/50 lg:block">
        Est. MMXXIV — Built to last
      </div>
      <div className="hero-fade absolute bottom-5 right-5 left-5 z-10 font-mono text-[10px] uppercase tracking-[0.22em] text-bone/40 md:left-10 md:right-auto md:tracking-[0.3em]">
        Footage · Pexels — {V.hero.credit}
      </div>
    </section>
  );
}
