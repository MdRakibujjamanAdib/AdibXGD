import React, { useState, useMemo, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowUpRight,
  Calendar,
  Clock,
  Search,
  SlidersHorizontal,
  X,
  BookOpen,
} from 'lucide-react';
import { blogs, Blog } from '../../data/blogs';
import PortfolioLayout from '../../components/layout/PortfolioLayout';
import SEO from '../../components/SEO';
import { StudioStars } from '../../components/ui/StudioStars';

export default function Blogs() {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlCategory = searchParams.get('category');
  const urlQuery = searchParams.get('q');

  const reducedMotion = useReducedMotion();
  // Filter & Search states
  const [selectedCategory, setSelectedCategory] = useState<string>(urlCategory || 'All');
  const [searchQuery, setSearchQuery] = useState<string>(urlQuery || '');
  const [isDocked, setIsDocked] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const searchPanelRef = useRef<HTMLElement>(null);
  const searchAnchorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const panel = searchPanelRef.current;
    const anchor = searchAnchorRef.current;
    if (!panel || !anchor) return;
    const heading = panel.querySelector('.blog-filter-title') as HTMLElement | null;
    const row = panel.querySelector('.blog-search-heading') as HTMLElement | null;
    if (!heading || !row) return;

    let frame = 0;
    let naturalTop = 0;
    let dockTop = 12;
    let travel = 0;
    let dockedRef = false;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mobileQuery = window.matchMedia('(max-width: 809px)');

    const update = () => {
      frame = 0;
      if (!mobileQuery.matches) {
        heading.style.setProperty('--search-title-x', '0px');
        if (dockedRef) {
          dockedRef = false;
          setIsDocked(false);
          setFiltersOpen(false);
        }
        return;
      }
      const distance = naturalTop - window.scrollY - dockTop;
      const progress = reduced.matches
        ? Number(distance <= 1)
        : Math.max(0, Math.min(1, 1 - distance / 90));
      heading.style.setProperty('--search-title-x', `${progress * travel}px`);

      const nextDocked = dockedRef ? distance <= 28 : distance <= 10;
      if (nextDocked !== dockedRef) {
        dockedRef = nextDocked;
        setIsDocked(nextDocked);
        if (nextDocked) setFiltersOpen(false);
      }
    };

    const measure = () => {
      if (!mobileQuery.matches) {
        travel = 0;
        heading.style.setProperty('--search-title-x', '0px');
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
    reduced.addEventListener('change', schedule);
    mobileQuery.addEventListener('change', schedule);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', measure);
      reduced.removeEventListener('change', schedule);
      mobileQuery.removeEventListener('change', schedule);
    };
  }, []);


  // Sync state if URL query params change externally
  useEffect(() => {
    const qCat = searchParams.get('category');
    const qSearch = searchParams.get('q');
    if (qCat && qCat !== selectedCategory) {
      setSelectedCategory(qCat);
    } else if (!qCat && selectedCategory !== 'All' && !urlCategory) {
      setSelectedCategory('All');
    }
    if (qSearch !== null && qSearch !== searchQuery) {
      setSearchQuery(qSearch);
    }
  }, [searchParams]);

  // Extract all unique categories dynamically from blogs
  const categories = useMemo(() => {
    const set = new Set<string>();
    blogs.forEach((b) => {
      if (b.category) set.add(b.category);
    });
    return ['All', ...Array.from(set)];
  }, []);

  // Filtered blogs matching category AND search query across title, summary, category, and tags
  const filteredBlogs = useMemo(() => {
    return blogs.filter((b) => {
      const matchCat =
        selectedCategory === 'All' ||
        b.category.toLowerCase() === selectedCategory.toLowerCase();

      const q = searchQuery.trim().toLowerCase();
      const matchSearch =
        !q ||
        b.title.toLowerCase().includes(q) ||
        b.summary.toLowerCase().includes(q) ||
        b.category.toLowerCase().includes(q) ||
        b.tags?.some((t) => t.toLowerCase().includes(q));

      return matchCat && matchSearch;
    });
  }, [selectedCategory, searchQuery]);

  // Active / hovered blog for interactive showcase preview
  const [activeBlog, setActiveBlog] = useState<Blog | null>(blogs[0] || null);
  const [hoveredBlog, setHoveredBlog] = useState<Blog | null>(null);

  // Active display blog priority: hovered > active > first filtered > first blog
  const currentDisplayBlog = hoveredBlog || activeBlog || filteredBlogs[0] || blogs[0] || null;

  const scrollToResults = () => {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const anchor = searchAnchorRef.current;
        const panel = searchPanelRef.current;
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

  // Category selection handler
  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category);
    if (isDocked) setFiltersOpen(false);
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (category === 'All') {
        next.delete('category');
      } else {
        next.set('category', category);
      }
      return next;
    });
    scrollToResults();
  };

  // Search input handler
  const handleSearchChange = (val: string) => {
    setSearchQuery(val);
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (val.trim()) {
        next.set('q', val.trim());
      } else {
        next.delete('q');
      }
      return next;
    });
  };

  // Helper to clear filters
  const clearFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
    setSearchParams({});
  };

  const isFiltered = selectedCategory !== 'All' || searchQuery.trim().length > 0;

  return (
    <>
      <SEO
        title="Knowledge & Insights"
        description="Technical deep dives, systems engineering strategies, and reflections by Md Rakibujjaman Adib across autonomous AI agents, serious game physics, IoT carbon telemetry, and physically based rendering."
        type="website"
      />
      <PortfolioLayout
        pageLabel={currentDisplayBlog ? currentDisplayBlog.category : 'Knowledge & Insights'}
        hideShowcaseOnMobile={true}
        headerCard={
          <div className="flex flex-col justify-between min-h-[140px] md:min-h-[160px] xl:min-h-[190px] p-6 md:p-10 xl:p-12">
            <div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[var(--vb-text)] leading-[1.1] font-sans">
                Insights &amp; Articles
              </h1>
            </div>

            <p className="text-sm md:text-[15px] text-[var(--vb-text-muted)] leading-relaxed max-w-2xl font-sans mt-4 md:mt-6">
              Technical deep dives, engineering Knowledge, and Thoughtful system architectures across autonomous AI agents, serious game physics, IoT carbon telemetry, and physically based rendering.
            </p>
          </div>
        }
        showcaseChildren={
          <div className="relative w-full h-full overflow-hidden select-none bg-[var(--vb-bg)]">
            {/* Dynamic Smooth Crossfade of Cover Image */}
            <AnimatePresence initial={false} mode="sync">
              {currentDisplayBlog ? (
                <motion.div
                  key={currentDisplayBlog.id}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 w-full h-full"
                >
                  <img
                    src={
                      (currentDisplayBlog.imageSource?.startsWith('/images/') ? currentDisplayBlog.imageSource : null) ||
                      currentDisplayBlog.coverImage ||
                      currentDisplayBlog.image ||
                      '/images/hero-canal.jpg'
                    }
                    alt={currentDisplayBlog.coverImageAlt || currentDisplayBlog.title}
                    className={`w-full h-full object-center ${currentDisplayBlog.imageSource?.startsWith('/images/travel/') ? 'object-contain' : 'object-cover'}`}
                  />
                </motion.div>
              ) : (
                <div className="relative w-full h-full flex flex-col items-center justify-center p-8 text-center bg-black overflow-hidden">
                  <StudioStars className="absolute inset-0 w-full h-full text-white/30 pointer-events-none" />
                  <div className="relative z-10 flex flex-col items-center justify-center">
                    <h2 className="vb-wordmark text-3xl md:text-4xl tracking-[0.25em] text-white font-extrabold mb-2.5">
                      ADIB
                    </h2>
                    <p className="text-xs uppercase tracking-[0.2em] text-[#a1a1aa] font-sans">
                      Knowledge &bull; Insights &bull; Engineering
                    </p>
                  </div>
                </div>
              )}
            </AnimatePresence>


          </div>
        }
      >
        <div ref={searchAnchorRef} aria-hidden="true" className="h-0 -mb-3" />
        {/* Sticky Search & Category Filter Section (Exact Services Pattern: Centered in notch on <810px, left-aligned on desktop) */}
        <section
          ref={searchPanelRef}
          className="blog-search-panel sticky top-3 z-20 rounded-[20px] pt-0 min-[810px]:pt-14 xl:pt-6 pb-0 min-[810px]:pb-5 px-2.5 sm:px-6 md:px-8 bg-[#0e1011] dark:bg-white text-white dark:text-[#0e1011] border border-white/10 dark:border-black/10 shadow-none backdrop-blur-md transition-colors duration-300"
          aria-label="Filter blog articles"
        >
          {/* Top gap mask: seamlessly covers any blog content scrolling into the top 12px viewport gap */}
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

          {/* Top Notch Row: Title & Active Count / Reset */}
          <div className="blog-search-heading relative w-full h-[37px] flex items-center justify-center min-[810px]:justify-start min-[810px]:mb-3">
            <h2
              className="blog-filter-title text-[12px] min-[400px]:text-[13px] min-[440px]:text-sm sm:text-lg xl:text-2xl font-bold leading-none tracking-tight text-white dark:text-[#0e1011] whitespace-nowrap text-center min-[810px]:text-left px-1 will-change-transform transition-colors duration-300"
              style={{ transform: 'translate3d(var(--search-title-x, 0px), 0, 0)' }}
            >
              Search articles
            </h2>
            {isFiltered && (
              <button
                type="button"
                onClick={clearFilters}
                className="hidden min-[810px]:inline-flex absolute right-0 top-1/2 -translate-y-1/2 items-center gap-1.5 text-xs text-[#e62e05] hover:underline cursor-pointer font-medium px-2"
              >
                <X size={12} />
                <span>Reset ({filteredBlogs.length})</span>
              </button>
            )}
          </div>

          {/* Search Bar + Mobile Docked Filter Toggle Row */}
          <div className="flex items-center gap-2 py-2.5 min-[810px]:py-0 min-[810px]:mb-3.5">
            <div className="relative flex-1 min-w-0">
              <Search
                size={15}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/60 dark:text-black/55 pointer-events-none"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                onKeyDown={(event) => { if (event.key === 'Escape') setFiltersOpen(false); }}
                placeholder="Search articles by title, topic, or keyword..."
                className="w-full pl-10 pr-9 py-2 rounded-[10px] bg-white/10 dark:bg-black/5 border border-white/20 dark:border-black/15 text-xs sm:text-sm text-white dark:text-[#0e1011] placeholder:text-white/55 dark:placeholder:text-black/50 focus:outline-none focus:border-[#e62e05] transition-all font-sans"
                aria-label="Search articles"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => handleSearchChange('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-white/60 dark:text-black/55 hover:text-white dark:hover:text-[#0e1011] cursor-pointer"
                  aria-label="Clear search"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            {/* Filter Toggle Button (mobile docked only) */}
            <AnimatePresence initial={false}>
              {isDocked && (
                <motion.button
                  key="blog-filter-toggle"
                  type="button"
                  initial={reducedMotion ? false : { opacity: 0, width: 0, scale: 0.9, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, width: 'auto', scale: 1, filter: 'blur(0px)' }}
                  exit={reducedMotion ? undefined : { opacity: 0, width: 0, scale: 0.9, filter: 'blur(6px)' }}
                  transition={{ duration: reducedMotion ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => setFiltersOpen((prev) => !prev)}
                  aria-expanded={filtersOpen}
                  aria-controls="blog-category-filters"
                  aria-label={filtersOpen ? 'Hide category filters' : 'Show category filters'}
                  className={`min-[810px]:hidden relative shrink-0 h-[34px] px-3 rounded-[10px] inline-flex items-center justify-center gap-1.5 text-xs font-medium leading-none overflow-hidden cursor-pointer select-none border transition-colors duration-200 ${
                    filtersOpen || selectedCategory !== 'All'
                      ? 'bg-[#e62e05] text-white border-transparent'
                      : 'bg-white/10 dark:bg-black/5 text-white dark:text-[#0e1011] border-white/20 dark:border-black/15'
                  }`}
                >
                  <SlidersHorizontal size={13} strokeWidth={2} />
                  <span className="whitespace-nowrap">Filter</span>
                  {selectedCategory !== 'All' && !filtersOpen && (
                    <span className="w-1.5 h-1.5 rounded-full bg-white shrink-0" />
                  )}
                </motion.button>
              )}
            </AnimatePresence>
          </div>

          {/* Category Filter Pills (always visible on desktop or when not docked; expandable via Filter button when docked on mobile) */}
          <motion.div
            id="blog-category-filters"
            initial={false}
            animate={{
              height: !isDocked || filtersOpen ? 'auto' : 0,
              opacity: !isDocked || filtersOpen ? 1 : 0,
            }}
            transition={{ duration: reducedMotion ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden min-[810px]:overflow-visible min-[810px]:!h-auto min-[810px]:!opacity-100"
          >
            <motion.div
              animate={
                reducedMotion
                  ? undefined
                  : {
                      filter: !isDocked || filtersOpen ? 'blur(0px)' : 'blur(10px)',
                      y: !isDocked || filtersOpen ? 0 : -8,
                    }
              }
              transition={{ duration: reducedMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap gap-2 pb-2.5 min-[810px]:pb-0 sm:gap-2.5 justify-center min-[810px]:justify-start"
              role="group"
              aria-label="Categories"
            >
              {categories.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    data-tag={category}
                    onClick={() => handleCategorySelect(category)}
                    className={`vb-tag-pill shrink-0 whitespace-nowrap px-3 sm:px-3.5 py-2 rounded-[10px] text-xs sm:text-sm font-medium leading-none transition-colors duration-200 cursor-pointer select-none ${
                      isActive
                        ? 'active bg-[#e62e05] text-white border border-transparent font-semibold'
                        : 'bg-transparent text-white dark:text-[#0e1011] border border-dashed border-white/40 dark:border-black/30 hover:border-white dark:hover:border-[#0e1011]'
                    }`}
                    aria-pressed={isActive}
                  >
                    {category}
                  </button>
                );
              })}
            </motion.div>
          </motion.div>
        </section>

        {/* Clean Blog Posts Grid */}
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4" aria-label="Articles list">
          {filteredBlogs.length > 0 ? (
            filteredBlogs.map((blog, idx) => (
              <motion.article
                key={blog.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="vb-card overflow-hidden group flex flex-col justify-between bg-[var(--vb-panel)] border border-[var(--vb-border)] rounded-[var(--vb-radius)] hover:border-[#e62e05]/50 transition-all duration-300 shadow-sm hover:shadow-md"
                onMouseEnter={() => {
                  setHoveredBlog(blog);
                  setActiveBlog(blog);
                }}
                onFocus={() => {
                  setHoveredBlog(blog);
                  setActiveBlog(blog);
                }}
              >
                <div className="flex flex-col flex-1">
                  {/* Clean Thumbnail (16:10 aspect ratio with hover zoom, no floating badges) */}
                  <Link
                    to={blog.link || `/blogs/${blog.slug}`}
                    className="block relative aspect-[16/10] overflow-hidden rounded-t-[11px] bg-[var(--vb-subpanel)]"
                  >
                    <img
                      src={blog.coverImage || blog.image}
                      alt={blog.coverImageAlt || blog.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-40 group-hover:opacity-20 transition-opacity" />
                  </Link>

                  {/* Card Content Body */}
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                    <div>
                      {/* Clean Metadata: Date • Read Time */}
                      <div className="flex items-center gap-2 text-xs font-sans text-[var(--vb-text-muted)] mb-2.5">
                        <span>{blog.date}</span>
                        <span>&bull;</span>
                        <span>{blog.readTime}</span>
                      </div>

                      {/* Title with vermilion hover */}
                      <h2 className="text-lg sm:text-xl font-bold font-sans tracking-tight text-[var(--vb-text)] group-hover:text-[#e62e05] transition-colors leading-snug line-clamp-2 mb-2">
                        <Link to={blog.link || `/blogs/${blog.slug}`}>
                          {blog.title}
                        </Link>
                      </h2>

                      {/* 2-line clamped summary */}
                      <p className="text-xs sm:text-[13px] text-[var(--vb-text-muted)] line-clamp-2 leading-relaxed font-sans mb-4">
                        {blog.summary}
                      </p>
                    </div>

                    {/* Bottom Card Action Link with Category */}
                    <div className="pt-3 border-t border-[var(--vb-border)]/50 flex items-center justify-between text-xs font-sans">
                      <span className="font-semibold text-[#e62e05]">{blog.category}</span>
                      <Link
                        to={blog.link || `/blogs/${blog.slug}`}
                        className="inline-flex items-center gap-1.5 font-medium text-[var(--vb-text)] hover:text-[#e62e05] group-hover:translate-x-1 transition-all"
                      >
                        <span>Read article</span>
                        <ArrowUpRight size={13} className="text-[#e62e05]" />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))
          ) : (
            <div className="col-span-full vb-card p-12 text-center bg-[var(--vb-panel)] border border-[var(--vb-border)] rounded-[var(--vb-radius)]">
              <div className="w-12 h-12 rounded-full bg-[#e62e05]/10 text-[#e62e05] flex items-center justify-center mx-auto mb-4">
                <BookOpen size={22} />
              </div>
              <h3 className="text-xl font-bold font-sans text-[var(--vb-text)] mb-2">No Articles Found</h3>
              <p className="text-sm font-sans text-[var(--vb-text-muted)] max-w-md mx-auto mb-6">
                No published articles matched your search or filter criteria. Try searching with different keywords or clearing filters.
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#e62e05] text-white font-sans font-medium text-xs hover:brightness-110 transition-all cursor-pointer shadow-md shadow-[#e62e05]/30"
              >
                <span>Reset Filters</span>
              </button>
            </div>
          )}
        </section>
      </PortfolioLayout>
    </>
  );
}
