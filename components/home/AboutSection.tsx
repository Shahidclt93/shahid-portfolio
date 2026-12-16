'use client';

import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence, Variants, MotionConfig } from 'framer-motion';

const LUXE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/* ---------- Variants (same pattern as HeroSection) ---------- */

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.12 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20, filter: 'blur(8px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.75, ease: LUXE_EASE },
  },
};

const slideVariants: Variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 60 : -60,
    opacity: 0,
    filter: 'blur(10px)',
  }),
  center: {
    x: 0,
    opacity: 1,
    filter: 'blur(0px)',
    transition: { duration: 0.7, ease: LUXE_EASE },
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -50 : 50,
    opacity: 0,
    filter: 'blur(8px)',
    transition: { duration: 0.4, ease: LUXE_EASE },
  }),
};

/* ---------- Data ---------- */

const STATS = [
  { value: '2+', label: 'Years Exp.' },
  { value: '10K+', label: 'Monthly Visitors' },
  { value: '50+', label: 'Daily Users' },
  { value: '20+', label: 'Live Apps' },
];

const HIGHLIGHTS = [
  'React, Next.js, Node.js & Express.js production apps',
  'REST APIs, JWT/RBAC security & query optimization',
  'SSR/SSG for SEO, Docker, AWS & NGINX',
  'Agile/Scrum Methodology & MVC Architecture',
];

const QUICK_INFO = [
  { label: 'Location', value: 'Dubai, UAE' },
  { label: 'Nationality', value: 'Indian' },
  { label: 'Languages', value: 'English · Hindi · Malayalam' },
  { label: 'Visa', value: 'Visit Visa' },
  { label: 'Availability', value: 'Immediate' },
];

const formatIndex = (num: number): string => String(num).padStart(2, '0');

/* ---------- Slide definitions ---------- */

interface AboutSlide {
  id: string;
  eyebrow: string;
}

const SLIDES: AboutSlide[] = [
  { id: 'story', eyebrow: 'MY STORY' },
  { id: 'highlights', eyebrow: 'WHAT I BUILD' },
  { id: 'info', eyebrow: 'QUICK INFO' },
];

/* =================================================================
   CV Full-Size Centered Preview Overlay
   ================================================================= */

const CVPreviewOverlay: React.FC<{
  visible: boolean;
}> = ({ visible }) => {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="cv-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: LUXE_EASE }}
          className="pointer-events-none fixed inset-0 z-[100] hidden items-center justify-center md:flex"
          aria-hidden="true"
        >
          {/* Dimmed backdrop */}
          <div className="absolute inset-0 bg-[#02040A]/70 backdrop-blur-sm" />

          {/* CV image container — centered, full-size */}
          <motion.div
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.92, opacity: 0 }}
            transition={{ duration: 0.35, ease: LUXE_EASE }}
            className="relative z-10 flex max-h-[90vh] max-w-[90vw] items-center justify-center"
          >
            <div className="relative overflow-hidden rounded-none border border-[#5CF2C8]/50 bg-[#02040A] shadow-[0_30px_100px_rgba(0,0,0,0.8),0_0_0_1px_rgba(92,242,200,0.2)]">
              {/* Glow accent */}
              <div
                className="pointer-events-none absolute inset-0 z-10"
                style={{
                  background:
                    'radial-gradient(ellipse at 50% 0%, rgba(92,242,200,0.15), transparent 70%)',
                }}
              />

              {/* CV preview (page 1 only) */}
              <img
                src="/cv-1.png"
                alt="CV preview"
                className="block max-h-[90vh] max-w-[90vw] object-contain"
                draggable={false}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/* ---------- Main Component ---------- */

