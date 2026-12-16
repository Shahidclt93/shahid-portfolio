'use client';

import React, { useRef, useState, useEffect, useCallback } from 'react';
import {
  motion,
  AnimatePresence,
  Variants,
  MotionConfig,
  useInView,
  useMotionValue,
  useTransform,
  animate,
} from 'framer-motion';

/* ---------- Types ---------- */

export interface Skill {
  name: string;
  level: number;
  note?: string;
}

export interface SkillCategory {
  id: string;
  label: string;
  accent: string;
  skills: Skill[];
}

export interface Stat {
  value: number;
  suffix?: string;
  label: string;
}

export interface SkillSectionProps {
  eyebrow?: string;
  title?: string;
  intro?: string;
  categories?: SkillCategory[];
  techMarquee?: string[];
  workingKnowledge?: string[];
  stats?: Stat[];
}

/* ---------- Defaults ---------- */

const LUXE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const DEFAULT_CATEGORIES: SkillCategory[] = [
  {
    id: 'frontend',
    label: 'FRONTEND',
    accent: '#5CF2C8',
    skills: [
      { name: 'React.js', level: 95, note: 'Hooks · Context · Suspense' },
      { name: 'Next.js', level: 92, note: 'App Router · SSR · SSG · ISR' },
      { name: 'TypeScript', level: 88, note: 'Strict mode · Generics' },
      { name: 'JavaScript (ES6+)', level: 93 },
      { name: 'Tailwind CSS', level: 92, note: 'Responsive · Utility-first' },
      { name: 'HTML5 / CSS3', level: 94 },
      { name: 'Vite', level: 85, note: 'Fast dev server · Build' },
      { name: 'Framer Motion', level: 85 },
      { name: 'Redux Toolkit', level: 82 },
      { name: 'Responsive Design', level: 93 },
    ],
  },
  {
    id: 'backend',
    label: 'BACKEND',
    accent: '#A78BFA',
    skills: [
      { name: 'Node.js', level: 92, note: 'Express.js · Fastify' },
      { name: 'Express.js', level: 92, note: 'REST · Middleware · Auth' },
      { name: 'RESTful APIs', level: 94, note: 'Design · Versioning' },
      { name: 'Nest.js', level: 80, note: 'TypeScript framework' },
      { name: 'Microservices', level: 85 },
      { name: 'Socket.io', level: 84, note: 'Real-time features' },
      { name: 'JWT + RBAC', level: 90, note: 'Auth · Role permissions' },
      { name: 'Third-Party API Integration', level: 86 },
    ],
  },
  {
    id: 'database',
    label: 'DATABASE',
    accent: '#7DD3FC',
    skills: [
      { name: 'MongoDB', level: 90, note:  'Aggregation · Indexing'},
      { name: 'MySQL', level: 88 },
      { name: 'PostgreSQL', level: 88, note: 'Indexing · CTEs · Schema' },
      { name: 'Redis', level: 78, note: 'Caching · Pub/Sub' },
      { name: 'Query Optimization', level: 85, note: 'N+1 · Index tuning' },
      { name: 'Schema Design', level: 86 },
    ],
  },
  {
    id: 'devops',
    label: 'DEVOPS & CLOUD',
    accent: '#FBBF24',
    skills: [
      { name: 'Docker', level: 88, note: 'Multi-stage · Compose' },
      { name: 'AWS', level: 80, note: 'Cloud computing services' },
      { name: 'Git / GitHub', level: 92, note: 'Branching · PR reviews' },
      { name: 'GitHub Actions', level: 80, note: 'CI pipelines' },
      { name: 'Linux / VPS', level: 82 },
      { name: 'Postman', level: 88, note: 'API testing · Collections' },
    ],
  },
  {
    id: 'seo',
    label: 'TECHNICAL SEO',
    accent: '#5CF2C8',
    skills: [
      { name: 'SSR / SSG for Crawlability', level: 90 },
      { name: 'SEO-friendly URLs', level: 90 },
      { name: 'Meta Tags & Semantic HTML', level: 88 },
      { name: 'Page Speed Optimization', level: 85 },
      { name: 'Core Web Vitals', level: 80 },
    ],
  },
  {
    id: 'ai',
    label: 'AI & WORKING KNOWLEDGE',
    accent: '#A78BFA',
    skills: [
      { name: 'AI-Assisted Development', level: 90, note: 'Claude · Cursor' },
      { name: 'Claude', level: 88 },
      { name: 'Cursor', level: 88 },
      { name: 'Playwright', level: 75 , note: 'Testing automation'},
      { name: 'RAG', level: 80 },
      { name: 'Prompt Engineering', level: 90, },
    ],
  },
];

