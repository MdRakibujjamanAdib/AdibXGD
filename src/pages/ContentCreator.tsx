import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  Camera,
  Check,
  Compass,
  Eye,
  Gamepad2,
  Globe,
  GraduationCap,
  Lightbulb,
  Linkedin,
  Mail,
  Monitor,
  Palette,
  Plane,
  Play,
  TrendingUp,
  X,
} from 'lucide-react';
import SEO from '../components/SEO';
import StudioNav from '../components/layout/StudioNav';
import { usePortfolioTheme } from '../hooks/usePortfolioTheme';
import { personalInfo } from '../data/content';
import { blogs } from '../data/blogs';

const YOUTUBE_URL = 'https://www.youtube.com/@AdibAKoyKi';
const FACEBOOK_URL = 'https://www.facebook.com/AdibAKoyKi/';
const FEATURED_REEL_URL = 'https://www.instagram.com/p/DgcxnRio7H9/';

interface ContentTopic {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  keywords: string[];
  description: string;
}

const CONTENT_TOPICS: ContentTopic[] = [
  {
    id: 'travel',
    label: 'Travel',
    icon: Plane,
    keywords: ['travel', 'paris', 'switzerland', 'germany', 'europe', 'netherlands'],
    description: 'Visual diaries and weekend trips across Europe.',
  },
  {
    id: 'study-abroad',
    label: 'Study Abroad',
    icon: GraduationCap,
    keywords: ['erasmus', 'scholarship', 'netherlands', 'windesheim', 'international'],
    description: 'Guides on scholarships, exchange semesters, and student life.',
  },
  {
    id: 'game-dev',
    label: 'Game Dev',
    icon: Gamepad2,
    keywords: ['game', 'unity', '038games', 'serious', '3d'],
    description: 'Behind-the-scenes from building serious games in Unity.',
  },
  {
    id: 'tech-ai',
    label: 'Tech & AI',
    icon: Monitor,
    keywords: ['ai', 'automation', 'coding', 'multimodal', 'creative technologist'],
    description: 'AI workflows, automation systems, and creative technology.',
  },
  {
    id: 'design',
    label: 'Design',
    icon: Palette,
    keywords: ['design', 'brand', 'logo', 'inspiration', 'vray', 'lighting'],
    description: 'Branding, visual storytelling, and 3D lighting breakdowns.',
  },
  {
    id: 'vlogs',
    label: 'Vlogs',
    icon: Camera,
    keywords: ['journey', 'experience', 'international', 'netherlands', 'erasmus'],
    description: 'Day-in-the-life clips and candid reflections on the road.',
  },
  {
    id: 'life-lessons',
    label: 'Life Lessons',
    icon: Lightbulb,
    keywords: ['inspiration', 'teamwork', 'journey', 'experience'],
    description: 'Honest notes on growth, teamwork, and moving abroad.',
  },
  {
    id: 'europe-life',
    label: 'Europe Life',
    icon: Globe,
    keywords: ['netherlands', 'europe', 'erasmus', 'windesheim', 'international'],
    description: 'Adapting to Dutch culture, campuses, and everyday life.',
  },
];

const ABOUT_HIGHLIGHTS = [
  'Travel Vlogs & International Life',
  'Tech & Game Development',
  'Study Tips & Scholarships',
  'Personal Growth & Motivation',
];

function YouTubeIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

function InstagramIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function AnimatedCounter({
  target,
  suffix = '',
  duration = 1400,
}: {
  target: number;
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const prefersReducedMotion = useReducedMotion();
  // Initialize to `target` so SSR/prerendered HTML and no-JS crawlers see the real number.
  const [value, setValue] = useState(target);

  useEffect(() => {
    if (!isInView) return;
    if (prefersReducedMotion) {
      setValue(target);
      return;
    }

    let frameId = 0;
    const startTime = performance.now();
    setValue(0);

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Smooth easeOutExpo curve
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setValue(Math.round(target * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, target, duration, prefersReducedMotion]);

  return (
    <span ref={ref}>
      {value.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function ContentCreator() {
  const [dark, setDark] = usePortfolioTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);
  const [videoModalOpen, setVideoModalOpen] = useState(false);

  const selectedTopic = useMemo(
    () => CONTENT_TOPICS.find((t) => t.id === selectedTopicId) ?? null,
    [selectedTopicId]
  );

  const matchingBlogs = useMemo(() => {
    if (!selectedTopic) return [];
    const lowerKeywords = selectedTopic.keywords.map((k) => k.toLowerCase());
    return blogs
      .filter((blog) => {
        const haystack = [blog.title, blog.summary, blog.category, ...(blog.tags || [])]
          .join(' ')
          .toLowerCase();
        return lowerKeywords.some((kw) => haystack.includes(kw));
      })
      .slice(0, 3);
  }, [selectedTopic]);

  const handleTopicClick = (topicId: string) => {
    setSelectedTopicId((prev) => (prev === topicId ? null : topicId));
  };

  return (
    <>
      <SEO
        title="Content Creator | AdibAKoyKi"
        description="Official creator portfolio of Md Rakibujjaman Adib (AdibAKoyKi) — 3,000,000+ views in the last 30 days and 10,000+ combined followers across Facebook, Instagram, and YouTube. Travel vlogs, Erasmus scholarship guides, tech insights, and brand collaborations."
        url="https://adii.be/cc"
        image="https://adii.be/images/blog/my-erasmus-scholarship-journey-netherlands.webp"
        customKeywords={[
          'AdibAKoyKi',
          'adibakoyki',
          'Content Creator',
          'Brand Collaborations',
          'Erasmus Scholarship',
          'International Student Vlog',
          'Europe Travel Vlogs',
          'Game Developer',
          'Creative Technologist',
        ]}
      />

      <div
        className="min-h-screen w-full overflow-x-clip transition-colors duration-300 font-sans"
        style={{
          backgroundColor: 'var(--vb-bg)',
          color: 'var(--vb-text)',
          padding: 'var(--vb-gap)',
        }}
      >
        {/* Existing Website Navigation, Mobile Menu & Viewport Frame */}
        <StudioNav
          dark={dark}
          setDark={setDark}
          menuOpen={menuOpen}
          setMenuOpen={setMenuOpen}
        />

        <div className="flex flex-col gap-3">
          {/* Hero Card */}
          <section className="relative w-full overflow-hidden rounded-[var(--vb-radius)] border border-black/[0.06] dark:border-white/[0.08] bg-gradient-to-br from-[#f8f9fc] via-[#f0f3f8] to-[#e4ecf8] dark:from-[#0b0e14] dark:via-[#10151f] dark:to-[#131b28] text-[#0e1011] dark:text-white">
            {/* Full-bleed atmospheric desktop background layers */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden"
            >
              {/* Wide Dutch canal & windmill background spanning center to right (tablet/desktop only) */}
              <img
                src="/images/hero-canal.jpg"
                alt=""
                className="hidden sm:block w-full h-full object-cover object-[72%_55%] opacity-38 dark:opacity-25 grayscale contrast-105"
                style={{
                  maskImage:
                    'linear-gradient(to right, transparent 0%, transparent 22%, rgba(0,0,0,0.45) 45%, rgba(0,0,0,0.95) 75%, black 100%)',
                  WebkitMaskImage:
                    'linear-gradient(to right, transparent 0%, transparent 22%, rgba(0,0,0,0.45) 45%, rgba(0,0,0,0.95) 75%, black 100%)',
                }}
              />
              {/* Soft alpine sky glow blended into upper right edge */}
              <img
                src="/images/travel/md-rakibujjaman-adib-switzerland-edited.webp"
                alt=""
                className="hidden lg:block absolute top-0 right-0 w-[55%] h-full object-cover object-[50%_18%] opacity-22 dark:opacity-18 mix-blend-multiply dark:mix-blend-screen"
                style={{
                  maskImage:
                    'radial-gradient(ellipse 85% 90% at 88% 35%, black 20%, transparent 75%)',
                  WebkitMaskImage:
                    'radial-gradient(ellipse 85% 90% at 88% 35%, black 20%, transparent 75%)',
                }}
              />
              {/* Mobile soft blurred landscape band matching mobile hero reference */}
              <img
                src="/images/travel/md-rakibujjaman-adib-switzerland-edited.webp"
                alt=""
                className="sm:hidden absolute inset-x-0 top-[14%] h-[58%] w-full object-cover object-[50%_30%] opacity-55 dark:opacity-35 blur-[2px] scale-105"
                style={{
                  maskImage:
                    'linear-gradient(to bottom, transparent 0%, black 25%, black 68%, transparent 100%)',
                  WebkitMaskImage:
                    'linear-gradient(to bottom, transparent 0%, black 25%, black 68%, transparent 100%)',
                }}
              />
              {/* Crisp readability gradient over left copy area */}
              <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-[#f8f9fc] via-[#f4f6fb]/88 to-transparent dark:from-[#0b0e14] dark:via-[#0b0e14]/85 dark:to-transparent" />
              {/* Mobile soft bottom fade into headline */}
              <div className="sm:hidden absolute inset-x-0 bottom-0 h-[48%] bg-gradient-to-t from-[#f8f9fc] via-[#f8f9fc]/92 to-transparent dark:from-[#0b0e14] dark:via-[#0b0e14]/92 dark:to-transparent" />
              {/* Ambient radial glow */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_30%,rgba(147,183,240,0.24),transparent_48%)] dark:bg-[radial-gradient(circle_at_78%_30%,rgba(59,130,246,0.16),transparent_48%)]" />
            </div>

            {/* Mobile-only centered pill sitting in the gap between ADIB/Toggle tab and Menu tab */}
            <div className="sm:hidden absolute top-0 left-0 right-0 h-[41px] pl-[144px] pr-[78px] flex items-center justify-center z-30 pointer-events-none">
              <div className="inline-flex items-center justify-center gap-1.5 w-full h-[30px] px-3 rounded-full bg-white/95 dark:bg-white/10 border border-black/[0.08] dark:border-white/[0.14] shadow-sm whitespace-nowrap">
                <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#131720] dark:bg-white text-white dark:text-[#131720] shrink-0">
                  <Play className="w-2.5 h-2.5 fill-current ml-[1px]" />
                </span>
                <span className="text-[12px] font-semibold text-[#1e232c] dark:text-white tracking-tight leading-none">
                  Content Creator
                </span>
              </div>
            </div>

            <div className="relative max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-14 pt-12 sm:pt-24 lg:pt-20">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 sm:gap-8 lg:gap-4 items-end min-h-[420px] lg:min-h-[540px] xl:min-h-[580px]">
                {/* Left Copy Column */}
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className="order-2 lg:order-1 lg:col-span-5 -mt-16 sm:mt-0 pb-7 lg:pb-20 z-30"
                >
                  <div className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-white/10 border border-black/[0.06] dark:border-white/[0.12] shadow-sm mb-5">
                    <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#131720] dark:bg-white text-white dark:text-[#131720]">
                      <Play className="w-2.5 h-2.5 fill-current ml-0.5" />
                    </span>
                    <span className="text-[12.5px] font-semibold text-[#1e232c] dark:text-white tracking-tight">
                      Content Creator
                    </span>
                  </div>

                  <h1 className="text-[34px] sm:text-[52px] xl:text-[62px] font-bold tracking-[-0.035em] leading-[1.06] text-[#0e1011] dark:text-white mb-4 sm:mb-5">
                    Creating Content.
                    <br />
                    Sharing My Journey.
                  </h1>

                  <p className="text-[15px] sm:text-[17.5px] leading-[1.55] text-[#3a414d] dark:text-white/75 max-w-[490px] mb-6 sm:mb-7">
                    From travel vlogs to tech insights, I create content about education,
                    technology and life as an international student.
                  </p>

                  {/* Social Icons + CTA */}
                  <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                    <div className="flex items-center gap-2 sm:gap-2.5">
                      <a
                        href={FACEBOOK_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Facebook"
                        className="w-10 h-10 rounded-xl bg-white dark:bg-white/10 border border-black/[0.06] dark:border-white/[0.12] shadow-[0_4px_14px_rgba(15,23,42,0.06)] flex items-center justify-center text-[#1877F2] hover:-translate-y-0.5 transition-transform"
                      >
                        <FacebookIcon className="w-[19px] h-[19px]" />
                      </a>
                      <a
                        href={personalInfo.social.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Instagram"
                        className="w-10 h-10 rounded-xl bg-white dark:bg-white/10 border border-black/[0.06] dark:border-white/[0.12] shadow-[0_4px_14px_rgba(15,23,42,0.06)] flex items-center justify-center hover:-translate-y-0.5 transition-transform"
                      >
                        <span className="w-6 h-6 rounded-lg bg-gradient-to-tr from-[#feda75] via-[#d62976] to-[#4f5bd5] flex items-center justify-center text-white">
                          <InstagramIcon className="w-4 h-4" />
                        </span>
                      </a>
                      <a
                        href={YOUTUBE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="YouTube"
                        className="w-10 h-10 rounded-xl bg-white dark:bg-white/10 border border-black/[0.06] dark:border-white/[0.12] shadow-[0_4px_14px_rgba(15,23,42,0.06)] flex items-center justify-center text-[#ff0000] hover:-translate-y-0.5 transition-transform"
                      >
                        <YouTubeIcon className="w-5 h-5" />
                      </a>
                    </div>

                    <span className="w-px h-7 bg-black/15 dark:bg-white/20 mx-0.5 sm:mx-1.5" aria-hidden="true" />

                    <a
                      href={personalInfo.social.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 h-10 sm:h-11 px-4 sm:px-5 rounded-full bg-white/90 dark:bg-white/10 border border-[#0e1011]/25 dark:border-white/25 text-[13px] sm:text-[14px] font-medium text-[#0e1011] dark:text-white hover:bg-[#0e1011] hover:text-white dark:hover:bg-white dark:hover:text-[#0e1011] transition-all"
                    >
                      <span>Follow My Journey</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </motion.div>

                {/* Right Visual Collage Column */}
                <div className="order-1 lg:order-2 lg:col-span-7 relative h-[410px] sm:h-[460px] lg:h-[540px] xl:h-[580px] flex items-end justify-center lg:justify-end select-none">
                  {/* Honours & Awards photo card (upper right, clear of badge & Switzerland) */}
                  <motion.div
                    initial={{ opacity: 0, rotate: 12, y: 16 }}
                    animate={{ opacity: 1, rotate: 6, y: 0 }}
                    transition={{ duration: 0.65, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                    className="hidden sm:block absolute right-[12%] lg:right-[15%] top-[8%] w-[160px] lg:w-[190px] xl:w-[210px] aspect-[4/3] bg-white p-1.5 rounded-[4px] shadow-[0_14px_34px_rgba(15,23,42,0.18)] overflow-hidden z-10"
                  >
                    <img
                      src={encodeURI('/images/Honours & Awards (3).jpg')}
                      alt="Honours and Awards — Md Rakibujjaman Adib receiving award crest and certificate"
                      className="w-full h-full object-cover object-top"
                    />
                  </motion.div>

                  {/* Dashed flight arc & aligned plane icon (same SVG coordinate space) */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 280 125"
                    className="pointer-events-none absolute right-[0%] sm:right-[18%] top-[2%] sm:top-[0%] w-[205px] sm:w-[240px] lg:w-[260px] h-[92px] sm:h-[108px] lg:h-[116px] z-20"
                    fill="none"
                  >
                    <path
                      d="M12 114 C 66 28, 146 66, 232 22"
                      className="text-[#3a4a63]/55 dark:text-white/45"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeDasharray="5 6"
                      strokeLinecap="round"
                    />
                    {/* Clean iconic commercial airplane silhouette aligned along curve tangent */}
                    <g
                      transform="translate(232, 22) rotate(-22) translate(-12, -12) scale(1.05)"
                      className="text-[#0e1011] dark:text-white"
                      fill="currentColor"
                    >
                      <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" transform="rotate(90 12 12)" />
                    </g>
                  </svg>

                  {/* Upper-left Louvre Museum polaroid (desktop) */}
                  <motion.div
                    initial={{ opacity: 0, rotate: -14, y: 20 }}
                    animate={{ opacity: 1, rotate: -10, y: 0 }}
                    transition={{ duration: 0.65, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
                    className="hidden lg:block absolute left-[-1%] top-[10%] w-[170px] xl:w-[195px] aspect-[4/3] bg-white p-1.5 rounded-[4px] shadow-[0_14px_34px_rgba(15,23,42,0.16)] z-10"
                  >
                    <img
                      src="/images/travel/md-rakibujjaman-adib-mona-lisa-louvre-paris-edited.webp"
                      alt="Adib at the Louvre Museum in Paris"
                      className="w-full h-full object-cover object-center"
                    />
                  </motion.div>

                  {/* Lower-left tilted polaroid card (Germany) */}
                  <motion.div
                    initial={{ opacity: 0, rotate: -10, y: 20 }}
                    animate={{ opacity: 1, rotate: -7, y: 0 }}
                    transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute left-0 sm:left-[4%] lg:left-[2%] top-[30%] sm:top-auto sm:bottom-[10%] w-[124px] sm:w-[190px] xl:w-[215px] aspect-[4/3] bg-white p-1 sm:p-1.5 rounded-[4px] shadow-[0_14px_34px_rgba(15,23,42,0.18)] z-10"
                  >
                    <img
                      src="/images/travel/md-rakibujjaman-adib-germany-edited.webp"
                      alt="Adib traveling in Germany"
                      className="w-full h-full object-cover object-top"
                    />
                  </motion.div>

                  {/* Far-right peek polaroid card (Switzerland) */}
                  <motion.div
                    initial={{ opacity: 0, rotate: 14, y: 20 }}
                    animate={{ opacity: 1, rotate: 9, y: 0 }}
                    transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                    className="hidden md:block absolute -right-2 lg:right-[-1%] top-[23%] w-[155px] lg:w-[175px] xl:w-[195px] aspect-[4/3] bg-white p-1.5 rounded-[4px] shadow-[0_16px_40px_rgba(15,23,42,0.22)] z-10"
                  >
                    <img
                      src="/images/travel/md-rakibujjaman-adib-switzerland-edited.webp"
                      alt="Adib in Switzerland"
                      className="w-full h-full object-cover object-top"
                    />
                  </motion.div>

                  {/* Lower-right tilted polaroid card (Eiffel Tower night — open right space) */}
                  <motion.div
                    initial={{ opacity: 0, rotate: 8, y: 20 }}
                    animate={{ opacity: 1, rotate: 6, y: 0 }}
                    transition={{ duration: 0.65, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute right-0 sm:right-[4%] lg:right-[3%] top-[20%] sm:top-auto sm:bottom-[19%] w-[128px] sm:w-[195px] xl:w-[215px] aspect-[4/3] bg-white p-1 sm:p-1.5 rounded-[4px] shadow-[0_16px_38px_rgba(15,23,42,0.22)] z-10"
                  >
                    <img
                      src="/images/travel/md-rakibujjaman-adib-eiffel-tower-paris-night.webp"
                      alt="Adib in front of the Eiffel Tower at night"
                      className="w-full h-full object-cover object-top"
                    />
                  </motion.div>

                  {/* Tilted handwritten-style label badge (tucked neatly top-right edge) */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9, rotate: -10 }}
                    animate={{ opacity: 1, scale: 1, rotate: -6 }}
                    transition={{ duration: 0.5, delay: 0.25 }}
                    className="hidden sm:block absolute right-[0%] top-[2%] bg-white/95 dark:bg-[#161c26]/95 border border-black/[0.06] dark:border-white/[0.12] px-3.5 py-1.5 rounded-lg shadow-[0_10px_28px_rgba(15,23,42,0.12)] z-30"
                  >
                    <p className="text-[13.5px] font-bold italic leading-[1.15] text-[#111827] dark:text-white tracking-tight text-center">
                      Education
                      <br />
                      Tech &amp; Travel
                    </p>
                  </motion.div>

                  {/* Foreground Cutout Portrait */}
                  <motion.img
                    src="/images/adib-cutout.png"
                    alt="Md Rakibujjaman Adib — Content Creator"
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                    className="relative z-20 h-[86%] sm:h-[95%] w-auto object-contain object-bottom drop-shadow-[0_22px_34px_rgba(15,23,42,0.2)] mr-0 sm:mr-14 lg:mr-36 xl:mr-44 [mask-image:linear-gradient(to_bottom,black_62%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_62%,transparent_100%)] lg:[mask-image:none] lg:[-webkit-mask-image:none]"
                  />

                  {/* Floating Stat Card */}
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute right-0 bottom-[26%] sm:bottom-4 z-30 bg-white/95 dark:bg-[#151b24]/95 backdrop-blur-md border border-black/[0.05] dark:border-white/[0.1] rounded-2xl px-3.5 sm:px-4 py-2.5 sm:py-3 shadow-[0_14px_34px_rgba(15,23,42,0.12)]"
                  >
                    <TrendingUp className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#0e1011] dark:text-white mb-0.5 sm:mb-1" strokeWidth={2} />
                    <p className="text-[20px] sm:text-[26px] font-bold leading-none tracking-[-0.03em] text-[#0e1011] dark:text-white tabular-nums">
                      <AnimatedCounter target={10000} suffix="+" duration={1400} />
                    </p>
                    <p className="text-[10px] sm:text-[11px] font-medium text-[#525866] dark:text-white/65 mt-0.5 sm:mt-1 whitespace-nowrap">
                      Combined Followers
                    </p>
                  </motion.div>
                </div>
              </div>
            </div>
          </section>

          {/* Main 3-Column Bento Content Section */}
          <section className="w-full rounded-[var(--vb-radius)] border border-black/[0.06] dark:border-white/[0.08] bg-[#f6f7fa] dark:bg-[#0d0d0d] px-5 sm:px-10 lg:px-14 py-8 sm:py-10">
            <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-7 items-center">
            {/* Column 1: About My Content */}
            <div className="lg:col-span-3 relative">
              {/* Subtle faded globe ring accent */}
              <Globe
                aria-hidden="true"
                className="pointer-events-none hidden lg:block absolute -right-12 -bottom-6 w-48 h-48 text-black/[0.035] dark:text-white/[0.04]"
                strokeWidth={0.8}
              />

              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-4">
                  <h2 className="text-[21px] font-bold tracking-[-0.02em] text-[#0e1011] dark:text-white whitespace-nowrap">
                    About My Content
                  </h2>
                  <span className="h-px flex-1 bg-black/15 dark:bg-white/15" aria-hidden="true" />
                </div>

                <p className="text-[14px] leading-[1.6] text-[#3a414d] dark:text-white/75 mb-5">
                  I share real experiences, useful tips and creative ideas — from studying
                  in Europe to exploring new technologies and cultures.
                </p>

                <ul className="space-y-2.5 mb-6">
                  {ABOUT_HIGHLIGHTS.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-[13.5px] font-medium text-[#1c212b] dark:text-white/90"
                    >
                      <span className="w-[18px] h-[18px] rounded-full bg-[#131720] dark:bg-white text-white dark:text-[#131720] flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3" strokeWidth={2.75} />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to="/blogs"
                  className="inline-flex items-center gap-2 h-10 px-5 rounded-full border border-[#0e1011]/25 dark:border-white/25 bg-white/70 dark:bg-white/5 text-[13.5px] font-medium text-[#0e1011] dark:text-white hover:bg-[#0e1011] hover:text-white dark:hover:bg-white dark:hover:text-[#0e1011] transition-all"
                >
                  <span>Explore More</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Column 2: Featured Video Card */}
            <div className="lg:col-span-5">
              <a
                href={FEATURED_REEL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block w-full aspect-[16/10] rounded-[20px] overflow-hidden shadow-[0_20px_50px_rgba(15,23,42,0.16)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.55)] text-left focus:outline-none focus:ring-2 focus:ring-[#0e1011]/30 dark:focus:ring-white/40 cursor-pointer"
                aria-label="Watch featured reel: Backbencher to Erasmus Scholar (opens Instagram)"
              >
                <img
                  src="/images/blog/adib-erasmus-cover.jpg"
                  alt="Featured video: Backbencher to Erasmus Scholar"
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                {/* Blue/dark editorial gradient overlay */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#070d1f]/95 via-[#0b132b]/35 to-[#0b132b]/20"
                />

                {/* Top-left badge */}
                <div className="absolute top-4 left-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-black/55 backdrop-blur-md text-white text-[12px] font-semibold border border-white/15">
                  <span className="inline-flex items-center justify-center w-5 h-3.5 rounded-[4px] bg-[#ff0000]">
                    <Play className="w-2.5 h-2.5 fill-current text-white ml-[1px]" />
                  </span>
                  <span>Featured Video</span>
                </div>

                {/* Play Button (upper-right area so it stays clear of the title) */}
                <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[85%] flex items-center justify-center pointer-events-none">
                  <span className="w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-white/95 text-[#0e1011] shadow-[0_10px_28px_rgba(0,0,0,0.42)] flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                    <Play className="w-5 h-5 sm:w-6 sm:h-6 fill-current ml-0.5" />
                  </span>
                </span>

                {/* Bottom headline + yellow highlight title */}
                <div className="absolute inset-x-3.5 sm:inset-x-5 bottom-11 sm:bottom-12 pointer-events-none select-none flex flex-col items-start">
                  <div className="flex items-baseline gap-1.5 sm:gap-2">
                    <span className="text-[19px] sm:text-[26px] font-black uppercase italic leading-none text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.75)] tracking-[-0.02em]">
                      Backbencher
                    </span>
                    <span className="text-[10.5px] sm:text-[13px] font-extrabold uppercase tracking-[0.14em] text-white/90 bg-white/15 backdrop-blur-sm px-1.5 sm:px-2 py-0.5 rounded-full border border-white/20">
                      to
                    </span>
                  </div>
                  <div className="inline-block mt-1 sm:mt-1.5 -rotate-[1.5deg] bg-[#facc15] text-[#0e1011] px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-[5px] shadow-[0_6px_18px_rgba(0,0,0,0.4)]">
                    <span className="text-[15px] sm:text-[21px] font-black uppercase italic tracking-tight leading-none">
                      Erasmus Scholar
                    </span>
                  </div>
                </div>

                {/* Bottom-left metadata pills */}
                <div className="absolute bottom-3.5 left-4 flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-md text-white text-[11.5px] font-semibold">
                    <Play className="w-3 h-3 fill-current" />
                    1:21
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-md text-white text-[11.5px] font-semibold">
                    <Eye className="w-3 h-3" />
                    600K views
                  </span>
                </div>
              </a>
            </div>

            {/* Column 3: Content Topics */}
            <div className="lg:col-span-4">
              <div className="flex items-center gap-3 mb-5">
                <h2 className="text-[21px] font-bold tracking-[-0.02em] text-[#0e1011] dark:text-white whitespace-nowrap">
                  Content Topics
                </h2>
                <span className="h-px flex-1 bg-black/15 dark:bg-white/15" aria-hidden="true" />
              </div>

              <div className="flex flex-wrap gap-2.5">
                {CONTENT_TOPICS.map((topic) => {
                  const Icon = topic.icon;
                  const active = selectedTopicId === topic.id;
                  return (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => handleTopicClick(topic.id)}
                      aria-pressed={active}
                      className={`inline-flex items-center gap-2 h-10 px-4 rounded-full border text-[13.5px] font-medium transition-all cursor-pointer ${
                        active
                          ? 'bg-[#131720] text-white border-[#131720] dark:bg-white dark:text-[#0e1011] dark:border-white shadow-sm'
                          : 'bg-white dark:bg-white/[0.06] text-[#1c212b] dark:text-white/90 border-black/[0.08] dark:border-white/[0.12] hover:border-black/25 dark:hover:border-white/30 hover:-translate-y-0.5 shadow-[0_2px_8px_rgba(15,23,42,0.04)]'
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0" strokeWidth={1.8} />
                      <span>{topic.label}</span>
                    </button>
                  );
                })}

                <Link
                  to="/blogs"
                  className="inline-flex items-center gap-1.5 h-10 px-4 rounded-full border border-black/[0.1] dark:border-white/[0.15] bg-white/80 dark:bg-white/[0.04] text-[13.5px] font-medium text-[#1c212b] dark:text-white hover:bg-[#131720] hover:text-white dark:hover:bg-white dark:hover:text-[#0e1011] transition-all"
                >
                  <span>More</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Interactive Selected Topic Strip (only shown when a topic pill is clicked) */}
          <AnimatePresence>
            {selectedTopic && (
              <motion.div
                key={selectedTopic.id}
                initial={{ opacity: 0, height: 0, marginTop: 0 }}
                animate={{ opacity: 1, height: 'auto', marginTop: 28 }}
                exit={{ opacity: 0, height: 0, marginTop: 0 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden"
              >
                <div className="rounded-2xl bg-white dark:bg-[#12161f] border border-black/[0.08] dark:border-white/[0.1] p-5 sm:p-6 shadow-[0_10px_30px_rgba(15,23,42,0.05)]">
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                      <p className="text-[12px] uppercase tracking-[0.12em] font-semibold text-[#525866] dark:text-white/55">
                        Selected Topic
                      </p>
                      <h3 className="text-[18px] font-bold text-[#0e1011] dark:text-white mt-0.5">
                        {selectedTopic.label} — {selectedTopic.description}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedTopicId(null)}
                      aria-label="Close topic preview"
                      className="w-8 h-8 rounded-full border border-black/10 dark:border-white/15 flex items-center justify-center text-[#3a414d] dark:text-white/75 hover:text-[#0e1011] dark:hover:text-white shrink-0"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {matchingBlogs.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {matchingBlogs.map((blog) => (
                        <Link
                          key={blog.slug}
                          to={`/blogs/${blog.slug}`}
                          className="group flex flex-col rounded-xl border border-black/[0.06] dark:border-white/[0.08] bg-[#f8f9fc] dark:bg-white/[0.03] overflow-hidden hover:border-black/20 dark:hover:border-white/25 transition-colors"
                        >
                          <div className="aspect-[16/9] overflow-hidden bg-black/5">
                            <img
                              src={blog.coverImageSmall || blog.coverImage}
                              alt={blog.coverImageAlt || blog.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                          </div>
                          <div className="p-3.5">
                            <p className="text-[11px] font-semibold uppercase tracking-wide text-[#525866] dark:text-white/55 mb-1">
                              {blog.category} &middot; {blog.readTime}
                            </p>
                            <h4 className="text-[14px] font-bold leading-snug text-[#0e1011] dark:text-white line-clamp-2">
                              {blog.title}
                            </h4>
                          </div>
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <p className="text-[14px] text-[#525866] dark:text-white/65">
                      More stories on {selectedTopic.label} are coming soon.{' '}
                      <Link to="/blogs" className="underline font-medium text-[#0e1011] dark:text-white">
                        Browse all articles →
                      </Link>
                    </p>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
            </div>
        </section>

        {/* Work With Me — Brand Collaborations & Media Kit */}
        <section
          id="work-with-me"
          className="w-full rounded-[var(--vb-radius)] border border-black/[0.06] dark:border-white/[0.08] bg-white dark:bg-[#0d0d0d] px-5 sm:px-10 lg:px-14 py-8 sm:py-10"
        >
          <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 mb-3">
                <h2 className="text-[24px] sm:text-[28px] font-bold tracking-[-0.025em] text-[#0e1011] dark:text-white whitespace-nowrap">
                  Work With Me
                </h2>
                <span className="h-px flex-1 bg-black/15 dark:bg-white/15" aria-hidden="true" />
              </div>

              <p className="text-[15px] leading-[1.6] text-[#3a414d] dark:text-white/75 max-w-[620px] mb-5">
                I partner with education, travel, tech, and gaming brands on authentic storytelling
                across Facebook, Instagram, and YouTube.
              </p>

              <div className="flex flex-wrap gap-2.5 mb-6">
                {[
                  'Sponsored Reels & Shorts',
                  'YouTube Integrations',
                  'Study Abroad & Tech Campaigns',
                  'Product Reviews & Storytelling',
                ].map((offer) => (
                  <span
                    key={offer}
                    className="inline-flex items-center gap-2 h-9 px-4 rounded-full border border-black/[0.08] dark:border-white/[0.12] bg-[#f6f7fa] dark:bg-white/[0.05] text-[13px] font-medium text-[#1c212b] dark:text-white/90"
                  >
                    <Check className="w-3.5 h-3.5 text-[#0e1011] dark:text-white" strokeWidth={2.4} />
                    <span>{offer}</span>
                  </span>
                ))}
              </div>

              <a
                href={`mailto:${personalInfo.email}?subject=Brand%20Collaboration%20Inquiry`}
                className="inline-flex w-full sm:w-auto justify-center items-center gap-2 h-11 px-5 sm:px-6 rounded-full bg-[#131720] text-white dark:bg-white dark:text-[#0e1011] text-[13px] sm:text-[14px] font-semibold hover:opacity-90 active:scale-[0.98] transition-all"
              >
                <Mail className="w-4 h-4" />
                <span>Work With Me ({personalInfo.email})</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="rounded-2xl border border-black/[0.06] dark:border-white/[0.1] bg-[#f6f7fa] dark:bg-white/[0.04] p-6">
                <p className="text-[26px] sm:text-[24px] xl:text-[29px] font-bold tracking-[-0.03em] leading-none text-[#0e1011] dark:text-white tabular-nums whitespace-nowrap">
                  <AnimatedCounter target={3000000} suffix="+" duration={1600} />
                </p>
                <p className="text-[13px] font-medium text-[#525866] dark:text-white/65 mt-2">
                  Total views (last 30 days)
                </p>
              </div>
              <div className="rounded-2xl border border-black/[0.06] dark:border-white/[0.1] bg-[#f6f7fa] dark:bg-white/[0.04] p-6">
                <p className="text-[26px] sm:text-[24px] xl:text-[29px] font-bold tracking-[-0.03em] leading-none text-[#0e1011] dark:text-white tabular-nums whitespace-nowrap">
                  <AnimatedCounter target={10000} suffix="+" duration={1400} />
                </p>
                <p className="text-[13px] font-medium text-[#525866] dark:text-white/65 mt-2">
                  Combined followers
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Bottom Dark Banner: Let's Stay Connected */}
        <section className="w-full pb-16 md:pb-0">
          <div className="relative overflow-hidden rounded-[var(--vb-radius)] bg-[#171d29] text-white px-6 sm:px-10 md:pr-24 lg:px-14 lg:pr-28 py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-5 shadow-[0_18px_40px_rgba(15,23,42,0.18)]">
            {/* Subtle mountain background texture */}
            <img
              src="/images/travel/md-rakibujjaman-adib-switzerland-edited.webp"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 w-full h-full object-cover object-[50%_20%] opacity-25 grayscale"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#11151e]/95 via-[#182030]/82 to-[#1f293d]/80"
            />

            <div className="relative z-10 flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-7">
              <div className="flex items-center gap-3.5">
                <span className="w-10 h-10 rounded-full bg-white/10 border border-white/15 flex items-center justify-center shrink-0">
                  <Compass className="w-5 h-5 text-white" strokeWidth={1.7} />
                </span>
                <div>
                  <h2 className="text-[19px] sm:text-[21px] font-bold tracking-[-0.02em] leading-tight">
                    Let&apos;s Stay Connected
                  </h2>
                  <p className="text-[13px] text-white/75 mt-0.5">
                    Follow for more stories, ideas and adventures!
                  </p>
                </div>
              </div>

              <span className="hidden sm:block w-px h-9 bg-white/20" aria-hidden="true" />

              <div className="flex items-center gap-4 text-white/90">
                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="hover:text-white hover:-translate-y-0.5 transition-all"
                >
                  <FacebookIcon className="w-[18px] h-[18px]" />
                </a>
                <a
                  href={personalInfo.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="hover:text-white hover:-translate-y-0.5 transition-all"
                >
                  <InstagramIcon className="w-[18px] h-[18px]" />
                </a>
                <a
                  href={YOUTUBE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="hover:text-white hover:-translate-y-0.5 transition-all"
                >
                  <YouTubeIcon className="w-5 h-5" />
                </a>
                <a
                  href={personalInfo.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="hover:text-white hover:-translate-y-0.5 transition-all"
                >
                  <Linkedin className="w-[18px] h-[18px]" strokeWidth={1.9} />
                </a>
                <a
                  href={`mailto:${personalInfo.email}`}
                  aria-label="Email"
                  className="hover:text-white hover:-translate-y-0.5 transition-all"
                >
                  <Mail className="w-[18px] h-[18px]" strokeWidth={1.9} />
                </a>
              </div>
            </div>

            <a
              href={personalInfo.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 inline-flex w-full sm:w-auto justify-center items-center gap-2 h-11 px-6 rounded-full bg-white text-[#0e1011] text-[14px] font-semibold hover:bg-white/92 active:scale-[0.98] transition-all shrink-0"
            >
              <span>Follow Me</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </section>
        </div>

        {/* Featured Video Modal */}
        <AnimatePresence>
          {videoModalOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
              onClick={() => setVideoModalOpen(false)}
              role="dialog"
              aria-modal="true"
              aria-label="Featured video preview"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 12 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-[680px] rounded-2xl overflow-hidden bg-white dark:bg-[#12161f] border border-black/10 dark:border-white/15 shadow-2xl"
              >
                <button
                  type="button"
                  onClick={() => setVideoModalOpen(false)}
                  aria-label="Close modal"
                  className="absolute top-3.5 right-3.5 z-10 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="relative aspect-video bg-black">
                  <img
                    src="/images/blog/adib-erasmus-cover.jpg"
                    alt="Erasmus Full Scholarship guide cover"
                    className="w-full h-full object-cover opacity-85"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-6 text-white">
                    <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-wider text-[#facc15] mb-1">
                      Featured Story &middot; 12:34 &middot; 125K+ views
                    </span>
                    <h3 className="text-[22px] sm:text-[26px] font-bold leading-tight">
                      How to Get a Full Scholarship in Europe (Erasmus Journey)
                    </h3>
                  </div>
                </div>

                <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-[14px] text-[#3a414d] dark:text-white/75 leading-relaxed">
                    Read the full written guide covering eligibility, timeline, and my personal
                    Erasmus exchange experience in the Netherlands.
                  </p>
                  <div className="flex items-center gap-2.5 shrink-0">
                    <Link
                      to="/blogs/how-to-apply-for-erasmus-mundus-and-international-scholarships"
                      className="inline-flex items-center gap-2 h-10 px-5 rounded-full bg-[#131720] text-white dark:bg-white dark:text-[#0e1011] text-[13.5px] font-semibold hover:opacity-90 transition-opacity whitespace-nowrap"
                    >
                      <span>Read Guide</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
