import { useCallback, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Cursor, Loader, ScrollProgress } from "./components/ui";
import { Nav } from "./components/Nav";
import { Hero } from "./sections/Hero";
import { Intro } from "./sections/Intro";
import { Projects } from "./sections/Projects";
import { Services } from "./sections/Services";
import { Process } from "./sections/Process";
import { Interior, WhyUs } from "./sections/WhyUs";
import { Contact, Footer } from "./sections/Contact";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    // lock scroll during loader
    lenis.stop();
    document.body.style.overflow = "hidden";

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      document.body.style.overflow = "";
    };
  }, []);

  const handleLoaded = useCallback(() => {
    setLoaded(true);
    lenisRef.current?.start();
    document.body.style.overflow = "";
    ScrollTrigger.refresh();
  }, []);

  const navigate = useCallback((href: string) => {
    const el = document.querySelector(href);
    if (el) {
      lenisRef.current?.scrollTo(el as HTMLElement, { offset: 0, duration: 1.6 });
    }
  }, []);

  return (
    <div className="bg-ink text-bone">
      {!loaded && <Loader onDone={handleLoaded} />}
      <Cursor />
      <ScrollProgress />
      <Nav onNavigate={navigate} />

      <main>
        <Hero started={loaded} />
        <Intro />
        <Projects />
        <Services />
        <Process />
        <WhyUs />
        <Interior />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
