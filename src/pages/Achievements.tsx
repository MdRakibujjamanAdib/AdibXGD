import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, Trophy, ArrowUpRight, ArrowRight } from 'lucide-react';
import PortfolioLayout from '../components/layout/PortfolioLayout';
import SEO from '../components/SEO';

const AWARDS_GALLERY = [
  {
    src: encodeURI('/images/Honours & Awards.jpg'),
    alt: 'Md Rakibujjaman Adib receiving competition recognition at DIU',
  },
  {
    src: encodeURI('/images/Honours & Awards (2).jpg'),
    alt: 'Honours and awards ceremony moment',
  },
  {
    src: encodeURI('/images/Honours & Awards (3).jpg'),
    alt: 'Competition podium recognition',
  },
  {
    src: encodeURI('/images/Honours & Awards (4).jpg'),
    alt: 'Award celebration and certificate presentation',
  },
  {
    src: encodeURI('/images/Honours & Awards (5).jpg'),
    alt: 'University honours and project showcase award',
  },
];

interface AwardItem {
  title: string;
  result: 'Champion' | '1st Runner-up';
  date: string;
  year: string;
  dept: string;
  desc: string;
  link: string;
}

const AWARDS: AwardItem[] = [
  {
    title: 'AI Expo, Project Development',
    result: 'Champion',
    date: '21/08/2025',
    year: '2025',
    dept: 'Dept. of Multimedia & Creative Technology (MCT), DIU',
    desc: 'Recognized for innovative AI-driven creative application architecture and real-time generation systems.',
    link: 'https://daffodilvarsity.edu.bd/events-detail/406',
  },
  {
    title: 'Byte Battle Programming Contest',
    result: 'Champion',
    date: '02/08/2025',
    year: '2025',
    dept: 'Dept. of Information Technology & Management (ITM), DIU',
    desc: 'Top finish in competitive programming, algorithmic optimization, and data structures.',
    link: 'https://tinyurl.com/AdibBB',
  },
  {
    title: 'Pixel to Program: MCT Programming Contest',
    result: 'Champion',
    date: '12/12/2024',
    year: '2024',
    dept: 'Dept. of Multimedia & Creative Technology (MCT), DIU',
    desc: 'First place bridging software logic with interactive computer graphics and digital design.',
    link: 'https://daffodilvarsity.edu.bd/events-detail/413',
  },
  {
    title: 'AI Fest 2025 Project Showcase',
    result: '1st Runner-up',
    date: '01/12/2025',
    year: '2025',
    dept: 'Dept. of Computing & Information System (CIS), DIU',
    desc: 'Full-stack AI creative platform showcasing multimodal generation tools.',
    link: 'https://daffodilvarsity.edu.bd/events-detail/451',
  },
  {
    title: 'AI Prompt to Blueprint Challenge',
    result: '1st Runner-up',
    date: '21/08/2025',
    year: '2025',
    dept: 'Dept. of Multimedia & Creative Technology (MCT), DIU',
    desc: 'Advanced generative prompt engineering, system design, and blueprint synthesis.',
    link: 'https://daffodilvarsity.edu.bd/events-detail/406',
  },
  {
    title: 'BrainMagneto IT Case Competition',
    result: '1st Runner-up',
    date: '05/08/2025',
    year: '2025',
    dept: 'Dept. of Information Technology & Management (ITM), DIU',
    desc: 'IT project management strategy, scalable roadmapping, and agile execution.',
    link: 'https://daffodilvarsity.edu.bd/events-detail/435',
  },
];

const FILTERS = ['All', 'Champion', '1st Runner-up'] as const;
type FilterOption = (typeof FILTERS)[number];

