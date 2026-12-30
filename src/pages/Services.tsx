import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PortfolioLayout from '../components/layout/PortfolioLayout';
import SEO from '../components/SEO';
import ServiceStarfield from '../components/ui/ServiceStarfield';
import {
  allServices,
  SERVICE_CATEGORIES,
  ServiceCategory,
  ServiceItem,
} from '../data/services';

// Rotating text effect for the left sticky showcase
const SHOWCASE_ROTATING_TITLES = [
  'UI/UX Design',
  '3D Animation',
  'Typography',
  'Logo Design',
  'AI Architecture',
  'App Development',
  'Motion Graphics',
  'Brand Identity',
];

function ShowcaseTypewriter() {
  const reducedMotion = useReducedMotion();
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (reducedMotion) return;
    const currentWord = SHOWCASE_ROTATING_TITLES[wordIndex];
    let timeout: NodeJS.Timeout;

    if (!isDeleting) {
      if (text.length < currentWord.length) {
        timeout = setTimeout(() => {
          setText(currentWord.slice(0, text.length + 1));
        }, 85);
      } else {
        timeout = setTimeout(() => {
          setIsDeleting(true);
        }, 1800);
      }
    } else {
      if (text.length > 0) {
        timeout = setTimeout(() => {
          setText(prev => prev.slice(0, -1));
        }, 40);
      } else {
        timeout = setTimeout(() => {
          setIsDeleting(false);
          setWordIndex(prev => (prev + 1) % SHOWCASE_ROTATING_TITLES.length);
        }, 300);
      }
    }

    return () => clearTimeout(timeout);
  }, [text, isDeleting, wordIndex, reducedMotion]);

  return (
    <div className="relative w-full h-full flex items-center justify-center p-6 select-none bg-[#0d0d0d] overflow-hidden">
      <ServiceStarfield />

      <div className="relative z-10 flex items-center justify-center">
        <h2 aria-label="Design, development and AI services" className="text-[22px] sm:text-2xl min-[1200px]:text-[32px] font-bold tracking-tight text-[#f5f5f5] leading-tight flex items-center justify-center font-sans text-center">
          <span aria-hidden="true">{reducedMotion ? 'UI/UX Design' : text}</span>
          {!reducedMotion && <span aria-hidden="true" className="inline-block w-[2px] h-[1.2em] ml-1.5 bg-[#e62e05] animate-pulse" />}
        </h2>
      </div>
    </div>
  );
}