const DEFAULT_MARQUEE = [
  'REACT', 'NEXT.JS', 'NODE.JS', 'EXPRESS.JS', 'TYPESCRIPT', 'MYSQL', 'POSTGRESQL', 'MONGODB',
  'REDIS', 'SOCKET.IO', 'DOCKER', 'AWS', 'NGNIX',
  'GIT', 'GITHUB ACTIONS', 'JWT', 'RBAC', 'VITE', 'TAILWIND',
];

const DEFAULT_WORKING_KNOWLEDGE = [
  'JAVASCRIPT','AI-ASSISTED DEV', 'CLAUDE', 'CURSOR',
  'POSTMAN', 'LINUX', 'VPS', 'MVC','AGILE/SCRUM', 'SEO', 'CORE WEB VITALS',
];

const DEFAULT_STATS: Stat[] = [
  { value: 2, suffix: '+', label: 'YEARS EXPERIENCE' },
  { value: 25, suffix: '+', label: 'PROJECTS SHIPPED' },
  { value: 10000, suffix: '+', label: 'MONTHLY VISITORS' },
  { value: 50, suffix: '+', label: 'ACTIVE USERS' },
];

/* ---------- Variants ---------- */

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24, filter: 'blur(8px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.8, ease: LUXE_EASE },
  },
};

/* Bottom → Top slide variants (matches AboutSection slide pattern) */
const slideVariants: Variants = {
  enter: (direction: number) => ({
    y: direction > 0 ? 60 : -60,
    opacity: 0,
    filter: 'blur(10px)',
  }),
  center: {
    y: 0,
    opacity: 1,
    filter: 'blur(0px)',
    transition: { duration: 0.7, ease: LUXE_EASE },
  },
  exit: (direction: number) => ({
    y: direction > 0 ? -50 : 50,
    opacity: 0,
    filter: 'blur(8px)',
    transition: { duration: 0.4, ease: LUXE_EASE },
  }),
};

const formatIndex = (num: number): string => String(num).padStart(2, '0');

/* ---------- Animated Counter ---------- */

const AnimatedCounter: React.FC<{ value: number; suffix?: string }> = ({ value, suffix }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const motionValue = useMotionValue(0);
  const rounded = useTransform(motionValue, (latest) => {
    const formatted = Math.round(latest);
    return formatted >= 1000 ? formatted.toLocaleString('en-US') : String(formatted);
  });

  useEffect(() => {
    if (!inView) return;
    const controls = animate(motionValue, value, { duration: 1.8, ease: LUXE_EASE });
    return controls.stop;
  }, [inView, value, motionValue]);

  return (
    <span ref={ref} className="tabular-nums">
      <motion.span>{rounded}</motion.span>
      {suffix ? <span>{suffix}</span> : null}
    </span>
  );
};

/* ---------- Skill Bar ---------- */

