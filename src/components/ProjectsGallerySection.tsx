import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MoveHorizontal, Layers } from 'lucide-react';
import { PROJECTS, type ProjectComparison } from '../data/siteContent';
import { clampSliderPercent } from '../utils/whatsapp';

gsap.registerPlugin(ScrollTrigger);

interface ComparisonImageProps {
  src: string;
  alt: string;
  label: string;
  category: string;
}

function ResilientComparisonImage({ src, alt, label, category }: ComparisonImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-[#0d0d0d] p-6 text-center">
        <Layers className="w-8 h-8 text-[#E10600] mb-2" aria-hidden="true" />
        <span className="font-display text-sm font-bold text-white">{category}</span>
        <span className="text-xs text-[#E6E6E6]/70 mt-1">{label}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="w-full h-full object-cover select-none pointer-events-none"
    />
  );
}

function BeforeAfterCard({ project }: { project: ProjectComparison }) {
  const [split, setSplit] = useState(50);
  const viewportRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = (clientX: number) => {
    const el = viewportRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const rawPct = ((clientX - rect.left) / rect.width) * 100;
    setSplit(clampSliderPercent(rawPct));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSplit((prev) => clampSliderPercent(prev - 5));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSplit((prev) => clampSliderPercent(prev + 5));
    }
  };

  return (
    <article className="project-card bg-[#080808] border border-white/15 flex flex-col">
      {/* Interactive Before / After drag slider */}
      <div
        ref={viewportRef}
        role="slider"
        tabIndex={0}
        aria-label={`${project.title} before and after comparison`}
        aria-valuemin={5}
        aria-valuemax={95}
        aria-valuenow={split}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleKeyDown}
        className="relative aspect-[4/3] w-full overflow-hidden select-none touch-pan-y cursor-ew-resize bg-black"
      >
        {/* After layer (base) */}
        <div className="parallax-media absolute inset-0 scale-105">
          <ResilientComparisonImage
            src={project.afterImage}
            alt={project.afterAlt}
            label="After Finish"
            category={project.category}
          />
        </div>

        {/* Before layer (clipped from right by split %) */}
        <div
          className="parallax-media absolute inset-0 scale-105"
          style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
        >
          <ResilientComparisonImage
            src={project.beforeImage}
            alt={project.beforeAlt}
            label="Before Repair"
            category={project.category}
          />
        </div>

        {/* Contrast corner labels (unboxed text badges, never pills) */}
        <div className="pointer-events-none absolute top-3 left-3 bg-black/85 border border-white/20 px-2.5 py-1 text-[11px] font-display font-bold uppercase tracking-widest text-white">
          Before
        </div>
        <div className="pointer-events-none absolute top-3 right-3 bg-[#E10600] px-2.5 py-1 text-[11px] font-display font-bold uppercase tracking-widest text-white">
          After
        </div>

        {/* Vertical red split bar + handle */}
        <div
          aria-hidden="true"
          style={{ left: `${split}%` }}
          className="pointer-events-none absolute top-0 bottom-0 -translate-x-1/2 w-[2px] bg-[#E10600]"
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-black border-2 border-[#E10600] flex items-center justify-center text-white shadow-lg">
            <MoveHorizontal className="w-4 h-4" />
          </div>
        </div>
      </div>

      {/* Card metadata & scope */}
      <div className="p-6 flex flex-col gap-3 flex-1 justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs text-[#E6E6E6]/75 mb-2">
            <span className="font-display font-bold uppercase tracking-wider text-[#E10600]">
              {project.category}
            </span>
            <span aria-hidden="true">·</span>
            <span>{project.location}</span>
          </div>
          <h3 className="font-display text-xl font-bold text-white">{project.title}</h3>
        </div>
        <p className="text-sm text-[#E6E6E6] leading-relaxed">{project.scope}</p>
      </div>
    </article>
  );
}

/**
 * Projects Gallery with 3 interactive Before/After drag-slider cards and smooth scroll parallax.
 */
export function ProjectsGallerySection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const cards = section.querySelectorAll('.project-card');
      if (cards.length > 0) {
        gsap.fromTo(
          cards,
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 76%',
              once: true,
            },
          },
        );
      }

      const parallaxFrames = section.querySelectorAll('.parallax-media');
      parallaxFrames.forEach((frame) => {
        gsap.fromTo(
          frame,
          { yPercent: -4 },
          {
            yPercent: 4,
            ease: 'none',
            scrollTrigger: {
              trigger: frame,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative py-20 sm:py-28 bg-[#050505] border-b border-white/15"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="max-w-2xl">
            <p className="font-display text-xs font-bold uppercase tracking-[0.26em] text-[#E10600] mb-3">
              PROJECTS GALLERY
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight text-balance">
              Before &amp; After Site Transformations
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#E6E6E6] max-w-md">
            Drag the red slider across any project to inspect pre-repair condition versus completed finish.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project) => (
            <BeforeAfterCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
