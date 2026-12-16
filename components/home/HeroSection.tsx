'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, Variants, MotionConfig } from 'framer-motion';

export interface HeroSlide {
  id?: string;
  eyebrow: string;
  topRightLabel?: string;
  title: string;
  introPrefix?: string;
  firstName: string;
  lastName?: string;
  roleLines: string[];
  bio: string;
  scriptAccent?: string;
  disciplines?: string[];
  badgeLabel?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export interface HeroSectionProps {
  slides?: HeroSlide[];
  defaultTopRightLabel?: string;
  defaultBadgeLabel?: string;
}

const DEFAULT_TOP_RIGHT_LABEL = 'BASED IN DUBAI, UAE';
const DEFAULT_BADGE_LABEL = 'AVAILABLE IMMEDIATELY';

const DEFAULT_SLIDES: HeroSlide[] = [
  {
    id: 'portfolio',
    eyebrow: 'FULL STACK DEVELOPER',
    topRightLabel: DEFAULT_TOP_RIGHT_LABEL,
    title: 'PORTFOLIO',
    introPrefix: "I'M",
    firstName: 'SHAHID',
    lastName: 'AYDROSE',
    roleLines: ['FULL STACK DEVELOPER', 'REACT · NODE · MONGODB'],
    bio: 'I build scalable web applications, production platforms and AI-powered solutions using React, Next.js, Node.js and MongoDB.',
    scriptAccent: 'Code that\nShips & Scales',
    disciplines: ['REACT.JS', 'NEXT.JS', 'NODE.JS / EXPRESS.JS', 'MONGODB / POSTGRESQL'],
    badgeLabel: DEFAULT_BADGE_LABEL,
    ctaLabel: 'VIEW WORK',
    ctaHref: '/projects/',
  },
  {
    id: 'platforms',
    eyebrow: 'FULL STACK PROJECTS',
    topRightLabel: DEFAULT_TOP_RIGHT_LABEL,
    title: 'PROJECTS',
    introPrefix: 'BUILT',
    firstName: 'MY',
    lastName: 'PROJECTS',
    roleLines: ['PRODUCTION WEB PLATFORMS', 'AI-POWERED APPLICATIONS'],
    bio: 'From travel management and recruitment platforms to AI content automation, finance dashboards and school management systems.',
    scriptAccent: 'Built for\nReal-World Impact',
    disciplines: ['IWAZONE HOLIDAYS', 'AI CONTENT STUDIO', 'MICRO-ATS', 'SPENDWISE + MORE'],
    badgeLabel: DEFAULT_BADGE_LABEL,
    ctaLabel: 'SEE PROJECTS',
    ctaHref: '/projects/',
  },
  {
    id: 'stack',
    eyebrow: 'TECHNICAL STACK',
    topRightLabel: DEFAULT_TOP_RIGHT_LABEL,
    title: 'STACK',
    introPrefix: 'MY',
    firstName: 'TOOLKIT',
    roleLines: ['FULL STACK & AI DEVELOPMENT', 'DATABASES & DEPLOYMENT'],
    bio: 'REST APIs, MERN architecture, RAG-powered AI, real-time applications, PostgreSQL, Redis, Docker and AWS.',
    scriptAccent: 'From Ideas\nto Deployment',
    disciplines: ['REACT / NEXT.JS', 'NODE / EXPRESS', 'MONGODB / POSTGRESQL', 'AI / DOCKER / AWS'],
    badgeLabel: DEFAULT_BADGE_LABEL,
    ctaLabel: 'EXPLORE SKILLS',
    ctaHref: '/skills/',
  },
];

const LUXE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/** Time each slide stays on screen before auto-advancing (ms). */
const AUTOPLAY_MS = 6000;

/* ---------- Variants ---------- */

const textContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.2 },
  },
};

const textItemVariants: Variants = {
  hidden: { opacity: 0, y: 20, filter: 'blur(8px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.8, ease: LUXE_EASE },
  },
};

const slideVariants: Variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 40 : -40,
    opacity: 0,
    filter: 'blur(10px)',
  }),
  center: {
    x: 0,
    opacity: 1,
    filter: 'blur(0px)',
    transition: { duration: 0.75, ease: LUXE_EASE },
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -30 : 30,
    opacity: 0,
    filter: 'blur(8px)',
    transition: { duration: 0.45, ease: LUXE_EASE },
  }),
};

const bgTitleVariants: Variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? '30%' : '-30%',
    opacity: 0,
    filter: 'blur(14px)',
  }),
  center: {
    x: '0%',
    opacity: 0.14,
    filter: 'blur(0px)',
    transition: { duration: 1, ease: LUXE_EASE },
  },
  exit: (direction: number) => ({
    x: direction > 0 ? '-30%' : '30%',
    opacity: 0,
    filter: 'blur(10px)',
    transition: { duration: 0.65, ease: LUXE_EASE },
  }),
};

