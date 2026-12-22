import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Home, Compass, Sparkles, BookOpen, Mail, ArrowLeft } from 'lucide-react';
import PortfolioLayout from '../components/layout/PortfolioLayout';
import SEO from '../components/SEO';
import ServiceStarfield from '../components/ui/ServiceStarfield';

const QUICK_LINKS = [
  {
    to: '/',
    title: 'Homepage',
    desc: 'Return to portfolio start',
    icon: Home,
  },
  {
    to: '/projects',
    title: 'Projects',
    desc: 'Explore 34+ case studies',
    icon: Compass,
  },
  {
    to: '/services',
    title: 'Services',
    desc: 'Web, 3D, branding & AI',
    icon: Sparkles,
  },
  {
    to: '/blogs',
    title: 'Insights',
    desc: 'Stories & technical notes',
    icon: BookOpen,
  },
  {
    to: '/contact',
    title: 'Get in Touch',
    desc: 'Report a broken link or discuss a project',
    icon: Mail,
    wide: true,
  },
];

export default function NotFound() {
  return (
    <>
      <SEO
        title="404 — Page Not Found"
        description="The requested page could not be located on adii.be. Discover selected works in web engineering, AI systems, and 3D CGI."
        robots="noindex, follow"
      />
      <PortfolioLayout
        pageLabel="404 Error"
        showcaseChildren={
          <div className="relative w-full h-full flex flex-col items-center justify-center p-8 text-center bg-[#0d0d0d] overflow-hidden select-none">
            <ServiceStarfield />
            <div className="relative z-10 flex flex-col items-center">
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#e62e05] mb-3 font-semibold">
                Resource Missing
              </span>
              <h2 className="text-6xl sm:text-7xl font-extrabold tracking-tight text-[#f5f5f5] leading-none">
                404
              </h2>
            </div>
          </div>
        }
      >
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="vb-card p-6 sm:p-10 md:p-12 relative overflow-hidden"
          aria-label="Page not found"
        >
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#e62e05] block mb-3 font-semibold">
            Error 404 &bull; Resource Missing
          </span>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4 text-[var(--vb-text)] leading-[1.1]">
            Page Not Found
          </h1>

          <p className="text-base sm:text-lg text-[var(--vb-text-muted)] max-w-xl mb-8 leading-relaxed font-sans">
            The destination you are trying to visit does not exist, has been moved, or had its URL updated.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
            {QUICK_LINKS.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`flex items-center gap-3.5 p-4 rounded-[14px] border border-[var(--vb-border)] bg-[var(--vb-card-inset)] hover:border-[#e62e05]/40 hover:-translate-y-0.5 transition-all group ${
                    item.wide ? 'sm:col-span-2' : ''
                  }`}
                >
                  <div className="w-10 h-10 rounded-xl bg-[#e62e05]/10 flex items-center justify-center text-[#e62e05] shrink-0 group-hover:scale-105 transition-transform">
                    <Icon size={18} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-[var(--vb-text)]">
                      {item.title}
                    </div>
                    <div className="text-xs text-[var(--vb-text-muted)] font-sans mt-0.5">
                      {item.desc}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="pt-6 border-t border-[var(--vb-border)]">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold bg-[#e62e05] hover:brightness-110 text-white transition-all"
            >
              <ArrowLeft size={16} /> Back to Safety
            </Link>
          </div>
        </motion.section>
      </PortfolioLayout>
    </>
  );
}
