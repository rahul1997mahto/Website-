import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SERVICE_TITLES } from './data/siteContent';
import { LoaderOverlay } from './components/LoaderOverlay';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { ProcessSection } from './components/ProcessSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { ProjectsGallerySection } from './components/ProjectsGallerySection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { MobileBottomBar } from './components/MobileBottomBar';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [selectedService, setSelectedService] = useState<string>(SERVICE_TITLES[0]);
  const heroSectionRef = useRef<HTMLElement | null>(null);
  const heroScrollProgressRef = useRef<number>(0);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let lenis: Lenis | null = null;
    let tickerFn: ((time: number) => void) | null = null;

    if (!reducedMotion) {
      lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.2,
      });
      lenisRef.current = lenis;
      lenis.on('scroll', ScrollTrigger.update);

      tickerFn = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(tickerFn);
      gsap.ticker.lagSmoothing(0);
    }

    const ctx = gsap.context(() => {
      const heroEl = heroSectionRef.current;
      if (!heroEl || reducedMotion) return;

      const isDesktop = window.innerWidth >= 768;

      ScrollTrigger.create({
        trigger: heroEl,
        start: 'top top',
        end: isDesktop ? '+=45%' : 'bottom top',
        pin: isDesktop,
        pinSpacing: true,
        scrub: true,
        onUpdate: (self) => {
          heroScrollProgressRef.current = self.progress;
        },
      });
    });

    return () => {
      ctx.revert();
      if (tickerFn) {
        gsap.ticker.remove(tickerFn);
      }
      lenis?.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToHref = useCallback((href: string) => {
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -56 });
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectService = useCallback(
    (serviceTitle: string) => {
      setSelectedService(serviceTitle);
      scrollToHref('#contact');
    },
    [scrollToHref],
  );

  return (
    <div className="min-h-screen bg-black text-white">
      <LoaderOverlay />
      <CustomCursor />
      <Navbar onNavigate={scrollToHref} />

      <main>
        <HeroSection
          sectionRef={heroSectionRef}
          scrollProgressRef={heroScrollProgressRef}
        />
        <ServicesSection onSelectService={handleSelectService} />
        <ProcessSection />
        <WhyChooseUsSection />
        <ProjectsGallerySection />
        <ContactSection selectedService={selectedService} />
      </main>

      <Footer onNavigate={scrollToHref} />
      <MobileBottomBar />
    </div>
  );
}