const formatIndex = (num: number): string => String(num).padStart(2, '0');

/* ---------- Magnetic CTA ---------- */

const MagneticCTA: React.FC<{ label: string; href: string }> = ({ label, href }) => {
  const ref = useRef<HTMLAnchorElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setPos({
      x: (e.clientX - (r.left + r.width / 2)) * 0.3,
      y: (e.clientY - (r.top + r.height / 2)) * 0.3,
    });
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      onMouseMove={onMove}
      onMouseLeave={() => setPos({ x: 0, y: 0 })}
      animate={pos}
      transition={{ type: 'spring', stiffness: 240, damping: 18 }}
      className="group relative inline-flex items-center gap-3 overflow-hidden px-5 py-2 text-[10px] font-bold uppercase tracking-[0.28em] rounded-none border-2 border-[#5CF2C8] bg-[#5CF2C8] text-[#02040A] shadow-[4px_4px_0_0_#A78BFA] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_#A78BFA] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0_0_#A78BFA] sm:px-6 sm:py-2.5"
    >
      <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/50 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
      <span className="relative">{label}</span>
      <motion.span
        className="relative inline-block"
        whileHover={{ x: 4 }}
        transition={{ type: 'spring', stiffness: 400, damping: 20 }}
      >
        &rarr;
      </motion.span>
    </motion.a>
  );
};

/* ---------- Rotating Stamp ---------- */

const RotatingStamp: React.FC<{ text: string; id: string }> = ({ text, id }) => (
  <motion.div
    whileHover={{ scale: 1.08, rotate: 8 }}
    transition={{ type: 'spring', stiffness: 260, damping: 20 }}
    aria-label={text}
    className="relative flex h-16 w-16 items-center justify-center rounded-full border border-dashed border-[#5CF2C8]/50 text-[#5CF2C8]/80 backdrop-blur-sm sm:h-20 sm:w-20 lg:h-24 lg:w-24"
  >
    <div className="absolute inset-1.5 rounded-full border border-[#5CF2C8]/10" />
    <svg
      viewBox="0 0 100 100"
      className="h-full w-full animate-[spin_32s_linear_infinite]"
      aria-hidden="true"
    >
      <defs>
        <path
          id={`stamp-circle-${id}`}
          d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
        />
      </defs>
      <text fill="currentColor" fontSize="7" fontWeight="600" letterSpacing="2.6">
        <textPath href={`#stamp-circle-${id}`} startOffset="0%">
          {`${text} • ${text} • `}
        </textPath>
      </text>
    </svg>
    <span aria-hidden="true" className="absolute text-[10px] sm:text-[11px] text-[#5CF2C8]/80">
      ✦
    </span>
  </motion.div>
);

/* ---------- Main Component ---------- */

