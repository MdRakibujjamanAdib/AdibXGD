import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, Briefcase, Rocket, MessageSquareQuote, ArrowRight } from 'lucide-react';
import PortfolioLayout from '../components/layout/PortfolioLayout';
import SEO from '../components/SEO';

const EXPERIENCE_GALLERY = [
  {
    src: encodeURI('/images/Work Experience.jpg'),
    alt: 'Md Rakibujjaman Adib work experience moment',
  },
  {
    src: encodeURI('/images/Work Experience (2).jpg'),
    alt: 'Game development and studio collaboration',
  },
  {
    src: encodeURI('/images/Work Experience (3).jpg'),
    alt: 'Creative technology project work',
  },
  {
    src: encodeURI('/images/Work Experience.png'),
    alt: 'Digital design and operations work',
  },
];

const WORK_EXPERIENCES = [
  {
    role: 'Erasmus+ Game Developer',
    company: '038GAMES, Windesheim UAS',
    location: 'Zwolle, Netherlands',
    period: '01/09/2026 – 25/01/2027',
    website: 'https://038games.nl/',
    points: [
      "Internship within Erasmus+ exchange semester at Windesheim's own game studio, working on a real client project.",
      'Develop and implement gameplay systems and mechanics in Unity (C#).',
      'Collaborate within a multidisciplinary team of developers, designers, and other creative roles.',
      'Translate creative concepts into functional gameplay, give technical input, and maintain game code, technical documentation, and project architecture.',
    ],
  },
  {
    role: 'Graphic Designer',
    company: 'Self-employed',
    location: 'Dhaka, Bangladesh',
    period: '01/03/2024 – 20/08/2026',
    website: 'https://adii.be',
    points: [
      'Created branding, digital assets, and commercial graphics for international clients.',
      'Managed graphic production for a UK-based e-commerce and on-demand printing client.',
      'Prepared scalable visual assets for both digital and print platforms.',
      'Ensured designs maintain consistent branding and production quality.',
    ],
  },
  {
    role: 'Anti-Hack Associate',
    company: 'GARENA FREE FIRE',
    location: 'Bangladesh, India & Nepal',
    period: '14/03/2022 – 22/01/2024',
    website: 'https://ff.garena.com/',
    points: [
      'Analyzed cheat files, tampered game clients, and potential security vulnerabilities.',
      "Worked with Garena's development team to investigate and report new exploits.",
      'Tested suspicious modifications to understand their behavior and impact.',
      'Supported the identification and banning of players using unauthorized tools across Bangladesh, India, and Nepal.',
    ],
  },
  {
    role: 'Social Media Manager',
    company: 'GARENA FREE FIRE',
    location: 'Bangladesh',
    period: '14/11/2020 – 14/11/2023',
    website: 'https://ff.garena.com/',
    points: [
      'Managed Free Fire community platforms and player communications in Bangladesh (500k+ engagement).',
      'Gathered and communicated actionable player feedback to internal teams.',
      'Supported localization through in-game translation and copywriting.',
      'Coordinated local community meetups and events with international guests.',
    ],
  },
];

const KEY_PROJECTS = [
  {
    title: 'MCT Labs AI',
    period: '10/02/2025 – 15/03/2025',
    link: 'https://mctlabs.vercel.app/',
    points: [
      'Founded and built a full-stack AI creative platform integrating chat, image, video, and 3D generation.',
      'Built a prompt-to-code website builder with real-time HTML, CSS, and JavaScript preview for natural-language website generation.',
      'Launched the platform as a department-level beta initiative for the Department of MCT at DIU.',
    ],
  },
  {
    title: 'GREEN D',
    period: '07/10/2025 – 30/11/2025',
    link: 'https://greend.vercel.app/',
    points: [
      'Developed an IoT-based smart home platform integrating real-time environmental data and automated control of high-energy devices.',
      'Built three carbon-tracking components covering household energy, food emissions, and transportation.',
      'Integrated OCR, location services, IoT automation, and AI analytics into a single end-to-end sustainability platform.',
    ],
  },
];

