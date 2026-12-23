import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CinematicVideo, SectionTag } from "../components/ui";
import { PROCESS } from "../data/media";

gsap.registerPlugin(ScrollTrigger);

export function Process() {
  const rootRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    if (!root || !track) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px)", () => {
      const tween = gsap.to(track, {
        x: () => -(track.scrollWidth - window.innerWidth),
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: () => `+=${track.scrollWidth - window.innerWidth}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressRef.current) progressRef.current.style.transform = `scaleX(${self.progress})`;
          },
        },
      });
      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
        gsap.set(track, { x: 0 });
      };
    });

    // mobile: vertical stack reveal
    mm.add("(max-width: 767px)", () => {
      const cards = track.querySelectorAll(".process-card");
      const tween = gsap.fromTo(
        cards,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: { trigger: track, start: "top 75%", once: true },
        }
      );
      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section id="process" ref={rootRef} className="relative overflow-hidden bg-ink">
      <div className="px-5 pt-24 md:px-10 md:pt-32">
        <SectionTag index="04" label="Our process" />
        <h2 className="mt-8 font-display text-[13vw] font-black uppercase leading-[0.9] tracking-tighter text-bone md:text-[5.5vw]">
          Five scenes<span className="text-bronze">,</span> one building<span className="text-bronze">.</span>
        </h2>
      </div>

      {/* track */}
      <div className="mt-12 md:mt-16">
        <div
          ref={trackRef}
          className="flex flex-col gap-4 px-3 pb-24 md:h-[72vh] md:w-max md:flex-row md:items-stretch md:gap-6 md:px-10 md:pb-0"
        >
          {PROCESS.map((step, i) => (
            <article
              key={step.id}
              className="process-card group relative h-[70svh] min-h-[420px] overflow-hidden bg-coal md:h-full md:w-[38vw] md:min-w-[420px]"
            >
              <CinematicVideo media={step.media} className="absolute inset-0 h-full w-full" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/40" />
              <div className="absolute left-5 top-5 font-mono text-[11px] tracking-[0.3em] text-bone/70 md:left-7 md:top-7">
                STEP / {step.id}
              </div>
              <div className="absolute inset-x-0 bottom-0 p-5 md:p-7">
                <h3 className="font-display text-[clamp(1.9rem,9vw,3rem)] font-black uppercase leading-none tracking-tighter text-bone md:text-6xl">
                  {step.title}
                </h3>
                <p className="mt-3 max-w-md text-[15px] leading-relaxed text-bone/75 md:text-sm">{step.description}</p>
                <div className="mt-5 h-[3px] w-full bg-bone/15">
                  <div className="h-full bg-bronze" style={{ width: `${((i + 1) / PROCESS.length) * 100}%` }} />
                </div>
              </div>
            </article>
          ))}

          {/* end card */}
          <div className="flex h-[40svh] min-h-[280px] flex-col items-start justify-center bg-bone p-8 text-ink md:h-full md:w-[30vw] md:min-w-[360px]">
            <p className="font-serif text-3xl italic leading-tight md:text-4xl">
              “From first sketch to final key — one team, one film.”
            </p>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="mt-8 inline-flex min-h-[44px] items-center border border-ink px-6 py-3 font-mono text-[11px] uppercase tracking-[0.25em] transition-colors hover:bg-ink hover:text-bone"
            >
              Begin step 01
            </a>
          </div>
        </div>
      </div>

      {/* progress (desktop) */}
      <div className="hidden px-10 pb-10 md:block">
        <div className="h-px w-full bg-bone/15">
          <div ref={progressRef} className="h-full origin-left scale-x-0 bg-bronze" />
        </div>
        <div className="mt-3 flex justify-between font-mono text-[10px] uppercase tracking-[0.3em] text-bone/40">
          <span>Concept</span>
          <span>Delivery</span>
        </div>
      </div>
    </section>
  );
}
