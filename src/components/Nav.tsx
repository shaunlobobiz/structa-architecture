import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowUpRight, X, Menu } from "lucide-react";
import { Magnetic } from "./ui";

const LINKS = [
  { label: "Home", href: "#home", index: "01" },
  { label: "About", href: "#about", index: "02" },
  { label: "Projects", href: "#projects", index: "03" },
  { label: "Services", href: "#services", index: "04" },
  { label: "Our Process", href: "#process", index: "05" },
  { label: "Contact", href: "#contact", index: "06" },
];

export function Nav({ onNavigate }: { onNavigate: (href: string) => void }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const metaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;
    if (open) {
      document.body.style.overflow = "hidden";
      gsap.to(overlay, { clipPath: "inset(0 0 0% 0)", duration: 0.8, ease: "power4.inOut" });
      gsap.fromTo(
        linkRefs.current.filter(Boolean),
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: "power3.out", stagger: 0.06, delay: 0.25 }
      );
      if (metaRef.current) {
        gsap.fromTo(metaRef.current, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, delay: 0.55, ease: "power3.out" });
      }
    } else {
      document.body.style.overflow = "";
      gsap.to(overlay, { clipPath: "inset(0 0 100% 0)", duration: 0.7, ease: "power4.inOut" });
    }
  }, [open ]);

  const go = (href: string) => {
    setOpen(false);
    setTimeout(() => onNavigate(href), 350);
  };

  return (
    <>
      {/* header */}
      <header
        className={`fixed inset-x-0 top-0 z-[80] transition-all duration-500 ${
          scrolled && !open ? "bg-ink/70 backdrop-blur-md" : ""
        }`}
      >
        <div
          className="flex items-center justify-between px-5 py-3 md:px-10 md:py-5"
          style={{ paddingTop: "max(12px, env(safe-area-inset-top))" }}
        >
          <button
            onClick={() => go("#home")}
            className="font-display text-lg font-black tracking-tight text-bone md:text-xl"
            aria-label="STRUCTA home"
          >
            STRUCTA<span className="text-bronze">®</span>
          </button>

          <div className="hidden items-center gap-8 md:flex">
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-bone/50">
              Architecture — Engineering — Construction
            </span>
            <Magnetic>
              <button
                onClick={() => go("#contact")}
                className="group flex items-center gap-2 border border-bone/30 px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-bone transition-colors hover:border-bronze hover:bg-bronze hover:text-ink"
              >
                Start a project
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:rotate-45" />
              </button>
            </Magnetic>
          </div>

          <button
            onClick={() => setOpen(!open)}
            className="flex items-center gap-2.5 py-1 text-bone md:gap-3"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            <span className="font-mono text-[11px] uppercase tracking-[0.26em] md:tracking-[0.3em]">{open ? "Close" : "Menu"}</span>
            <span className="flex h-11 w-11 items-center justify-center border border-bone/30 md:h-10 md:w-10">
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </span>
          </button>
        </div>
      </header>

      {/* full-screen menu */}
      <div
        ref={overlayRef}
        className="menu-clip fixed inset-0 z-[70] flex flex-col justify-between overflow-y-auto bg-coal px-5 pb-8 pt-24 md:px-10"
        style={{ clipPath: "inset(0 0 100% 0)", paddingBottom: "max(32px, env(safe-area-inset-bottom))" }}
        aria-hidden={!open}
      >
        <nav className="flex flex-col" aria-label="Primary">
          {LINKS.map((link, i) => (
            <a
              key={link.href}
              ref={(el) => {
                linkRefs.current[i] = el;
              }}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                go(link.href);
              }}
              className="group flex items-baseline gap-4 border-b border-bone/10 py-3.5 md:py-4"
            >
              <span className="font-mono text-[11px] text-bronze">{link.index}</span>
              <span className="font-display text-[clamp(2rem,9vw,3rem)] font-black uppercase leading-none tracking-tight text-bone transition-all duration-300 group-hover:translate-x-3 group-hover:text-bronze md:text-6xl">
                {link.label}
              </span>
              <ArrowUpRight className="ml-auto h-6 w-6 text-bone/30 transition-all group-hover:rotate-45 group-hover:text-bronze" />
            </a>
          ))}
        </nav>

        <div ref={metaRef} className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="font-mono text-[11px] uppercase leading-relaxed tracking-[0.2em] text-bone/50">
            <p>hello@structa.studio</p>
            <p>+1 (555) 010-2030</p>
          </div>
          <p className="max-w-xs font-serif text-xl italic leading-snug text-bone/70">
            “We build beyond expectations — and we build to last.”
          </p>
        </div>
      </div>
    </>
  );
}
