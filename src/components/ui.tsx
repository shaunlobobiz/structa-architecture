import { useEffect, useRef, useState, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { MediaAsset } from "../data/media";

gsap.registerPlugin(ScrollTrigger);

/* ---------- Cinematic video with poster fallback + visibility-aware playback ---------- */
export function CinematicVideo({
  media,
  className = "",
  parallax = true,
  eager = false,
}: {
  media: MediaAsset;
  className?: string;
  parallax?: boolean;
  eager?: boolean;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    const wrap = wrapRef.current;
    if (!video || !wrap) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.05 }
    );
    io.observe(wrap);

    let tween: gsap.core.Tween | undefined;
    if (parallax) {
      tween = gsap.fromTo(
        video,
        { yPercent: -8, scale: 1.18 },
        {
          yPercent: 8,
          scale: 1.18,
          ease: "none",
          scrollTrigger: { trigger: wrap, start: "top bottom", end: "bottom top", scrub: true },
        }
      );
    }
    return () => {
      io.disconnect();
      tween?.scrollTrigger?.kill();
      tween?.kill();
    };
  }, [parallax]);

  return (
    <div ref={wrapRef} className={`overflow-hidden ${className}`}>
      {/* poster / fallback */}
      <img
        src={media.poster}
        alt=""
        aria-hidden
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${loaded && !failed ? "opacity-0" : "opacity-100"}`}
        loading={eager ? "eager" : "lazy"}
      />
      {!failed && (
        <video
          ref={videoRef}
          className={`video-grade absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${loaded ? "opacity-100" : "opacity-0"}`}
          src={media.src}
          poster={media.poster}
          autoPlay
          muted
          loop
          playsInline
          disablePictureInPicture
          preload={eager ? "auto" : "metadata"}
          onLoadedData={() => setLoaded(true)}
          onCanPlay={(e) => {
            setLoaded(true);
            e.currentTarget.play().catch(() => {});
          }}
          onError={() => setFailed(true)}
          aria-hidden
        />
      )}
      {/* cinematic vignette */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/35" />
    </div>
  );
}

/* ---------- Split-line text reveal ---------- */
export function RevealLines({
  lines,
  className = "",
  lineClassName = "",
  delay = 0,
  stagger = 0.12,
  as: Tag = "div",
}: {
  lines: ReactNode[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  stagger?: number;
  as?: "div" | "h1" | "h2" | "h3" | "p";
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const spans = el.querySelectorAll(".reveal-span");
    gsap.set(spans, { yPercent: 115 });
    const tween = gsap.to(spans, {
      yPercent: 0,
      duration: 1.15,
      ease: "power4.out",
      stagger,
      delay,
      scrollTrigger: { trigger: el, start: "top 88%", once: true },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [delay, stagger]);

  return (
    <Tag ref={ref as never} className={className}>
      {lines.map((line, i) => (
        <span key={i} className={`mask-line ${lineClassName}`}>
          <span className="reveal-span">{line}</span>
        </span>
      ))}
    </Tag>
  );
}

/* ---------- Fade-up reveal ---------- */
export function FadeUp({
  children,
  className = "",
  delay = 0,
  y = 36,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    gsap.set(el, { y, opacity: 0 });
    const tween = gsap.to(el, {
      y: 0,
      opacity: 1,
      duration: 1,
      ease: "power3.out",
      delay,
      scrollTrigger: { trigger: el, start: "top 90%", once: true },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [delay, y]);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/* ---------- Section label ---------- */
export function SectionTag({ index, label, dark = false }: { index: string; label: string; dark?: boolean }) {
  return (
    <FadeUp className="flex items-center gap-4">
      <span className={`font-mono text-[11px] tracking-[0.3em] ${dark ? "text-ink/60" : "text-bone/60"}`}>
        ({index})
      </span>
      <span className={`h-px w-10 ${dark ? "bg-ink/30" : "bg-bone/30"}`} />
      <span className={`font-mono text-[11px] uppercase tracking-[0.3em] ${dark ? "text-ink/60" : "text-bone/60"}`}>
        {label}
      </span>
    </FadeUp>
  );
}

/* ---------- Magnetic wrapper (desktop) ---------- */
export function Magnetic({ children, strength = 0.35 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(pointer: coarse)").matches) return;
    const xTo = gsap.quickTo(el, "x", { duration: 0.4, ease: "power3" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.4, ease: "power3" });
    const move = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * strength);
      yTo((e.clientY - (r.top + r.height / 2)) * strength);
    };
    const leave = () => {
      xTo(0);
      yTo(0);
    };
    el.addEventListener("mousemove", move);
    el.addEventListener("mouseleave", leave);
    return () => {
      el.removeEventListener("mousemove", move);
      el.removeEventListener("mouseleave", leave);
    };
  }, [strength]);
  return (
    <div ref={ref} className="inline-block">
      {children}
    </div>
  );
}

/* ---------- Custom cursor ---------- */
export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    document.body.classList.add("has-cursor");
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;
    const xTo = gsap.quickTo(ring, "x", { duration: 0.35, ease: "power3" });
    const yTo = gsap.quickTo(ring, "y", { duration: 0.35, ease: "power3" });
    const move = (e: MouseEvent) => {
      gsap.set(dot, { x: e.clientX, y: e.clientY });
      xTo(e.clientX);
      yTo(e.clientY);
    };
    const over = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      ring.classList.toggle("is-hover", !!t.closest("a,button,[data-hover]"));
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
      document.body.classList.remove("has-cursor");
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot hidden md:block" />
      <div ref={ringRef} className="cursor-ring hidden md:block" />
    </>
  );
}

/* ---------- Scroll progress ---------- */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const tween = gsap.to(el, {
      scaleX: 1,
      ease: "none",
      scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);
  return <div ref={ref} className="fixed left-0 top-0 z-[90] h-[2px] w-full origin-left scale-x-0 bg-bronze" />;
}

/* ---------- Loader ---------- */
export function Loader({ onDone }: { onDone: () => void }) {
  const [count, setCount] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obj = { v: 0 };
    const tween = gsap.to(obj, {
      v: 100,
      duration: 2.1,
      ease: "power2.inOut",
      onUpdate: () => {
        setCount(Math.round(obj.v));
        if (barRef.current) barRef.current.style.transform = `scaleX(${obj.v / 100})`;
      },
      onComplete: () => {
        gsap.to(rootRef.current, {
          yPercent: -100,
          duration: 0.9,
          ease: "power4.inOut",
          delay: 0.25,
          onComplete: onDone,
        });
      },
    });
    return () => {
      tween.kill();
    };
  }, [onDone]);

  return (
    <div ref={rootRef} className="fixed inset-0 z-[200] flex flex-col justify-between bg-ink px-6 py-8 md:px-12">
      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.3em] text-bone/50">
        <span>STRUCTA®</span>
        <span>Architecture — Construction</span>
      </div>
      <div className="flex items-end justify-between">
        <div className="font-display text-[22vw] font-black leading-none tracking-tighter text-bone md:text-[10rem]">
          {count}
          <span className="text-bronze">%</span>
        </div>
        <div className="mb-4 hidden font-mono text-[11px] uppercase tracking-[0.3em] text-bone/50 md:block">
          Loading the film
        </div>
      </div>
      <div className="h-px w-full bg-bone/15">
        <div ref={barRef} className="h-full origin-left scale-x-0 bg-bronze" />
      </div>
    </div>
  );
}
