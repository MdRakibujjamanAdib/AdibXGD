import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, GraduationCap, Users, ArrowRight } from 'lucide-react';
import PortfolioLayout from '../components/layout/PortfolioLayout';
import SEO from '../components/SEO';

const EDUCATION_GALLERY = [
  {
    src: encodeURI('/images/Education & Academic Training.jpg'),
    alt: 'Md Rakibujjaman Adib academic training at university',
  },
  {
    src: encodeURI('/images/Education & Academic Training (2).jpg'),
    alt: 'Academic and exchange experience',
  },
];

const EDUCATIONS = [
  {
    degree: 'Erasmus+ ICM, Game Studio',
    institution: 'Windesheim University of Applied Sciences',
    location: 'Zwolle, Netherlands',
    period: '25/08/2026 – 25/01/2027',
    subtitle: 'International Credit Mobility Exchange Semester',
    desc: 'Elective ICT semester working on a real client project in a multidisciplinary team of developers, designers, and creative roles.',
    coursework:
      'Unity 3D & VR (C#), Serious Gaming, Game Production, Interaction Architecture, Multidisciplinary Teamwork.',
    link: 'https://www.windesheim.nl/',
    linkLabel: 'Visit Windesheim',
  },
  {
    degree: 'BSc in Multimedia & Creative Technology',
    institution: 'Daffodil International University',
    location: 'Birulia, Bangladesh',
    period: '12/01/2024 – Current',
    subtitle: 'CGPA 3.77 / 4.00',
    desc: "Bachelor's program bridging programming logic with digital design, interactive media, 3D graphics, and game development.",
    coursework:
      'Web Engineering, Computer Graphics, Game Design, 3D Asset Creation, User Interface (UI/UX) Design.',
    link: 'https://daffodilvarsity.edu.bd/',
    linkLabel: 'Visit DIU',
  },
];

const VOLUNTEERING = [
  {
    title: 'ITM Summit 2026',
    role: 'Lead Designer',
    dept: 'Department of Information Technology & Management (ITM), DIU',
    date: '29/07/2026 – 01/08/2026',
    link: 'https://daffodilvarsity.edu.bd/events-detail/558',
  },
  {
    title: 'Industry Academia Lecture Series (Season 17)',
    role: 'IT Lead',
    dept: 'Daffodil International University (DIU)',
    date: '21/07/2026',
    link: 'https://tinyurl.com/IT-IALS17',
  },
  {
    title: 'ITM Summit 2025',
    role: 'Lead Designer & Web Developer',
    dept: 'Department of Information Technology & Management (ITM), DIU',
    date: '30/07/2025 – 02/08/2025',
    link: 'https://daffodilvarsity.edu.bd/events-detail/434',
  },
];