export const HeroSection: React.FC<HeroSectionProps> = ({
  slides = DEFAULT_SLIDES,
  defaultTopRightLabel = DEFAULT_TOP_RIGHT_LABEL,
  defaultBadgeLabel = DEFAULT_BADGE_LABEL,
}) => {
  const safeSlides = slides.length > 0 ? slides : DEFAULT_SLIDES;
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [direction, setDirection] = useState<number>(1);

  const activeIndex = currentIndex % safeSlides.length;
  const activeSlide = safeSlides[activeIndex];

  const progressPercent = ((activeIndex + 1) / safeSlides.length) * 100;
  const topRightLabel = activeSlide.topRightLabel ?? defaultTopRightLabel;
  const badgeText = activeSlide.badgeLabel ?? defaultBadgeLabel;

  const goToSlide = (nextIdx: number, dir: number) => {
    const normalized = ((nextIdx % safeSlides.length) + safeSlides.length) % safeSlides.length;
    setDirection(dir);
    setCurrentIndex(normalized);
  };

  /* ---------- Autoplay ---------- */
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState<boolean>(true);
  const [tabHidden, setTabHidden] = useState<boolean>(false);
  const [focusWithin, setFocusWithin] = useState<boolean>(false);
  const [reduceMotion, setReduceMotion] = useState<boolean>(false);

  // Only run while the hero is actually on screen (it lives inside a scroller)
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting && entry.intersectionRatio >= 0.5),
      { threshold: [0, 0.5, 1] }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Pause when the browser tab is hidden
  useEffect(() => {
    const onVis = () => setTabHidden(document.hidden);
    onVis();
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  // Respect "reduce motion"
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduceMotion(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Advance to the next slide. The timer restarts whenever the slide changes
  // (including manual clicks), so a click never gets skipped immediately.
  useEffect(() => {
    if (safeSlides.length < 2 || !inView || tabHidden || focusWithin || reduceMotion) return;
    const id = window.setTimeout(() => {
      setDirection(1);
      setCurrentIndex((i) => (i + 1) % safeSlides.length);
    }, AUTOPLAY_MS);
    return () => window.clearTimeout(id);
  }, [currentIndex, safeSlides.length, inView, tabHidden, focusWithin, reduceMotion]);

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={sectionRef}
        onFocus={(e) => {
          // pause only for keyboard focus, not after a mouse click on a button
          if (e.target.matches(':focus-visible')) setFocusWithin(true);
        }}
        onBlur={() => setFocusWithin(false)}
        id="home"
        aria-label="Hero showcase"
        className="relative h-[100svh] max-h-[100svh] w-full overflow-hidden overscroll-none bg-[#070C1C] text-[#D3E4F5] flex flex-col select-none"
      >
        {/* Cinematic lighting layers */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_60%_35%,rgba(79,70,229,0.55),rgba(7,12,28,0.94)_70%,#04070F_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-[#5CF2C8]/12 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-[38%] bg-gradient-to-l from-[#02040A]/90 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-[24%] bg-gradient-to-r from-[#02040A]/60 to-transparent"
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

        {/* Editorial Header Bar */}
        <header className="relative z-20 mx-auto w-full max-w-[90%] lg:max-w-[90%] shrink-0 px-5 pt-4 sm:px-10 sm:pt-6 lg:px-16 lg:pt-8">
          <div className="flex items-center justify-between gap-3 border-b border-dashed border-[#5CF2C8]/35 font-mono pb-3 sm:pb-4 text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.22em] sm:tracking-[0.32em] text-[#D3E4F5]/70">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.span
                key={`eyebrow-${activeSlide.id ?? activeIndex}`}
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
              {topRightLabel}
            </span>
          </div>
        </header>

        {/* Background Display Title (parallax ghost) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-20 sm:top-24 lg:top-28 z-0 flex items-center justify-center overflow-hidden px-3"
        >
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={`bg-title-${activeSlide.id ?? activeIndex}`}
              custom={direction}
              variants={bgTitleVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="w-full text-center font-serif font-normal uppercase leading-[0.8] tracking-[-0.03em] text-[#D3E4F5] whitespace-nowrap select-none will-change-transform [mask-image:linear-gradient(to_bottom,black_35%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_35%,transparent_100%)]"
              style={{ fontSize: 'clamp(4rem, 18vw, 200px)' }}
            >
              {activeSlide.title}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Main Stage — fits inside viewport, no scroll */}
        <div className="relative z-10 mx-auto flex w-full max-w-[90%] lg:max-w-[90%] flex-1 min-h-0 items-center px-5 py-6 sm:px-10 sm:py-8 lg:px-16 lg:py-10">
          <div className="grid w-full grid-cols-1 lg:grid-cols-12 items-center gap-6 sm:gap-8 lg:gap-10">

            {/* LEFT: Identity (5 cols) */}
            <div className="lg:col-span-5 z-20 flex w-full flex-col items-center lg:items-start justify-center min-h-0">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={`left-${activeSlide.id ?? activeIndex}`}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="w-full will-change-transform"
                >
                  <motion.div
                    variants={textContainerVariants}
                    initial="hidden"
                    animate="visible"
                    className="mx-auto lg:mx-0 w-full max-w-lg space-y-3 sm:space-y-4 text-center lg:text-left"
                  >
                    {activeSlide.introPrefix && (
                      <motion.p
                        variants={textItemVariants}
                        className="text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.32em] text-[#5CF2C8]/85"
                      >
                        {activeSlide.introPrefix}
                      </motion.p>
                    )}

                    <motion.h1
                      variants={textItemVariants}
                      className="font-serif font-normal uppercase leading-[0.95] tracking-[-0.02em] text-[#EAFFF8] whitespace-nowrap"
                      style={{ fontSize: 'clamp(1.75rem, 5.5vw, 5rem)' }}
                    >
                      {activeSlide.firstName}
                      {activeSlide.lastName && (
                        <span className="text-[#5CF2C8]">&nbsp;{activeSlide.lastName}</span>
                      )}
                    </motion.h1>

                    {/* Animated underline */}
                    <motion.span
                      variants={textItemVariants}
                      className="block h-[3px] w-14 sm:w-16 bg-gradient-to-r from-[#5CF2C8] via-[#A78BFA] to-transparent my-2 mx-auto lg:mx-0 origin-left"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.9, ease: LUXE_EASE, delay: 0.4 }}
                    />

                    {activeSlide.roleLines.length > 0 && (
                      <motion.div
                        variants={textItemVariants}
                        className="space-y-1 pt-1 flex flex-col items-center lg:items-start"
                      >
                        {activeSlide.roleLines.map((line, idx) => (
                          <p
                            key={`${line}-${idx}`}
                            className="text-[10px] sm:text-[11px] font-medium uppercase leading-[1.5] tracking-[0.24em] text-[#D3E4F5]/70"
                          >
                            {line}
                          </p>
                        ))}
                      </motion.div>
                    )}

                    <motion.p
                      variants={textItemVariants}
                      className="text-[12px] sm:text-[13px] lg:text-sm leading-[1.7] text-[#D3E4F5]/75 max-w-md mx-auto lg:mx-0"
                    >
                      {activeSlide.bio}
                    </motion.p>

                    {/* CTA & Stepper */}
                    <motion.div
                      variants={textItemVariants}
                      className="pt-3 sm:pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-5 sm:gap-6"
                    >
                      {activeSlide.ctaLabel && activeSlide.ctaHref && (
                        <MagneticCTA label={activeSlide.ctaLabel} href={activeSlide.ctaHref} />
                      )}

                      {safeSlides.length > 1 && (
                        <div className="flex items-center gap-2.5 sm:gap-3 min-w-[150px] sm:min-w-[170px]">
                          <button
                            type="button"
                            onClick={() => goToSlide(activeIndex - 1, -1)}
                            aria-label="Previous slide"
                            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-none  text-[12px] text-[#D3E4F5]/80 transition-colors hover:border-[#5CF2C8] hover:bg-[#5CF2C8]/10 hover:text-[#EAFFF8] cursor-pointer"
                          >
                            &larr;
                          </button>

                          <span
                            aria-live="polite"
                            className="text-[11px] font-semibold tracking-[0.2em] text-[#D3E4F5] tabular-nums"
                          >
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
                            {formatIndex(safeSlides.length)}
                          </span>

                          <button
                            type="button"
                            onClick={() => goToSlide(activeIndex + 1, 1)}
                            aria-label={`Next slide (${formatIndex(activeIndex + 1)} of ${formatIndex(safeSlides.length)})`}
                            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-none  text-[12px] text-[#D3E4F5]/80 transition-colors hover:border-[#5CF2C8] hover:bg-[#5CF2C8]/10 hover:text-[#EAFFF8] cursor-pointer"
                          >
                            &rarr;
                          </button>
                        </div>
                      )}
                    </motion.div>
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* RIGHT: Script Accent + Stamp + Disciplines (7 cols) */}
            <div className="lg:col-span-7 z-20 flex w-full flex-col items-center lg:items-end justify-center gap-6 sm:gap-8">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={`right-${activeSlide.id ?? activeIndex}`}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="w-full flex flex-col items-center lg:items-end justify-between gap-6 sm:gap-10 will-change-transform"
                >
                  <div className="flex flex-col items-center lg:items-end space-y-4 sm:space-y-6 text-center lg:text-right">
                    {activeSlide.scriptAccent && (
                      <motion.p
                        initial={{ opacity: 0, y: 20, rotate: -2 }}
                        animate={{ opacity: 1, y: 0, rotate: 0 }}
                        transition={{ duration: 1, ease: LUXE_EASE, delay: 0.25 }}
                        className="font-serif italic leading-[1.1] text-[#A78BFA] whitespace-pre-line [text-shadow:0_2px_30px_rgba(167,139,250,0.3)]"
                        style={{ fontSize: 'clamp(1.75rem, 4vw, 3.25rem)' }}
                      >
                        {activeSlide.scriptAccent}
                      </motion.p>
                    )}

                    {activeSlide.disciplines && activeSlide.disciplines.length > 0 && (
                      <ul
                        aria-label="Disciplines"
                        className="flex flex-wrap lg:flex-col items-center lg:items-end justify-center gap-2 lg:gap-2.5"
                      >
                        {activeSlide.disciplines.map((item, idx) => (
                          <motion.li
                            key={item}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, ease: LUXE_EASE, delay: 0.35 + idx * 0.08 }}
                            whileHover={{ x: -4 }}
                            className="px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-sm border border-[#5CF2C8]/25 border-l-2 border-l-[#A78BFA] bg-[#5CF2C8]/[0.06] text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.22em] sm:tracking-[0.24em] text-[#D3E4F5]/80 backdrop-blur-sm cursor-default"
                          >
                            {item}
                          </motion.li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {badgeText && (
                    <RotatingStamp text={badgeText} id={activeSlide.id ?? String(activeIndex)} />
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
};

export default HeroSection;