export const AboutSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [direction, setDirection] = useState<number>(1);

  const activeIndex = currentIndex % SLIDES.length;
  const activeSlide = SLIDES[activeIndex];
  const progressPercent = ((activeIndex + 1) / SLIDES.length) * 100;

  const goToSlide = (nextIdx: number, dir: number) => {
    const normalized =
      ((nextIdx % SLIDES.length) + SLIDES.length) % SLIDES.length;
    setDirection(dir);
    setCurrentIndex(normalized);
  };

  /* ---------- CV preview overlay state ---------- */
  const [cvVisible, setCvVisible] = useState(false);
  const handleCvEnter = useCallback(() => setCvVisible(true), []);
  const handleCvLeave = useCallback(() => setCvVisible(false), []);

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="about"
        aria-label="About Shahid Aydrose"
        className="relative h-[100svh] max-h-[100svh] w-full overflow-hidden overscroll-none bg-[#070C1C] text-[#D3E4F5] select-none flex flex-col"
      >
        {/* Cinematic lighting layers */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(79,70,229,0.45),rgba(7,12,28,0.94)_70%,#04070F_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#5CF2C8]/10 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-[28%] bg-gradient-to-r from-[#02040A]/70 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-[28%] bg-gradient-to-l from-[#02040A]/70 to-transparent"
        />
        {/* Grain */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.04] mix-blend-overlay"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          }}
        />

        {/* Ghost background title */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[8%] sm:top-[6%] z-0 flex justify-center overflow-hidden px-3"
        >
          <div
            className="font-serif font-normal uppercase leading-[0.8] tracking-[-0.03em] text-[#D3E4F5] opacity-[0.06] whitespace-nowrap select-none [mask-image:linear-gradient(to_bottom,black_35%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_35%,transparent_100%)]"
            style={{ fontSize: 'clamp(3rem, 15vw, 170px)' }}
          >
            ABOUT
          </div>
        </div>

        {/* Editorial header bar */}
        <header className="relative z-20 mx-auto w-full max-w-[90%] lg:max-w-[90%] shrink-0 px-5 pt-4 sm:px-10 sm:pt-6 lg:px-16 lg:pt-8">
          <div className="flex items-center justify-between gap-3 border-b border-dashed border-[#5CF2C8]/35 font-mono pb-3 sm:pb-4 text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.22em] sm:tracking-[0.32em] text-[#D3E4F5]/70">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.span
                key={`eyebrow-${activeSlide.id}`}
                custom={direction}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.45, ease: LUXE_EASE }}
                className="truncate"
              >
                {activeSlide.eyebrow}
              </motion.span>
            </AnimatePresence>
            <span className="shrink-0 tracking-[0.18em] sm:tracking-[0.3em] text-right text-[#5CF2C8]/75">
              ABOUT · SHAHID AYDROSE
            </span>
          </div>
        </header>

        {/* Main Stage — click-driven horizontal slides */}
        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 min-h-0 items-center px-5 py-4 sm:px-10 sm:py-6 lg:px-16 lg:py-8">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={`slide-${activeSlide.id}`}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="w-full will-change-transform"
            >
              {/* ---------- SLIDE 1: STORY ---------- */}
              {activeSlide.id === 'story' && (
                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                  className="grid w-full grid-cols-1 lg:grid-cols-12 items-center gap-5 sm:gap-6 lg:gap-10"
                >
                  <div className="lg:col-span-7 space-y-3 sm:space-y-4 flex flex-col justify-center">
                    <motion.div variants={itemVariants} className="space-y-1">
                      <h2
                        className="font-serif font-normal uppercase leading-[0.95] tracking-[-0.02em] text-[#EAFFF8]"
                        style={{ fontSize: 'clamp(1.75rem, 5vw, 3.75rem)' }}
                      >
                        About <span className="text-[#5CF2C8]">Me</span>
                      </h2>
                      <p className="text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.24em] text-[#D3E4F5]/55">
                        Full Stack Developer · Dubai, UAE
                      </p>
                    </motion.div>

                    <motion.span
                      variants={itemVariants}
                      className="block h-[3px] w-14 sm:w-16 bg-gradient-to-r from-[#5CF2C8] via-[#A78BFA] to-transparent origin-left"
                    />

                    <motion.p
                      variants={itemVariants}
                      className="text-[12px] sm:text-[13px] lg:text-sm leading-[1.7] text-[#D3E4F5]/80 max-w-2xl"
                    >
                      Full Stack Developer with{' '}
                      <span className="text-[#5CF2C8]">2+ years</span> building
                      and maintaining production web apps with  <span className="text-[#5CF2C8]">React, Next.js,
                      Node.js and Express.js.</span> I built a tour and travels platform, including the admin dashboard, booking engine, <span className="text-[#5CF2C8]">REST APIs, payment integration, AI agent implementation</span>, and production deployment. The platform supports a growing base of active users a month, and my MongoDB schema and index optimization cut query time by 20-30% on high-traffic pages. Maintained <span className="text-[#5CF2C8]">CRM systems</span> and streamlined day-to-day digital operations.{' '}
                    
                    </motion.p>

                    <motion.div variants={itemVariants} className="pt-1">
                      <a
                        href="/Shahid_Aydrose_Full_Stack_Developer_CV.pdf"
                        onMouseEnter={handleCvEnter}
                        onMouseLeave={handleCvLeave}
                        className="group relative inline-flex items-center gap-3 overflow-hidden px-5 py-2 text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.28em] rounded-none border-2 border-[#5CF2C8] bg-[#5CF2C8] text-[#02040A] shadow-[4px_4px_0_0_#A78BFA] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_#A78BFA] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0_0_#A78BFA]"
                      >
                        <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/50 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
                        <span className="relative">DOWNLOAD CV</span>
                        <span className="relative inline-block transition-transform duration-300 group-hover:translate-x-1">
                          &rarr;
                        </span>
                      </a>
                    </motion.div>
                  </div>

                  <motion.div
                    variants={itemVariants}
                    className="lg:col-span-5 flex flex-col justify-center"
                  >
                    <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                      {STATS.map((stat) => (
                        <motion.div
                          key={stat.label}
                          whileHover={{ y: -2 }}
                          transition={{
                            type: 'spring',
                            stiffness: 260,
                            damping: 22,
                          }}
                          className="hud rounded-none border border-[#5CF2C8]/25 bg-[#5CF2C8]/[0.06] px-3 py-3 sm:px-4 sm:py-4 text-center backdrop-blur-sm hover:border-[#5CF2C8]/45 transition-colors"
                        >
                          <div
                            className="font-serif text-[#5CF2C8] leading-none"
                            style={{
                              fontSize: 'clamp(1.25rem, 2.6vw, 1.9rem)',
                            }}
                          >
                            {stat.value}
                          </div>
                          <div className="mt-1.5 text-[8px] sm:text-[9px] font-medium uppercase tracking-[0.2em] text-[#D3E4F5]/60">
                            {stat.label}
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                </motion.div>
              )}

              {/* ---------- SLIDE 2: HIGHLIGHTS ---------- */}
              {activeSlide.id === 'highlights' && (
                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                  className="max-w-3xl mx-auto space-y-5 sm:space-y-6"
                >
                  <motion.div variants={itemVariants} className="space-y-1">
                    <h2
                      className="font-serif font-normal uppercase leading-[0.95] tracking-[-0.02em] text-[#EAFFF8]"
                      style={{ fontSize: 'clamp(1.75rem, 5vw, 3.75rem)' }}
                    >
                      What I <span className="text-[#5CF2C8]">Build</span>
                    </h2>
                    <p className="text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.24em] text-[#D3E4F5]/55">
                      Production-grade engineering
                    </p>
                  </motion.div>

                  <motion.span
                    variants={itemVariants}
                    className="block h-[3px] w-14 sm:w-16 bg-gradient-to-r from-[#5CF2C8] via-[#A78BFA] to-transparent origin-left"
                  />

                  <motion.ul
                    variants={itemVariants}
                    className="space-y-3 sm:space-y-4"
                  >
                    {HIGHLIGHTS.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-1 text-[#5CF2C8] text-[10px]"
                        >
                          ✦
                        </span>
                        <span className="text-[12px] sm:text-[13px] lg:text-sm leading-[1.7] text-[#D3E4F5]/80">
                          {item}
                        </span>
                      </li>
                    ))}
                  </motion.ul>
                </motion.div>
              )}

              {/* ---------- SLIDE 3: QUICK INFO ---------- */}
              {activeSlide.id === 'info' && (
                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                  className="max-w-2xl mx-auto space-y-5 sm:space-y-6"
                >
                  <motion.div variants={itemVariants} className="space-y-1">
                    <h2
                      className="font-serif font-normal uppercase leading-[0.95] tracking-[-0.02em] text-[#EAFFF8]"
                      style={{ fontSize: 'clamp(1.75rem, 5vw, 3.75rem)' }}
                    >
                      Quick <span className="text-[#5CF2C8]">Info</span>
                    </h2>
                    <p className="text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.24em] text-[#D3E4F5]/55">
                      The essentials
                    </p>
                  </motion.div>

                  <motion.span
                    variants={itemVariants}
                    className="block h-[3px] w-14 sm:w-16 bg-gradient-to-r from-[#5CF2C8] via-[#A78BFA] to-transparent origin-left"
                  />

                  <motion.div
                    variants={itemVariants}
                    className="hud rounded-none border border-[#5CF2C8]/25 bg-[#0B1226]/70 p-4 sm:p-6 backdrop-blur-sm"
                  >
                    <div className="space-y-2.5">
                      {QUICK_INFO.map((row, i) => (
                        <div
                          key={row.label}
                          className={`flex items-center justify-between gap-3 text-[11px] sm:text-[12px] ${
                            i !== QUICK_INFO.length - 1
                              ? 'border-b border-[#5CF2C8]/10 pb-2.5'
                              : ''
                          }`}
                        >
                          <span className="uppercase tracking-[0.16em] text-[#D3E4F5]/45">
                            {row.label}
                          </span>
                          <span className="text-right font-medium text-[#D3E4F5]/90 truncate">
                            {row.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Footer Controls — Prev / Stepper / Next */}
        <div className="relative z-20 mx-auto w-full max-w-7xl shrink-0 px-5 pb-5 sm:px-10 sm:pb-6 lg:px-16 lg:pb-8">
          <div className="flex items-center justify-between gap-4">
            {/* Prev */}
            <button
              type="button"
              onClick={() => goToSlide(activeIndex - 1, -1)}
              aria-label="Previous slide"
              className="group inline-flex items-center py-3 pr-6 gap-2 text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.24em] text-[#D3E4F5]/70 hover:text-[#EAFFF8] transition-colors cursor-pointer"
            >
              <span className="inline-block transition-transform duration-300 group-hover:-translate-x-1">
                &larr;
              </span>
              PREV
            </button>

            {/* Stepper */}
            <div className="flex items-center gap-3 flex-1 max-w-xs mx-4">
              <span className="text-[11px] font-semibold tracking-[0.2em] text-[#D3E4F5] tabular-nums">
                {formatIndex(activeIndex + 1)}
              </span>
              <div className="relative h-[1.5px] flex-1 bg-[#5CF2C8]/20 overflow-hidden rounded-none">
                <motion.div
                  className="h-full rounded-none bg-gradient-to-r from-[#5CF2C8] via-[#7DD3FC] to-[#A78BFA] shadow-[0_0_10px_rgba(92,242,200,0.6)]"
                  animate={{ width: `${progressPercent}%` }}
                  transition={{ type: 'spring', stiffness: 240, damping: 28 }}
                />
              </div>
              <span className="text-[11px] font-semibold tracking-[0.2em] text-[#5CF2C8]/55 tabular-nums">
                {formatIndex(SLIDES.length)}
              </span>
            </div>

            {/* Next */}
            <button
              type="button"
              onClick={() => goToSlide(activeIndex + 1, 1)}
              aria-label="Next slide"
              className="group inline-flex items-center py-3 pl-6 gap-2 text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.24em] text-[#D3E4F5]/70 hover:text-[#EAFFF8] transition-colors cursor-pointer"
            >
              NEXT
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                &rarr;
              </span>
            </button>
          </div>
        </div>

        {/* CV Full-Size Centered Preview Overlay */}
        <CVPreviewOverlay visible={cvVisible} />
      </section>
    </MotionConfig>
  );
};

export default AboutSection;