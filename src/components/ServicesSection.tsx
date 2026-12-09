import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Building2,
  Droplets,
  Wrench,
  PaintRoller,
  ShieldCheck,
  Compass,
  ArrowUpRight,
} from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/siteContent';
import { computeCardTilt } from '../utils/whatsapp';

gsap.registerPlugin(ScrollTrigger);

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

function ServiceIcon({ name }: { name: ServiceItem['iconName'] }) {
  const cls = 'w-6 h-6 text-[#E10600] stroke-[1.75]';
  switch (name) {
    case 'building':
      return <Building2 className={cls} aria-hidden="true" />;
    case 'droplets':
      return <Droplets className={cls} aria-hidden="true" />;
    case 'wrench':
      return <Wrench className={cls} aria-hidden="true" />;
    case 'paint':
      return <PaintRoller className={cls} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case 'compass':
      return <Compass className={cls} aria-hidden="true" />;
  }
}

interface TiltServiceCardProps {
  service: ServiceItem;
  onSelectService: (serviceTitle: string) => void;
}

function TiltServiceCard({ service, onSelectService }: TiltServiceCardProps) {
  const cardRef = useRef<HTMLButtonElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [active, setActive] = useState(false);

  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const updateTiltFromClient = (clientX: number, clientY: number) => {
    if (reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const normX = (clientX - rect.left) / rect.width - 0.5;
    const normY = (clientY - rect.top) / rect.height - 0.5;
    setTilt(computeCardTilt(normX, normY, 8));
  };

  const resetTilt = () => {
    setActive(false);
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <button
      ref={cardRef}
      type="button"
      onClick={() => onSelectService(service.title)}
      onPointerEnter={() => setActive(true)}
      onPointerMove={(e) => updateTiltFromClient(e.clientX, e.clientY)}
      onPointerLeave={resetTilt}
      onTouchStart={(e) => {
        setActive(true);
        if (e.touches[0]) updateTiltFromClient(e.touches[0].clientX, e.touches[0].clientY);
      }}
      onTouchMove={(e) => {
        if (e.touches[0]) updateTiltFromClient(e.touches[0].clientX, e.touches[0].clientY);
      }}
      onTouchEnd={resetTilt}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) ${
          active ? 'translateY(-4px)' : 'translateY(0px)'
        }`,
      }}
      className="service-card group text-left w-full p-6 sm:p-7 bg-[#080808] border border-white/15 hover:border-[#E10600] hover:shadow-[0_0_28px_rgba(225,6,0,0.22)] transition-[transform,border-color,box-shadow] duration-200 flex flex-col justify-between gap-6 will-change-transform"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="w-12 h-12 flex items-center justify-center border border-white/15 bg-black group-hover:border-[#E10600] transition-colors">
          <ServiceIcon name={service.iconName} />
        </div>
        <span className="font-display text-xs font-bold tracking-widest text-[#E6E6E6]/60 tabular-nums">
          {service.number}
        </span>
      </div>

      <div className="space-y-2.5">
        <h3 className="font-display text-xl font-bold text-white group-hover:text-white flex items-center justify-between gap-2">
          <span>{service.title}</span>
          <ArrowUpRight
            className="w-4 h-4 text-[#E10600] opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
            aria-hidden="true"
          />
        </h3>
        <p className="text-sm text-[#E6E6E6] leading-relaxed">{service.description}</p>
      </div>
    </button>
  );
}

/**
 * Six interactive 3D tilt cards for InSite Build's core engineering & contracting services.
 */
export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const cards = sectionRef.current?.querySelectorAll('.service-card');
      if (cards && cards.length > 0) {
        gsap.fromTo(
          cards,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 78%',
              once: true,
            },
          },
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative py-20 sm:py-28 bg-black border-b border-white/15"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="max-w-2xl">
            <p className="font-display text-xs font-bold uppercase tracking-[0.26em] text-[#E10600] mb-3">
              CORE CAPABILITIES
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight text-balance">
              Engineered Civil &amp; Contracting Services
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#E6E6E6] max-w-md">
            Select any discipline below to pre-fill an on-site estimate request for your Dahisar East or Mumbai property.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {SERVICES.map((service) => (
            <TiltServiceCard
              key={service.id}
              service={service}
              onSelectService={onSelectService}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