const SkillBar: React.FC<{ skill: Skill; accent: string; index: number }> = ({
  skill,
  accent,
  index,
}) => {
  return (
    <motion.li
      initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      transition={{ duration: 0.6, ease: LUXE_EASE, delay: index * 0.04 }}
      className="group list-none"
      aria-label={`${skill.name} — ${skill.level}%`}
    >
      <div className="flex items-baseline justify-between gap-3 mb-1.5">
        <span className="text-[12px] sm:text-[13px] font-medium tracking-[0.02em] text-[#EAFFF8]">
          {skill.name}
        </span>
        <span className="text-[10px] font-semibold tracking-[0.18em] tabular-nums text-[#5CF2C8]/70">
          {skill.level}%
        </span>
      </div>
      <div className="relative h-[7px] w-full overflow-hidden rounded-none bg-[#5CF2C8]/10">
        <motion.div
          className="skill-fill h-full rounded-none origin-left"
          style={{
            background: `linear-gradient(to right, ${accent}, ${accent}dd, #EAFFF8)`,
            boxShadow: `0 0 8px ${accent}66`,
          }}
          initial={{ width: 0 }}
          animate={{ width: `${skill.level}%` }}
          transition={{ duration: 1.1, ease: LUXE_EASE, delay: 0.15 + index * 0.05 }}
        />
      </div>
      {skill.note ? (
        <p className="mt-1 text-[9.5px] uppercase tracking-[0.18em] text-[#D3E4F5]/40">
          {skill.note}
        </p>
      ) : null}
    </motion.li>
  );
};

/* ---------- Slide Definitions ---------- */

interface SkillSlide {
  id: string;
  eyebrow: string;
}

const makeSlides = (cats: SkillCategory[]): SkillSlide[] =>
  cats.map((c) => ({ id: c.id, eyebrow: c.label }));

/* ---------- Main ---------- */

