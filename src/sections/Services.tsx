import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { CinematicVideo, FadeUp, SectionTag } from "../components/ui";
import { SERVICES } from "../data/media";

gsap.registerPlugin(ScrollTrigger);

export function Services() {
  const [hovered, setHovered] = useState<number | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const rows = root.querySelectorAll(".service-row");
    gsap.fromTo(
      rows,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: { trigger: root, start: "top 70%", once: true },
      }
    );
    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if ((t.trigger as HTMLElement) === root) t.kill();
      });
    };
  }, []);

  useEffect(() => {
    const preview = previewRef.current;
    if (!preview) return;
    if (hovered === null) {
      gsap.to(preview, { opacity: 0, scale: 0.92, duration: 0.3, ease: "power2.out" });
    } else {
      gsap.to(preview, { opacity: 1, scale: 1, duration: 0.4, ease: "power3.out" });
    }
  }, [hovered]);

  useEffect(() => {
    const preview = previewRef.current;
    if (!preview || window.matchMedia("(pointer: coarse)").matches) return;
    const xTo = gsap.quickTo(preview, "x", { duration: 0.5, ease: "power3" });
    const yTo = gsap.quickTo(preview, "y", { duration: 0.5, ease: "power3" });
    const move = (e: MouseEvent) => {
      xTo(e.clientX - 160);
      yTo(e.clientY - 110);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <section id="services" ref={rootRef} className="relative bg-bone text-ink">
      <div className="px-5 py-24 md:px-10 md:py-36">
        <SectionTag index="03" label="What we do" dark />
        <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 className="font-display text-[11.5vw] font-black uppercase leading-[0.9] tracking-tighter md:text-[6vw]">
            Capabilities<span className="text-bronze">.</span>
          </h2>
          <FadeUp>
            <p className="max-w-sm text-sm leading-relaxed text-ink/60">
              Architecture and construction lead. Interior design follows — quietly,
              as a secondary discipline within the same studio.
            </p>
          </FadeUp>
        </div>

        <div className="mt-14 border-t border-ink/10">
          {SERVICES.map((service, i) => (
            <div
              key={service.id}
              className="service-row group relative border-b border-ink/10"
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              data-hover
            >
              <div className="grid gap-2 py-7 md:grid-cols-12 md:items-center md:gap-6 md:py-9">
                <span className="font-mono text-[11px] tracking-[0.3em] text-ink/40 md:col-span-1">({service.id})</span>
                <h3 className="font-display text-3xl font-black uppercase leading-none tracking-tight transition-all duration-300 group-hover:translate-x-2 md:col-span-5 md:text-5xl">
                  {service.title}
                </h3>
                <p className="max-w-md text-sm leading-relaxed text-ink/60 md:col-span-4">{service.description}</p>
                <div className="flex items-center gap-4 md:col-span-2 md:justify-end">
                  <span
                    className={`font-mono text-[10px] uppercase tracking-[0.25em] ${
                      service.tag === "Secondary" ? "text-ink/40" : "text-bronze"
                    }`}
                  >
                    {service.tag}
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-ink/30 transition-all duration-300 group-hover:rotate-45 group-hover:text-bronze" />
                </div>
              </div>
              {/* mobile inline preview */}
              <div className="relative mb-6 h-44 overflow-hidden md:hidden">
                <CinematicVideo media={service.media} className="absolute inset-0 h-full w-full" parallax={false} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* floating desktop preview — single film, swapped per row */}
      <div
        ref={previewRef}
        className="pointer-events-none fixed left-0 top-0 z-40 hidden h-[220px] w-[320px] overflow-hidden opacity-0 shadow-2xl md:block"
        aria-hidden
      >
        {hovered !== null && (
          <CinematicVideo
            key={SERVICES[hovered].id}
            media={SERVICES[hovered].media}
            className="absolute inset-0 h-full w-full"
            parallax={false}
          />
        )}
      </div>
    </section>
  );
}