const RECOMMENDATIONS = [
  {
    name: 'Mr. Md. Salah Uddin',
    role: 'Assistant Professor & Head, Dept. of Multimedia and Creative Technology',
    note: 'Head of my department, who has worked closely with me on academic initiatives and projects.',
  },
  {
    name: 'Mir Rasel Ahmed',
    role: 'Ex-Garena (Regional Manager) • Digital Marketing, Growth & Engagement',
    note: 'My mentor, who gave me my first professional opportunity at Garena Free Fire.',
    link: 'https://mirrasel.com/',
  },
];

export default function Experience() {
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % EXPERIENCE_GALLERY.length);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <SEO
        title="Work Experience"
        description="Work experience of Md Rakibujjaman Adib across 038GAMES (Windesheim UAS), freelance graphic design, and Garena Free Fire (Anti-Hack Associate & Social Media Manager)."
      />

      <PortfolioLayout
        pageLabel="Experience"
        showcaseChildren={
          <div className="relative w-full h-full overflow-hidden select-none bg-[var(--vb-bg)]">
            <AnimatePresence initial={false}>
              <motion.img
                key={EXPERIENCE_GALLERY[slideIndex].src}
                src={EXPERIENCE_GALLERY[slideIndex].src}
                alt={EXPERIENCE_GALLERY[slideIndex].alt}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 w-full h-full object-cover object-top"
              />
            </AnimatePresence>

            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/10 z-20">
              {EXPERIENCE_GALLERY.map((_, dotIdx) => (
                <button
                  key={dotIdx}
                  type="button"
                  onClick={() => setSlideIndex(dotIdx)}
                  aria-label={`Show experience photo ${dotIdx + 1}`}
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
        <section className="vb-card p-6 md:p-10" aria-label="Experience overview">
          <span className="text-xs font-sans font-semibold uppercase tracking-wider text-[#e62e05] block mb-3">
            Career Timeline
          </span>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[var(--vb-text)] mb-4 leading-[1.1]">
            Work Experience
          </h1>

          <p className="text-base md:text-lg text-[var(--vb-text-muted)] leading-relaxed font-sans max-w-2xl mb-8">
            From managing a 500k+ Garena Free Fire community and game security ops to shipping international design work and building a VR game in the Netherlands.
          </p>

          <div className="grid grid-cols-3 gap-3 pt-6 border-t border-[var(--vb-border)]">
            <div className="rounded-[14px] bg-[var(--vb-card-inset)] border border-[var(--vb-border)] p-4">
              <div className="text-2xl sm:text-3xl font-extrabold text-[var(--vb-text)] leading-none">
                6+
              </div>
              <div className="text-xs font-sans font-medium text-[var(--vb-text-muted)] mt-1.5">
                Years Active
              </div>
            </div>

            <div className="rounded-[14px] bg-[var(--vb-card-inset)] border border-[var(--vb-border)] p-4">
              <div className="text-2xl sm:text-3xl font-extrabold text-[#e62e05] leading-none">
                4
              </div>
              <div className="text-xs font-sans font-medium text-[var(--vb-text-muted)] mt-1.5">
                Roles Held
              </div>
            </div>

            <div className="rounded-[14px] bg-[var(--vb-card-inset)] border border-[var(--vb-border)] p-4">
              <div className="text-2xl sm:text-3xl font-extrabold text-[var(--vb-text)] leading-none">
                500k+
              </div>
              <div className="text-xs font-sans font-medium text-[var(--vb-text-muted)] mt-1.5">
                Community Reach
              </div>
            </div>
          </div>
        </section>

        {/* Roles Timeline */}
        <section className="flex flex-col gap-3" aria-label="Work experience roles">
          <div className="vb-card p-4 sm:px-6 flex items-center gap-2.5">
            <Briefcase size={18} className="text-[#e62e05] shrink-0" />
            <h2 className="text-lg sm:text-xl font-bold tracking-tight text-[var(--vb-text)]">
              Roles &amp; Responsibilities
            </h2>
          </div>

          <div className="vb-timeline-grid">
            {WORK_EXPERIENCES.map((exp) => (
              <article key={`${exp.company}-${exp.role}`} className="vb-timeline-card">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className="text-xs font-sans font-medium text-[#e62e05]">
                      {exp.period}
                    </span>
                    <h3 className="text-xl font-bold text-[var(--vb-text)] mt-1 leading-snug">
                      {exp.role}
                    </h3>
                    <p className="text-sm font-semibold text-[var(--vb-text-muted)] mt-0.5">
                      {exp.company} &bull; {exp.location}
                    </p>
                  </div>

                  <a
                    href={exp.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-sans font-semibold px-3.5 py-2 rounded-lg border border-[var(--vb-border)] text-[var(--vb-text)] hover:border-[#e62e05] hover:text-[#e62e05] transition-colors shrink-0"
                  >
                    <span>Visit Website</span>
                    <ExternalLink size={12} />
                  </a>
                </div>

                <ul className="space-y-2 text-sm text-[var(--vb-text-muted)] leading-relaxed font-sans mt-4 pt-3 border-t border-[var(--vb-border)]">
                  {exp.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <span className="text-[#e62e05] mt-1 shrink-0">&bull;</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* Key Initiatives */}
        <section className="flex flex-col gap-3" aria-label="Key initiatives">
          <div className="vb-card p-4 sm:px-6 flex items-center gap-2.5">
            <Rocket size={18} className="text-[#e62e05] shrink-0" />
            <h2 className="text-lg sm:text-xl font-bold tracking-tight text-[var(--vb-text)]">
              Key Initiatives &amp; Ventures
            </h2>
          </div>

          <div className="vb-award-grid">
            {KEY_PROJECTS.map((proj) => (
              <article key={proj.title} className="vb-award-card">
                <div>
                  <span className="text-xs font-sans font-medium text-[var(--vb-text-muted)] block mb-1.5">
                    {proj.period}
                  </span>
                  <h3 className="text-lg font-bold text-[var(--vb-text)] mb-3">
                    {proj.title}
                  </h3>
                  <ul className="space-y-1.5 text-sm text-[var(--vb-text-muted)] leading-relaxed font-sans">
                    {proj.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <span className="text-[#e62e05] mt-1 shrink-0">&bull;</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 mt-4 border-t border-[var(--vb-border)] flex justify-end">
                  <a
                    href={proj.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-sans font-semibold text-[var(--vb-text)] hover:text-[#e62e05] transition-colors"
                  >
                    <span>Visit Project</span>
                    <ExternalLink size={12} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Recommendations */}
        <section className="flex flex-col gap-3" aria-label="Recommendations">
          <div className="vb-card p-4 sm:px-6 flex items-center gap-2.5">
            <MessageSquareQuote size={18} className="text-[#e62e05] shrink-0" />
            <h2 className="text-lg sm:text-xl font-bold tracking-tight text-[var(--vb-text)]">
              References
            </h2>
          </div>

          <div className="vb-award-grid">
            {RECOMMENDATIONS.map((ref) => (
              <article key={ref.name} className="vb-award-card">
                <div>
                  <h3 className="text-lg font-bold text-[var(--vb-text)] leading-snug">
                    {ref.name}
                  </h3>
                  <p className="text-xs font-sans font-medium text-[#e62e05] mt-1">
                    {ref.role}
                  </p>
                  <p className="text-sm text-[var(--vb-text-muted)] leading-relaxed font-sans mt-2.5">
                    {ref.note}
                  </p>
                </div>

                <div className="pt-3 mt-4 border-t border-[var(--vb-border)] text-xs font-sans text-[var(--vb-text-muted)] flex items-center justify-between gap-2">
                  <span>Contact available upon request</span>
                  {ref.link && (
                    <a
                      href={ref.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[var(--vb-text)] hover:text-[#e62e05] transition-colors shrink-0"
                    >
                      <span>Website</span>
                      <ExternalLink size={11} />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="vb-card p-6 md:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-[var(--vb-text)]">
              Need a printable copy?
            </h2>
            <p className="text-sm text-[var(--vb-text-muted)] font-sans mt-1">
              Open my printable CV to view or save as PDF.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/education"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[var(--vb-border)] bg-[var(--vb-card-inset)] text-[var(--vb-text)] font-semibold text-sm hover:border-[var(--vb-text)] transition-colors"
            >
              <span>Education</span>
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