export const SkillSection: React.FC<SkillSectionProps> = ({
  eyebrow = 'TECHNICAL EXPERTISE',
  title = 'SKILLS',
  intro = 'A production-tested stack — from pixel-perfect React & Next.js interfaces to event-driven Node.js / Express.js services, REST APIs, and AWS deployment.',
  categories = DEFAULT_CATEGORIES,
  techMarquee = DEFAULT_MARQUEE,
  workingKnowledge = DEFAULT_WORKING_KNOWLEDGE,
  stats = DEFAULT_STATS,
}) => {
  const SLIDES = makeSlides(categories);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [direction, setDirection] = useState<number>(1);

  const activeIndex = currentIndex % SLIDES.length;
  const activeCat = categories[activeIndex];
  const progressPercent = ((activeIndex + 1) / SLIDES.length) * 100;

  const goToSlide = useCallback(
    (nextIdx: number, dir: number) => {
      const normalized = ((nextIdx % SLIDES.length) + SLIDES.length) % SLIDES.length;
      setDirection(dir);
      setCurrentIndex(normalized);
    },
    [SLIDES.length]
  );

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="skills"
        aria-label="Skills and technical expertise"
        className="relative h-[100svh] max-h-[100svh] w-full overflow-hidden overscroll-none bg-[#070C1C] pt-6 sm:py-10 text-[#D3E4F5] select-none flex flex-col"
      >
        {/* ambient lighting */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(79,70,229,0.35),rgba(7,12,28,0.96)_65%,#04070F_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#5CF2C8]/8 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.035] mix-blend-overlay"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          }}
        />

        {/* Ghost background title — hidden on mobile */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[8%] sm:top-[6%] z-0 hidden justify-center overflow-hidden px-3 md:flex"
        >
          <div
            className="font-serif font-normal uppercase leading-[0.8] tracking-[-0.03em] text-[#D3E4F5] opacity-[0.06] whitespace-nowrap select-none [mask-image:linear-gradient(to_bottom,black_35%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_35%,transparent_100%)]"
            style={{ fontSize: 'clamp(3rem, 15vw, 170px)' }}
          >
            SKILLS
          </div>
        </div>

        {/* Editorial header bar — desktop only (hidden on mobile) */}
        <header className="relative z-20 mx-auto hidden w-full max-w-[90%] lg:max-w-[90%] shrink-0 px-5 pt-4 sm:px-10 sm:pt-6 lg:px-16 lg:pt-8 md:block">
          <div className="flex items-center justify-between gap-3 border-b border-dashed border-[#5CF2C8]/35 font-mono pb-3 sm:pb-4 text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.22em] sm:tracking-[0.32em] text-[#D3E4F5]/70">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.span
                key={`eyebrow-${SLIDES[activeIndex].id}`}
                custom={direction}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.45, ease: LUXE_EASE }}
                className="truncate"
              >
                {SLIDES[activeIndex].eyebrow}
              </motion.span>
            </AnimatePresence>
            <span className="shrink-0 tracking-[0.18em] sm:tracking-[0.3em] text-right text-[#5CF2C8]/75">
              SKILLS · SHAHID AYDROSE
            </span>
          </div>
        </header>

        {/* Main Stage — bottom → top slides */}
        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 min-h-0 items-center px-5 py-3 sm:px-10 sm:py-4 lg:px-16 lg:py-6">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={`slide-${activeCat.id}`}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="w-full will-change-transform"
            >
              {/* Category Header */}
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="mb-4 sm:mb-6"
              >
                <motion.div variants={itemVariants} className="flex items-baseline gap-3">
                  <span
                    className="text-[10px] font-semibold tracking-[0.24em] tabular-nums"
                    style={{ color: activeCat.accent }}
                  >
                    {formatIndex(activeIndex + 1)}
                  </span>
                  <h2
                    className="font-serif font-normal uppercase leading-[0.95] tracking-[-0.02em] text-[#EAFFF8]"
                    style={{ fontSize: 'clamp(1.5rem, 4vw, 2.75rem)' }}
                  >
                    {activeCat.label.split(' ')[0]}{' '}
                    <span style={{ color: activeCat.accent }}>
                      {activeCat.label.split(' ').slice(1).join(' ')}
                    </span>
                  </h2>
                  <span
                    className="ml-auto h-[1px] flex-1 bg-gradient-to-r from-[#5CF2C8]/40 to-transparent"
                    aria-hidden="true"
                  />
                </motion.div>
              </motion.div>

              {/* Skills grid — scrollable within slide */}
              <div className="skill-slide-scroll max-h-[52vh] sm:max-h-[56vh] overflow-y-auto pr-2 pb-2">
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 sm:gap-y-5">
                  {activeCat.skills.map((skill, i) => (
                    <SkillBar
                      key={`${activeCat.id}-${skill.name}`}
                      skill={skill}
                      accent={activeCat.accent}
                      index={i}
                    />
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Footer Controls — Prev / Stepper / Next */}
        <div className="relative z-20 mx-auto w-full max-w-7xl shrink-0 px-5 pb-4 sm:px-10 sm:pb-6 lg:px-16 lg:pb-8">
          <div className="flex items-center justify-between gap-4 mt-8">
            {/* Prev */}
            <button
              type="button"
              onClick={() => goToSlide(activeIndex - 1, -1)}
              aria-label="Previous skill category"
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
              aria-label="Next skill category"
              className="group inline-flex items-center py-3 pl-6 gap-2 text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.24em] text-[#D3E4F5]/70 hover:text-[#EAFFF8] transition-colors cursor-pointer"
            >
              NEXT
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                &rarr;
              </span>
            </button>
          </div>

          {/* Quick dot steppers for all categories */}
          <div className="mt-3 flex items-center justify-center gap-2">
            {SLIDES.map((slide, i) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => goToSlide(i, i > activeIndex ? 1 : -1)}
                aria-label={`Go to ${slide.eyebrow}`}
                className={`h-1.5 rounded-none transition-all duration-300 ${
                  i === activeIndex
                    ? 'w-5 bg-[#5CF2C8]'
                    : 'w-1.5 bg-[#5CF2C8]/25 hover:bg-[#5CF2C8]/60'
                }`}
              />
            ))}
          </div>
        </div>

        <style>{`
          .skill-slide-scroll::-webkit-scrollbar { width: 3px; }
          .skill-slide-scroll::-webkit-scrollbar-track {
            background: rgba(92,242,200,0.08);
            border-radius: 0;
          }
          .skill-slide-scroll::-webkit-scrollbar-thumb {
            background: rgba(92,242,200,0.4);
            border-radius: 0;
          }
          .skill-slide-scroll::-webkit-scrollbar-thumb:hover {
            background: rgba(92,242,200,0.7);
          }
        `}</style>
      </section>
    </MotionConfig>
  );
};

export default SkillSection;