export default function Education() {
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % EDUCATION_GALLERY.length);
    }, 3400);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <SEO
        title="Education & Training"
        description="Academic background of Md Rakibujjaman Adib — BSc in Multimedia & Creative Technology at Daffodil International University (CGPA 3.77) and Erasmus+ Game Studio at Windesheim UAS."
      />

      <PortfolioLayout
        pageLabel="Education"
        showcaseChildren={
          <div className="relative w-full h-full overflow-hidden select-none bg-[var(--vb-bg)]">
            <AnimatePresence initial={false}>
              <motion.img
                key={EDUCATION_GALLERY[slideIndex].src}
                src={EDUCATION_GALLERY[slideIndex].src}
                alt={EDUCATION_GALLERY[slideIndex].alt}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 w-full h-full object-cover object-top"
              />
            </AnimatePresence>

            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/10 z-20">
              {EDUCATION_GALLERY.map((_, dotIdx) => (
                <button
                  key={dotIdx}
                  type="button"
                  onClick={() => setSlideIndex(dotIdx)}
                  aria-label={`Show education photo ${dotIdx + 1}`}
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
        {/* Hero Header */}
        <section className="vb-card p-6 md:p-10" aria-label="Education overview">
          <span className="text-xs font-sans font-semibold uppercase tracking-wider text-[#e62e05] block mb-3">
            Academic Background
          </span>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[var(--vb-text)] mb-4 leading-[1.1]">
            Education &amp; Training
          </h1>

          <p className="text-base md:text-lg text-[var(--vb-text-muted)] leading-relaxed font-sans max-w-2xl mb-8">
            Bridging software engineering, 3D visualization, and game development across Bangladesh and the Netherlands.
          </p>

          <div className="grid grid-cols-2 gap-3 pt-6 border-t border-[var(--vb-border)]">
            <div className="rounded-[14px] bg-[var(--vb-card-inset)] border border-[var(--vb-border)] p-4">
              <div className="text-2xl sm:text-3xl font-extrabold text-[var(--vb-text)] leading-none">
                3.77
              </div>
              <div className="text-xs font-sans font-medium text-[var(--vb-text-muted)] mt-1.5">
                Current CGPA / 4.00
              </div>
            </div>

            <div className="rounded-[14px] bg-[var(--vb-card-inset)] border border-[var(--vb-border)] p-4">
              <div className="text-2xl sm:text-3xl font-extrabold text-[#e62e05] leading-none">
                2
              </div>
              <div className="text-xs font-sans font-medium text-[var(--vb-text-muted)] mt-1.5">
                Countries Studied
              </div>
            </div>
          </div>
        </section>

        {/* Degrees & Exchange */}
        <section className="flex flex-col gap-3" aria-label="Degrees and exchange programs">
          <div className="vb-card p-4 sm:px-6 flex items-center gap-2.5">
            <GraduationCap size={18} className="text-[#e62e05] shrink-0" />
            <h2 className="text-lg sm:text-xl font-bold tracking-tight text-[var(--vb-text)]">
              Academic Programs
            </h2>
          </div>

          <div className="vb-timeline-grid">
            {EDUCATIONS.map((edu) => (
              <article key={edu.degree} className="vb-timeline-card">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className="text-xs font-sans font-medium text-[#e62e05]">
                      {edu.period}
                    </span>
                    <h3 className="text-xl font-bold text-[var(--vb-text)] mt-1 leading-snug">
                      {edu.degree}
                    </h3>
                    <p className="text-sm font-semibold text-[var(--vb-text-muted)] mt-0.5">
                      {edu.institution} &bull; {edu.location}
                    </p>
                  </div>

                  <a
                    href={edu.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-sans font-semibold px-3.5 py-2 rounded-lg border border-[var(--vb-border)] text-[var(--vb-text)] hover:border-[#e62e05] hover:text-[#e62e05] transition-colors shrink-0"
                  >
                    <span>{edu.linkLabel}</span>
                    <ExternalLink size={12} />
                  </a>
                </div>

                <p className="text-xs font-sans font-semibold text-[var(--vb-text)] mt-3">
                  {edu.subtitle}
                </p>
                <p className="text-sm text-[var(--vb-text-muted)] leading-relaxed font-sans mt-1.5">
                  {edu.desc}
                </p>
                <p className="text-sm text-[var(--vb-text-muted)] leading-relaxed font-sans mt-2 pt-3 border-t border-[var(--vb-border)]">
                  <strong className="text-[var(--vb-text)] font-semibold">Key focus: </strong>
                  {edu.coursework}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Campus Leadership & Volunteering */}
        <section className="flex flex-col gap-3" aria-label="Volunteering and leadership">
          <div className="vb-card p-4 sm:px-6 flex items-center gap-2.5">
            <Users size={18} className="text-[#e62e05] shrink-0" />
            <h2 className="text-lg sm:text-xl font-bold tracking-tight text-[var(--vb-text)]">
              Volunteering &amp; Campus Leadership
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {VOLUNTEERING.map((vol) => (
              <article key={vol.title} className="vb-award-card">
                <div>
                  <span className="text-xs font-sans font-medium text-[var(--vb-text-muted)] block mb-1.5">
                    {vol.date}
                  </span>
                  <h3 className="text-lg font-bold text-[var(--vb-text)] leading-snug">
                    {vol.title}
                  </h3>
                  <p className="text-sm font-semibold text-[var(--vb-text)] mt-1">
                    {vol.role}
                  </p>
                  <p className="text-xs font-sans text-[var(--vb-text-muted)] mt-1.5 leading-relaxed">
                    {vol.dept}
                  </p>
                </div>

                <div className="pt-3 mt-4 border-t border-[var(--vb-border)] flex justify-end">
                  <a
                    href={vol.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-sans font-semibold text-[var(--vb-text)] hover:text-[#e62e05] transition-colors"
                  >
                    <span>View Record</span>
                    <ExternalLink size={12} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Next Step CTA */}
        <section className="vb-card p-6 md:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-[var(--vb-text)]">
              Looking for the full timeline?
            </h2>
            <p className="text-sm text-[var(--vb-text-muted)] font-sans mt-1">
              Check out my work experience or view my printable CV.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/experience"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[var(--vb-border)] bg-[var(--vb-card-inset)] text-[var(--vb-text)] font-semibold text-sm hover:border-[var(--vb-text)] transition-colors"
            >
              <span>Experience</span>
              <ArrowRight size={14} />
            </Link>
            <Link
              to="/cv"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#e62e05] text-white font-semibold text-sm hover:brightness-110 transition-all"
            >
              <span>View CV</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </section>
      </PortfolioLayout>
    </>
  );
}