export default function Services() {
  const reducedMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('All');
  const [isDocked, setIsDocked] = useState(false);
  const [pillsHeight, setPillsHeight] = useState<number | 'auto'>('auto');
  const filterPanelRef = useRef<HTMLElement>(null);
  const filterAnchorRef = useRef<HTMLDivElement>(null);
  const pillsInnerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = pillsInnerRef.current;
    if (!el) return;
    const measure = () => {
      const h = el.getBoundingClientRect().height;
      if (h > 0) setPillsHeight(h);
    };
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    measure();
    return () => observer.disconnect();
  }, [isDocked]);

  useEffect(() => {
    const panel = filterPanelRef.current;
    const anchor = filterAnchorRef.current;
    if (!panel || !anchor) return;
    const heading = panel.querySelector('.service-filter-title') as HTMLElement | null;
    const row = panel.querySelector('.service-filter-heading') as HTMLElement | null;
    if (!heading || !row) return;

    let frame = 0;
    let naturalTop = 0;
    let dockTop = 12;
    let travel = 0;
    let dockedRef = false;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mobileQuery = window.matchMedia('(max-width: 809px)');

    const update = () => {
      frame = 0;
      if (!mobileQuery.matches) {
        heading.style.setProperty('--service-title-x', '0px');
        if (dockedRef) {
          dockedRef = false;
          setIsDocked(false);
        }
        return;
      }
      const distance = naturalTop - window.scrollY - dockTop;
      const progress = reducedMotion.matches
        ? Number(distance <= 1)
        : Math.max(0, Math.min(1, 1 - distance / 90));
      heading.style.setProperty('--service-title-x', `${progress * travel}px`);

      // Hysteresis prevents jittering right at the dock threshold
      const nextDocked = dockedRef ? distance <= 28 : distance <= 10;
      if (nextDocked !== dockedRef) {
        dockedRef = nextDocked;
        setIsDocked(nextDocked);
      }
    };

    const measure = () => {
      if (!mobileQuery.matches) {
        travel = 0;
        heading.style.setProperty('--service-title-x', '0px');
        return;
      }
      naturalTop = anchor.getBoundingClientRect().top + window.scrollY;
      dockTop = parseFloat(getComputedStyle(panel).top) || 12;
      const rowRect = row.getBoundingClientRect();
      const nav = document.querySelector('.vb-nav');
      const menu = document.querySelector('.vb-menu');
      if (nav && menu) {
        const navRect = nav.getBoundingClientRect();
        const menuRect = menu.getBoundingClientRect();
        const notchCenter = (navRect.right + menuRect.left) / 2;
        const rowCenter = rowRect.left + rowRect.width / 2;
        travel = notchCenter - rowCenter;
      } else {
        travel = 0;
      }
      update();
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const observer = new ResizeObserver(measure);
    observer.observe(row);
    observer.observe(heading);
    measure();
    document.fonts.ready.then(() => { if (panel.isConnected) measure(); });
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', measure);
    reducedMotion.addEventListener('change', schedule);
    mobileQuery.addEventListener('change', measure);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', measure);
      reducedMotion.removeEventListener('change', schedule);
      mobileQuery.removeEventListener('change', measure);
    };
  }, []);

  const handleCategorySelect = (category: ServiceCategory) => {
    setActiveCategory(category);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const anchor = filterAnchorRef.current;
        const panel = filterPanelRef.current;
        if (!anchor || !panel) return;
        const dockTop = parseFloat(getComputedStyle(panel).top) || 12;
        const targetTop = Math.max(0, anchor.getBoundingClientRect().top + window.scrollY - dockTop + 12);
        if (Math.abs(window.scrollY - targetTop) > 4) {
          window.scrollTo({
            top: targetTop,
            behavior: reducedMotion ? 'auto' : 'smooth',
          });
        }
      });
    });
  };

  const filteredServices = activeCategory === 'All'
    ? allServices
    : allServices.filter(s => s.category === activeCategory);

  return (
    <>
      <SEO
        title="Web Development & Design Services"
        description="Hire a freelance developer and designer for business websites, custom web applications, UI/UX, and brand identity. AI automation is also available."
      />

      <PortfolioLayout
        pageLabel="Services"
        hideShowcaseOnMobile={false}
        footerSocialMode="contact-only"
        showcaseChildren={<ShowcaseTypewriter />}
        headerCard={
          <div className="flex flex-col justify-between min-h-[130px] md:min-h-[160px] xl:min-h-[190px] p-6 md:p-10 xl:p-12">
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-[var(--vb-text)] leading-[1.1]">
              Web Development &amp; Design Services
            </h1>

            <p className="text-sm md:text-[15px] text-[var(--vb-text-muted)] leading-relaxed max-w-xl font-sans mt-6 md:mt-8">
              I design and build websites and custom web apps for businesses. I also create brand identities, design product interfaces, and automate repetitive workflows.
            </p>
          </div>
        }
      >
        <ul className="flex flex-wrap gap-x-6 gap-y-2 px-6 text-sm text-[var(--vb-text)]">
          <li><Link className="underline underline-offset-4" to="/projects/green-d-website">Web development case study: Green D</Link></li>
          <li><Link className="underline underline-offset-4" to="/projects/green-d-brand-identity">Brand design case study: Green D</Link></li>
          <li><Link className="underline underline-offset-4" to="/projects/mct-labs-web">AI tools case study: MCT Labs</Link></li>
        </ul>
        <div ref={filterAnchorRef} aria-hidden="true" className="h-0 -mb-3" />
        {/* Sticky Search by Category Card */}
        <section
          ref={filterPanelRef}
          className="sticky top-3 z-20 rounded-[20px] pt-0 min-[810px]:pt-14 xl:pt-6 pb-0 min-[810px]:pb-5 px-2.5 sm:px-6 md:px-8 bg-[#0e1011] dark:bg-white text-white dark:text-[#0e1011] border border-white/10 dark:border-black/10 shadow-none backdrop-blur-md transition-colors duration-300"
          aria-label="Filter services by category"
        >
          {/* Top gap mask: seamlessly covers any content scrolling into the top 12px viewport gap */}
          <div
            className="absolute -top-4 left-0 right-0 h-4 bg-[var(--vb-bg)] pointer-events-none z-30 transition-colors duration-300"
            aria-hidden="true"
          />

          {/* Top-left corner mask: fills the area outside rounded-[20px] with var(--vb-bg) so scrolling cards never bleed through */}
          <div
            className="absolute -top-[1px] -left-[1px] w-5 h-5 pointer-events-none overflow-hidden z-30 text-[var(--vb-bg)] transition-colors duration-300"
            aria-hidden="true"
          >
            <svg viewBox="0 0 20 20" fill="currentColor" className="w-full h-full block">
              <path d="M 0 0 L 20 0 C 8.954 0 0 8.954 0 20 Z" />
            </svg>
          </div>

          {/* Top-right corner mask: fills the area outside rounded-[20px] with var(--vb-bg) so scrolling cards never bleed through */}
          <div
            className="absolute -top-[1px] -right-[1px] w-5 h-5 pointer-events-none overflow-hidden z-30 text-[var(--vb-bg)] transition-colors duration-300"
            aria-hidden="true"
          >
            <svg viewBox="0 0 20 20" fill="currentColor" className="w-full h-full block">
              <path d="M 20 0 L 0 0 C 11.046 0 20 8.954 20 20 Z" />
            </svg>
          </div>

          {/* Top Notch Row:
              - Mobile/tablet (<810px): starts centered in card, then slides into the exact gap between ADIB + toggle & Menu tabs when docked
              - Single-column desktop (810px-1199px): left-aligned cleanly below full navbar
              - 2-Column desktop (>=1200px): left-aligned in right column
          */}
          <div className="service-filter-heading w-full h-[37px] flex items-center justify-center min-[810px]:justify-start">
            <h2
              className="service-filter-title text-[12px] min-[400px]:text-[13px] min-[440px]:text-sm sm:text-lg xl:text-2xl font-bold leading-none tracking-tight text-white dark:text-[#0e1011] whitespace-nowrap text-center min-[810px]:text-left px-1 will-change-transform transition-colors duration-300"
              style={{ transform: 'translate3d(var(--service-title-x, 0px), 0, 0)' }}
            >
              Search by Category
            </h2>
          </div>

          <motion.div
            initial={false}
            animate={{ height: pillsHeight }}
            transition={{ duration: reducedMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden min-[810px]:overflow-visible min-[810px]:!h-auto"
          >
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                ref={pillsInnerRef}
                key={isDocked ? 'docked' : 'expanded'}
                initial={
                  reducedMotion
                    ? false
                    : { opacity: 0, filter: 'blur(10px)', y: isDocked ? 8 : -8, scale: 0.97 }
                }
                animate={{ opacity: 1, filter: 'blur(0px)', y: 0, scale: 1 }}
                exit={
                  reducedMotion
                    ? undefined
                    : { opacity: 0, filter: 'blur(10px)', y: isDocked ? -8 : 8, scale: 0.97 }
                }
                transition={{ duration: reducedMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
                className={`flex gap-2 py-2.5 min-[810px]:py-0 min-[810px]:mt-3 min-[810px]:flex-wrap min-[810px]:overflow-visible min-[810px]:justify-start sm:gap-2.5 ${
                  isDocked
                    ? 'flex-nowrap overflow-x-auto no-scrollbar justify-start'
                    : 'flex-wrap justify-center'
                }`}
              >
                {SERVICE_CATEGORIES.map(category => {
                  const isActive = activeCategory === category;

                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => handleCategorySelect(category)}
                      className={`shrink-0 whitespace-nowrap px-3 sm:px-3.5 py-2 rounded-[10px] text-xs sm:text-sm font-medium leading-none transition-colors duration-200 cursor-pointer select-none ${
                        isActive
                          ? 'bg-[#e62e05] text-white border border-transparent'
                          : 'bg-transparent text-white dark:text-[#0e1011] border border-dashed border-white/40 dark:border-black/30 hover:border-white dark:hover:border-[#0e1011]'
                      }`}
                      aria-pressed={isActive}
                    >
                      {category}
                    </button>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </section>

        {/* Minimal Service Cards List */}
        <section className="flex flex-col gap-3" aria-label="Services list">
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service: ServiceItem) => (
              <motion.div
                key={service.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                <Link
                  to={`/contact?service=${encodeURIComponent(service.title)}`}
                  className="group relative flex items-center justify-between px-6 py-5 rounded-[14px] bg-[#f6f6f6] dark:bg-[#141617] border border-black/5 dark:border-white/5 hover:bg-[#ececec] dark:hover:bg-[#1c1f20] hover:-translate-y-0.5 transition-all duration-200 text-decoration-none"
                  aria-label={`${service.title} - ${service.category}`}
                >
                  {/* Left: Title on top, Category subtitle below */}
                  <div className="flex flex-col min-w-0 pr-4">
                    <h3 className="text-[17px] sm:text-[18px] font-medium text-[var(--vb-text)] leading-snug tracking-tight">
                      {service.title}
                    </h3>
                    <span className="text-xs sm:text-[13px] text-[var(--vb-text-muted)] mt-1 font-normal font-sans">
                      {service.category}
                    </span>
                  </div>

                  {/* Right: Thin Right Arrow */}
                  <div className="flex-shrink-0 text-[var(--vb-text-muted)] group-hover:text-[var(--vb-text)] group-hover:translate-x-1 transition-all duration-200">
                    <ArrowRight size={18} strokeWidth={1.5} />
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </section>
      </PortfolioLayout>
    </>
  );
}