export default function Achievements() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % AWARDS_GALLERY.length);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  const filteredAwards =
    activeFilter === 'All'
      ? AWARDS
      : AWARDS.filter((item) => item.result === activeFilter);

  const championCount = AWARDS.filter((a) => a.result === 'Champion').length;
  const runnerUpCount = AWARDS.filter((a) => a.result === '1st Runner-up').length;

  return (
    <>
      <SEO
        title="Achievements & Honors"
        description="Explore the competition wins, honours, and recognitions of Md Rakibujjaman Adib across AI, programming, and IT innovation."
      />

      <PortfolioLayout
        pageLabel="Honors & Awards"
        showcaseChildren={
          <div className="relative w-full h-full overflow-hidden select-none bg-[var(--vb-bg)]">
            <AnimatePresence initial={false}>
              <motion.img
                key={AWARDS_GALLERY[slideIndex].src}
                src={AWARDS_GALLERY[slideIndex].src}
                alt={AWARDS_GALLERY[slideIndex].alt}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 w-full h-full object-cover object-top"
              />
            </AnimatePresence>

            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/10 z-20">
              {AWARDS_GALLERY.map((_, dotIdx) => (
                <button
                  key={dotIdx}
                  type="button"
                  onClick={() => setSlideIndex(dotIdx)}
                  aria-label={`Show award photo ${dotIdx + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    dotIdx === slideIndex
                      ? 'w-5 bg-[#e62e05]'
                      : 'w-1.5 bg-white/40 hover:bg-white/70'
                  }`}
                />
              ))}
            </div>
          </div>
        }
      >
        {/* Hero Header Card */}
        <section className="vb-card p-6 md:p-10 relative overflow-hidden" aria-label="Achievements header">
          <span className="text-xs font-sans font-semibold uppercase tracking-wider text-[#e62e05] block mb-3">
            Recognition
          </span>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[var(--vb-text)] mb-4 leading-[1.1]">
            Achievements &amp; Honors
          </h1>

          <p className="text-base md:text-lg text-[var(--vb-text-muted)] leading-relaxed font-sans max-w-2xl mb-8">
            Podium finishes across competitive programming, AI project showcases, prompt engineering, and IT case competitions.
          </p>

          {/* Compact Stats Row */}
          <div className="grid grid-cols-3 gap-3 pt-6 border-t border-[var(--vb-border)]">
            <div className="rounded-[14px] bg-[var(--vb-card-inset)] border border-[var(--vb-border)] p-4">
              <div className="text-2xl sm:text-3xl font-extrabold text-[var(--vb-text)] leading-none">
                {AWARDS.length}
              </div>
              <div className="text-xs font-sans font-medium text-[var(--vb-text-muted)] mt-1.5">
                Podium Finishes
              </div>
            </div>

            <div className="rounded-[14px] bg-[var(--vb-card-inset)] border border-[var(--vb-border)] p-4">
              <div className="text-2xl sm:text-3xl font-extrabold text-[#e62e05] leading-none">
                {championCount}&times;
              </div>
              <div className="text-xs font-sans font-medium text-[var(--vb-text-muted)] mt-1.5">
                Champion
              </div>
            </div>

            <div className="rounded-[14px] bg-[var(--vb-card-inset)] border border-[var(--vb-border)] p-4">
              <div className="text-2xl sm:text-3xl font-extrabold text-[var(--vb-text)] leading-none">
                {runnerUpCount}&times;
              </div>
              <div className="text-xs font-sans font-medium text-[var(--vb-text-muted)] mt-1.5">
                1st Runner-up
              </div>
            </div>
          </div>
        </section>

        {/* Filter Bar + Selected Awards Grid */}
        <section className="flex flex-col gap-3" aria-label="Awards list">
          <div className="vb-card p-4 sm:px-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Trophy size={18} className="text-[#e62e05] shrink-0" />
              <h2 className="text-lg sm:text-xl font-bold tracking-tight text-[var(--vb-text)]">
                Selected Awards
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {FILTERS.map((filter) => {
                const isActive = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setActiveFilter(filter)}
                    aria-pressed={isActive}
                    className={`px-3.5 py-1.5 rounded-[10px] text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer select-none ${
                      isActive
                        ? 'bg-[#e62e05] text-white border border-transparent'
                        : 'bg-[var(--vb-card-inset)] text-[var(--vb-text-muted)] border border-[var(--vb-border)] hover:text-[var(--vb-text)] hover:border-[var(--vb-text)]/30'
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="vb-award-grid">
            <AnimatePresence mode="popLayout">
              {filteredAwards.map((award) => (
                <motion.article
                  key={award.title}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="vb-award-card"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2 text-xs font-sans text-[var(--vb-text-muted)]">
                      <span>{award.date}</span>
                    </div>

                    <h3 className="text-lg font-bold text-[var(--vb-text)] mb-1 leading-snug">
                      {award.result} &mdash; {award.title}
                    </h3>
                    <p className="text-xs font-sans font-medium text-[var(--vb-text-muted)] mb-2.5">
                      {award.dept}
                    </p>
                    <p className="text-sm text-[var(--vb-text-muted)] leading-relaxed font-sans">
                      {award.desc}
                    </p>
                  </div>

                  <div className="pt-3 mt-4 border-t border-[var(--vb-border)] flex items-center justify-end">
                    <a
                      href={award.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-sans font-semibold text-[var(--vb-text)] hover:text-[#e62e05] transition-colors"
                    >
                      <span>View Record</span>
                      <ExternalLink size={12} />
                    </a>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        </section>

        {/* Bottom Navigation CTA Card */}
        <section className="vb-card p-6 md:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-[var(--vb-text)]">
              Want to see the work behind these awards?
            </h2>
            <p className="text-sm text-[var(--vb-text-muted)] font-sans mt-1">
              Explore my full experience timeline or browse selected case studies.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/about"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[var(--vb-border)] bg-[var(--vb-card-inset)] text-[var(--vb-text)] font-semibold text-sm hover:border-[var(--vb-text)] transition-colors"
            >
              <span>About Me</span>
              <ArrowUpRight size={14} />
            </Link>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#e62e05] text-white font-semibold text-sm hover:brightness-110 transition-all"
            >
              <span>Projects</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </section>
      </PortfolioLayout>
    </>
  );
}
