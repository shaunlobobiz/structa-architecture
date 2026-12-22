import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, X } from "lucide-react";
import { CinematicVideo, FadeUp, SectionTag } from "../components/ui";
import { PROJECTS, type MediaAsset } from "../data/media";

gsap.registerPlugin(ScrollTrigger);

export function Projects() {
  const [active, setActive] = useState<(typeof PROJECTS)[number] | null>(null);
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const panels = root.querySelectorAll(".project-panel");
    panels.forEach((panel, i) => {
      if (i === 0) return;
      gsap.fromTo(
        panel,
        { clipPath: "inset(12% 6% 12% 6%)", scale: 0.96 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          scale: 1,
          ease: "none",
          scrollTrigger: { trigger: panel, start: "top bottom", end: "top top+=80", scrub: true },
        }
      );
    });
    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if ((t.trigger as HTMLElement)?.classList?.contains("project-panel")) t.kill();
      });
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = active ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [active]);

  return (
    <section id="projects" ref={rootRef} className="relative bg-ink">
      <div className="px-5 pb-14 pt-24 md:px-10 md:pt-36">
        <SectionTag index="02" label="Selected works" />
        <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 className="font-display text-[13vw] font-black uppercase leading-[0.9] tracking-tighter text-bone md:text-[6vw]">
            The <span className="font-serif font-normal normal-case italic tracking-normal text-bronze">works.</span>
          </h2>
          <FadeUp>
            <p className="max-w-sm text-sm leading-relaxed text-bone/60">
              Four films. Four buildings. Each one designed, engineered and built by
              STRUCTA — scroll through them like scenes.
            </p>
          </FadeUp>
        </div>
      </div>

      <div className="flex flex-col gap-4 px-3 md:gap-6 md:px-6">
        {PROJECTS.map((project, i) => (
          <article
            key={project.id}
            className="project-panel group relative h-[88svh] min-h-[520px] overflow-hidden bg-coal"
            data-hover
            onClick={() => setActive(project)}
          >
            <CinematicVideo media={project.media} className="absolute inset-0 h-full w-full" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/30 transition-opacity duration-500 group-hover:opacity-80" />

            {/* index */}
            <div className="absolute left-5 top-5 z-10 font-mono text-[11px] tracking-[0.3em] text-bone/70 md:left-8 md:top-8">
              / {project.id} — {project.year}
            </div>
            <div className="absolute right-5 top-5 z-10 hidden font-mono text-[11px] uppercase tracking-[0.3em] text-bone/70 md:right-8 md:top-8 md:block">
              {project.category}
            </div>

            {/* bottom content */}
            <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col gap-4 p-5 md:flex-row md:items-end md:justify-between md:p-8">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-bronze">{project.location}</p>
                <h3 className="mt-2 font-display text-5xl font-black uppercase leading-none tracking-tighter text-bone md:text-7xl">
                  {project.name}
                </h3>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-bone/75 md:text-base">
                  {project.description}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-3">
                <span className="hidden font-mono text-[11px] uppercase tracking-[0.25em] text-bone/60 md:block">
                  View project
                </span>
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-bone/40 transition-all duration-300 group-hover:rotate-45 group-hover:border-bronze group-hover:bg-bronze group-hover:text-ink">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </div>
            </div>

            {/* progress hint */}
            <div className="absolute bottom-0 left-0 z-10 h-[3px] bg-bronze" style={{ width: `${((i + 1) / PROJECTS.length) * 100}%` }} />
          </article>
        ))}
      </div>

      {/* detail overlay */}
      {active && (
        <div className="fixed inset-0 z-[100] flex items-end justify-center bg-black/70 backdrop-blur-sm md:items-center" onClick={() => setActive(null)}>
          <div
            className="max-h-[88svh] w-full max-w-3xl overflow-y-auto bg-bone p-6 text-ink md:p-10"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={`${active.name} details`}
          >
            <div className="flex items-start justify-between gap-6">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-ink/50">
                  {active.category} — {active.location} — {active.year}
                </p>
                <h3 className="mt-2 font-display text-4xl font-black uppercase leading-none tracking-tighter md:text-5xl">
                  {active.name}
                </h3>
              </div>
              <button
                onClick={() => setActive(null)}
                className="flex h-10 w-10 shrink-0 items-center justify-center border border-ink/20 transition-colors hover:bg-ink hover:text-bone"
                aria-label="Close project details"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <ProjectFilm media={active.media} />

            <p className="mt-6 text-base leading-relaxed text-ink/75">{active.description}</p>

            <div className="mt-8 border-t border-ink/10 pt-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/50">Scope of works</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {active.scope.map((s) => (
                  <span key={s} className="border border-ink/20 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.15em]">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                setActive(null);
                document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="mt-8 flex items-center justify-between bg-ink px-5 py-4 font-mono text-[12px] uppercase tracking-[0.2em] text-bone transition-colors hover:bg-bronze hover:text-ink"
            >
              Start a similar project
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      )}
    </section>
  );
}

function ProjectFilm({ media }: { media: MediaAsset }) {
  return (
    <div className="relative mt-6 h-64 overflow-hidden md:h-80">
      <CinematicVideo media={media} className="absolute inset-0 h-full w-full" parallax={false} />
      <p className="absolute bottom-3 left-3 font-mono text-[10px] uppercase tracking-[0.25em] text-bone/70">
        Film · {media.credit}
      </p>
    </div>
  );
}
