'use client';

import React, { useRef, useState, useEffect, useCallback } from 'react';
import {
  motion,
  AnimatePresence,
  Variants,
  MotionConfig,
} from 'framer-motion';

/* ---------- Types ---------- */

export interface Project {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  year: string;
  role: string;
  stack: string[];
  description: string;
  highlights: string[];
  liveUrl?: string;
  repoUrl?: string;
  accent: string;
  metric?: { value: string; label: string };
}

export interface ProjectSectionProps {
  eyebrow?: string;
  title?: string;
  intro?: string;
  projects?: Project[];
}

/* ---------- Defaults ---------- */

const LUXE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];


const DEFAULT_PROJECTS: Project[] = [
  {
    id: 'iwazone-holidays',
    index: '01',
    title: 'IWAZONE HOLIDAYS',
    subtitle: 'Tour & Travel Management Platform',
    year: '2025',
    role: 'Full Stack Developer',
    stack: [
      'React.js',
      'TanStack Query',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Socket.io',
      'React Flow',
      'Nginx',
    ],
    description:
      'Engineered and deployed a full-scale travel platform featuring an integrated booking engine, CRM systems, payment processing, and AI-powered agent capabilities. Optimized MongoDB schemas and indexes, reducing query time by 20–30% on high-traffic pages.',
    highlights: [
      'End-to-end booking workflow & admin dashboard',
      'Payment gateway integration & RESTful APIs',
      'AI agent implementation',
      'MongoDB optimization · 20–30% faster queries',
      'CRM systems & real-time communication',
    ],
    liveUrl: 'https://iwazone.com/',
    accent: '#5CF2C8',
    metric: { value: '30%', label: 'FASTER DATABASE QUERIES' },
  },
  {
    id: 'repurpose-studio',
    index: '02',
    title: 'AI CONTENT STUDIO',
    subtitle: 'AI-Powered Content Repurposing Platform',
    year: '2025',
    role: 'Full Stack Developer',
    stack: [
      'React 18',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'Gemini AI',
      'Prisma',
      'SQLite',
      'BullMQ',
      'Redis',
      'Docker',
    ],
    description:
      'Developed an AI-driven content studio that transforms long-form articles and YouTube transcripts into platform-ready social content. Integrated retrieval-augmented generation (RAG), automated media processing, and scheduled publishing workflows into a unified creator dashboard.',
    highlights: [
      'AI-powered social content generation with Gemini',
      'RAG-based contextual content generation',
      'Rich text editing with TipTap',
      'Automated image cropping & background removal',
      'Background job processing with BullMQ & Redis',
    ],
    liveUrl: 'https://repurpose-studio-zeta.vercel.app/',
    repoUrl: 'https://github.com/Shahidclt93/repurposeStudio',
    accent: '#A78BFA',
    metric: { value: 'AI+', label: 'CONTENT AUTOMATION' },
  },
  {
    id: 'micro-ats',
    index: '03',
    title: 'MICRO-ATS',
    subtitle: 'Smart Interview Scheduling System',
    year: '2025',
    role: 'Full Stack Developer',
    stack: [
      'React 19',
      'Redux Toolkit',
      'React Redux',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Axios',
      'Tailwind CSS',
      'Helmet',
    ],
    description:
      'Built a streamlined applicant tracking and interview coordination platform designed to simplify recruitment workflows, centralize candidate information, and improve communication between hiring teams and applicants.',
    highlights: [
      'Centralized candidate & recruitment management',
      'Interview scheduling workflow',
      'React-based interactive dashboard',
      'REST API integration with Express.js',
      'Structured candidate tracking & coordination',
    ],
    liveUrl: 'https://micro-ats-nine.vercel.app',
    repoUrl: 'https://github.com/Shahidclt93/micro-ats',
    accent: '#7DD3FC',
    metric: { value: 'ATS', label: 'RECRUITMENT WORKFLOW' },
  },
  {
    id: 'spendwise',
    index: '04',
    title: 'SPENDWISE',
    subtitle: 'Personal Finance & Expense Tracker',
    year: '2025',
    role: 'Full Stack Developer',
    stack: [
      'Next.js 15',
      'React 19',
      'Drizzle ORM',
      'Neon PostgreSQL',
      'Clerk',
      'Recharts',
      'Tailwind CSS',
      'Framer Motion',
    ],
    description:
      'Developed a modern personal finance application that brings income tracking, expense management, and budget planning into a unified financial dashboard, with interactive data visualizations and secure user authentication.',
    highlights: [
      'Income & expense tracking',
      'Budget creation & financial monitoring',
      'Interactive financial charts with Recharts',
      'Secure authentication with Clerk',
      'Serverless PostgreSQL with Neon & Drizzle ORM',
    ],
    liveUrl: 'https://spendwise-expense-tracker-woad.vercel.app/',
    repoUrl: 'https://github.com/Shahidclt93/spendwise-expense-tracker',
    accent: '#FBBF24',
    metric: { value: '360°', label: 'FINANCIAL OVERVIEW' },
  },
  {
    id: 'school-management',
    index: '05',
    title: 'SCHOOL MANAGEMENT SYSTEM',
    subtitle: 'Role-Based Education Management Platform',
    year: '2025',
    role: 'Full Stack Developer',
    stack: [
      'React.js',
      'Redux Toolkit',
      'Node.js',
      'Express.js',
      'MongoDB',
      'JWT',
      'Bcrypt',
      'Formik',
      'Yup',
    ],
    description:
      'Designed and developed a centralized school administration system with dedicated management modules for students, staff, and librarians, supported by secure authentication and role-based access control.',
    highlights: [
      'Admin, Student, Staff & Librarian management',
      'Secure JWT authentication & password hashing',
      'Role-based dashboards and protected routes',
      'Dynamic profile management & CRUD operations',
      'Validated forms with Formik & Yup',
    ],
    repoUrl: 'https://github.com/Shahidclt93/schoolmanagementsystem',
    accent: '#86EFAC',
    metric: { value: '4', label: 'MANAGEMENT ROLES' },
  },
  {
    id: 'career-craft',
    index: '06',
    title: 'CAREERCRAFT',
    subtitle: 'Job Recruitment & Application Portal',
    year: '2025',
    role: 'Full Stack Developer',
    stack: [
      'React.js',
      'Redux Toolkit',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Cloudinary',
      'Tailwind CSS',
    ],
    description:
      'Developed a full-stack recruitment platform that connects job seekers with employers through structured job listings, application submissions, and an administrative hiring management dashboard.',
    highlights: [
      'Job posting & application management',
      'Dedicated administrative dashboard',
      'Create, manage & remove job listings',
      'Centralized applicant tracking workflow',
      'Cloudinary-powered media management',
    ],
    liveUrl: 'https://careercraft-frontend.onrender.com/',
    repoUrl: 'https://github.com/Shahidclt93/CareerCraft-JobPortal',
    accent: '#F9A8D4',
    metric: { value: '360°', label: 'HIRING MANAGEMENT' },
  },
];


/* ---------- Variants ---------- */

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

const formatIndex = (num: number): string => String(num).padStart(2, '0');

/* ---------- GitHub icon ---------- */

const GithubIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    width="11"
    height="11"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
  </svg>
);

/* ---------- Flip Card ---------- */

const FlipCard: React.FC<{ project: Project; index: number }> = ({
  project,
  index,
}) => {
  const [flipped, setFlipped] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, x: 40, filter: 'blur(6px)' }}
      animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
      transition={{ duration: 0.7, ease: LUXE_EASE, delay: index * 0.06 }}
      className="snap-center shrink-0 basis-[85%] sm:basis-[46%] lg:basis-[31%] xl:basis-[30%] px-2"
      style={{ perspective: '1400px' }}
    >
      <div
        className="group relative w-full"
        onMouseEnter={() => setFlipped(true)}
        onMouseLeave={() => setFlipped(false)}
        onFocus={() => setFlipped(true)}
        onBlur={() => setFlipped(false)}
      >
        <motion.div
          className="relative w-full"
          style={{ transformStyle: 'preserve-3d' }}
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: 0.75, ease: LUXE_EASE }}
        >
          {/* ---------- FRONT ---------- */}
          <div
            className="relative flex aspect-[4/3] w-full flex-col justify-between overflow-hidden rounded-none border border-[#5CF2C8]/20 bg-[#02040A]/60 p-4 backdrop-blur-sm transition-colors duration-500 group-hover:border-[#5CF2C8]/45 sm:aspect-[16/10] sm:p-5"
            style={{ backfaceVisibility: 'hidden' }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
              style={{
                background: `radial-gradient(ellipse at 0% 0%, ${project.accent}22, transparent 60%)`,
              }}
            />

            <div className="relative z-10 flex items-start justify-between gap-2">
              <div className="flex items-baseline gap-2">
                <span
                  className="font-serif text-2xl leading-none tabular-nums sm:text-3xl"
                  style={{ color: project.accent }}
                >
                  {project.index}
                </span>
                <span className="text-[8px] font-semibold uppercase tracking-[0.24em] text-[#D3E4F5]/40">
                  {project.year}
                </span>
              </div>

              {project.metric && (
                <div className="text-right">
                  <div
                    className="font-serif leading-none"
                    style={{ color: project.accent, fontSize: '1.15rem' }}
                  >
                    {project.metric.value}
                  </div>
                  <div className="mt-0.5 text-[7.5px] font-medium uppercase tracking-[0.18em] text-[#D3E4F5]/45">
                    {project.metric.label}
                  </div>
                </div>
              )}
            </div>

            <div className="relative z-10 space-y-1.5">
              <p className="text-[8.5px] font-semibold uppercase tracking-[0.24em] text-[#5CF2C8]/70">
                {project.subtitle}
              </p>
              <h3
                className="font-serif font-normal uppercase leading-[1.05] tracking-[-0.01em] text-[#EAFFF8]"
                style={{ fontSize: 'clamp(1rem, 2.2vw, 1.45rem)' }}
              >
                {project.title}
              </h3>
              <p className="line-clamp-3 text-[11px] leading-[1.55] text-[#D3E4F5]/65">
                {project.description}
              </p>
            </div>

            <div className="relative z-10 flex items-center justify-between gap-2">
              <p className="text-[8px] font-semibold uppercase tracking-[0.2em] text-[#D3E4F5]/40">
                {project.role}
              </p>
              <span className="text-[8px] font-semibold uppercase tracking-[0.2em] text-[#5CF2C8]/60">
                HOVER TO FLIP ⟲
              </span>
            </div>
          </div>

          {/* ---------- BACK ---------- */}
          <div
            className="absolute inset-0 flex aspect-[4/3] w-full flex-col justify-between overflow-hidden rounded-none border p-4 backdrop-blur-sm sm:aspect-[16/10] sm:p-5"
            style={{
              backfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
              borderColor: `${project.accent}55`,
              background: `linear-gradient(160deg, ${project.accent}14, #02040Aee 55%)`,
            }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background: `radial-gradient(ellipse at 100% 0%, ${project.accent}22, transparent 65%)`,
              }}
            />

            <div className="relative z-10 space-y-1">
              <p
                className="text-[8.5px] font-semibold uppercase tracking-[0.24em]"
                style={{ color: project.accent }}
              >
                {project.subtitle}
              </p>
              <h3
                className="font-serif font-normal uppercase leading-[1.05] text-[#EAFFF8]"
                style={{ fontSize: 'clamp(0.95rem, 2vw, 1.3rem)' }}
              >
                {project.title}
              </h3>
            </div>

            <div className="relative z-10 flex flex-1 flex-col justify-center gap-3 py-2">
              <ul className="space-y-1.5">
                {project.highlights.slice(0, 3).map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 text-[9px]"
                      style={{ color: project.accent }}
                    >
                      ✦
                    </span>
                    <span className="text-[10px] leading-[1.4] text-[#D3E4F5]/80">
                      {h}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-x-2 gap-y-1">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="text-[7.5px] font-semibold uppercase tracking-[0.16em]"
                    style={{ color: `${project.accent}cc` }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative z-10 flex items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="group/btn inline-flex items-center gap-1.5 rounded-none border px-3 py-1.5 text-[8.5px] font-semibold uppercase tracking-[0.2em] text-[#EAFFF8] transition-colors duration-300"
                    style={{
                      borderColor: `${project.accent}66`,
                      background: `${project.accent}12`,
                    }}
                  >
                    VIEW LIVE
                    <span className="inline-block transition-transform duration-300 group-hover/btn:translate-x-0.5">
                      &rarr;
                    </span>
                  </a>
                )}

                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} source code on GitHub`}
                    onClick={(e) => e.stopPropagation()}
                    className="group/btn inline-flex items-center gap-1.5 rounded-none border px-3 py-1.5 text-[8.5px] font-semibold uppercase tracking-[0.2em] text-[#D3E4F5]/85 transition-colors duration-300 hover:text-[#EAFFF8]"
                    style={{ borderColor: `${project.accent}44` }}
                  >
                    <GithubIcon />
                    GITHUB
                  </a>
                )}

                {!project.liveUrl && !project.repoUrl && (
                  <span className="text-[8px] font-semibold uppercase tracking-[0.2em] text-[#D3E4F5]/35">
                    INTERNAL TOOL
                  </span>
                )}
              </div>

              <span className="text-[8px] font-semibold uppercase tracking-[0.2em] text-[#D3E4F5]/40">
                ⟲ BACK
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

/* ---------- Main ---------- */

export const ProjectSection: React.FC<ProjectSectionProps> = ({
  eyebrow = 'SELECTED WORK',
  title = 'PROJECTS',
  intro = 'Production platforms shipped end-to-end — from schema design and APIs to pixel-perfect, SEO-optimized frontends. Each one lives, scales, and serves real users.',
  projects = DEFAULT_PROJECTS,
}) => {
  const safeProjects = projects.length > 0 ? projects : DEFAULT_PROJECTS;
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const resumeTimeoutRef = useRef<number | null>(null);

  const total = safeProjects.length;

  /* Scroll the horizontal track to a given card index */
  const scrollToCard = useCallback(
    (idx: number, behavior: ScrollBehavior = 'smooth') => {
      const track = trackRef.current;
      if (!track) return;
      const card = track.children[idx] as HTMLElement | undefined;
      if (!card) return;
      const offset = card.offsetLeft - track.offsetLeft;

      /* Pause auto-scroll while the smooth jump is animating, then resume */
      isPausedRef.current = true;
      track.scrollTo({ left: offset, behavior });

      if (resumeTimeoutRef.current) {
        window.clearTimeout(resumeTimeoutRef.current);
      }
      resumeTimeoutRef.current = window.setTimeout(() => {
        isPausedRef.current = false;
      }, 700);
    },
    []
  );

  const goToSlide = useCallback(
    (nextIdx: number) => {
      const normalized = ((nextIdx % total) + total) % total;
      setCurrentIndex(normalized);
      scrollToCard(normalized);
    },
    [total, scrollToCard]
  );

  /* Keep index in sync while the user scrolls the track manually */
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const onScroll = () => {
      const children = Array.from(track.children) as HTMLElement[];
      if (children.length === 0) return;
      const center = track.scrollLeft + track.clientWidth / 2;
      let closest = 0;
      let minDist = Infinity;
      children.forEach((child, i) => {
        const childCenter =
          child.offsetLeft - track.offsetLeft + child.clientWidth / 2;
        const dist = Math.abs(childCenter - center);
        if (dist < minDist) {
          minDist = dist;
          closest = i;
        }
      });
      const logical = closest % total;
      setCurrentIndex((prev) => (prev === logical ? prev : logical));
    };
    track.addEventListener('scroll', onScroll, { passive: true });
    return () => track.removeEventListener('scroll', onScroll);
  }, [total]);

  const progressPercent = ((currentIndex + 1) / total) * 100;

  /* Keyboard navigation — when the track is focused */
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        goToSlide(currentIndex + 1);
      }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        goToSlide(currentIndex - 1);
      }
    };
    el.addEventListener('keydown', onKey);
    return () => el.removeEventListener('keydown', onKey);
  }, [currentIndex, goToSlide]);

  /* ---------- Auto-scroll carousel (continuous, jitter-free) ---------- */
  const isPausedRef = useRef(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || total <= 1) return;

    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    /* Disable CSS smooth scrolling during the rAF loop — this is what
       prevents the per-frame jitter. We restore it just before any
       programmatic smooth scroll (see scrollToCard). */
    const originalBehavior = track.style.scrollBehavior;
    track.style.scrollBehavior = 'auto';

    let frameId: number;
    let lastTime = performance.now();
    const SPEED = 45; // pixels per second

    const step = (time: number) => {
      const delta = Math.min((time - lastTime) / 1000, 0.05); // clamp big tab-switch gaps
      lastTime = time;

      if (!isPausedRef.current) {
        const halfWidth = track.scrollWidth / 2;

        track.scrollLeft += SPEED * delta;

        if (halfWidth > 0 && track.scrollLeft >= halfWidth) {
          track.scrollLeft -= halfWidth;
        }
      }

      frameId = requestAnimationFrame(step);
    };

    frameId = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(frameId);
      track.style.scrollBehavior = originalBehavior;
    };
  }, [total]);

  /* Pause / resume helpers */
  const pauseAuto = () => {
    isPausedRef.current = true;
  };
  const resumeAuto = () => {
    isPausedRef.current = false;
  };

  /* Touch: pause on start, resume after momentum has settled */
  const handleTouchStart = () => {
    pauseAuto();
  };
  const handleTouchEnd = () => {
    if (resumeTimeoutRef.current) {
      window.clearTimeout(resumeTimeoutRef.current);
    }
    resumeTimeoutRef.current = window.setTimeout(() => {
      resumeAuto();
    }, 900);
  };

  useEffect(() => {
    return () => {
      if (resumeTimeoutRef.current) {
        window.clearTimeout(resumeTimeoutRef.current);
      }
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="projects"
        aria-label="Selected projects"
        className="relative flex h-[100svh] max-h-[100svh] w-full select-none flex-col overflow-hidden overscroll-none bg-[#070C1C] text-[#D3E4F5]"
      >
        {/* Cinematic lighting layers */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_15%,rgba(79,70,229,0.4),rgba(7,12,28,0.95)_70%,#04070F_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#5CF2C8]/10 to-transparent"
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
          className="pointer-events-none absolute inset-x-0 top-[8%] z-0 flex justify-center overflow-hidden px-3 sm:top-[6%]"
        >
          <div
            className="select-none whitespace-nowrap font-serif font-normal uppercase leading-[0.8] tracking-[-0.03em] text-[#D3E4F5] opacity-[0.06] [mask-image:linear-gradient(to_bottom,black_35%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_35%,transparent_100%)]"
            style={{ fontSize: 'clamp(3rem, 15vw, 170px)' }}
          >
            PROJECTS
          </div>
        </div>

        {/* Editorial header bar */}
        <header className="relative z-20 mx-auto w-full max-w-[90%] lg:max-w-[90%] shrink-0 px-5 pt-4 sm:px-10 sm:pt-6 lg:px-16 lg:pt-8">
          <div className="flex items-center justify-between gap-3 border-b border-dashed border-[#5CF2C8]/35 font-mono pb-3 text-[9px] font-medium uppercase tracking-[0.22em] text-[#D3E4F5]/70 sm:pb-4 sm:text-[10px] sm:tracking-[0.32em]">
            <AnimatePresence mode="wait">
              <motion.span
                key={`eyebrow-${safeProjects[currentIndex].id}`}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.45, ease: LUXE_EASE }}
                className="truncate"
              >
                {eyebrow}
              </motion.span>
            </AnimatePresence>
            <span className="shrink-0 text-right tracking-[0.18em] text-[#5CF2C8]/75 sm:tracking-[0.3em]">
              PROJECTS · SHAHID AYDROSE
            </span>
          </div>
        </header>

        {/* Main Stage — horizontal flip-card carousel */}
        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 min-h-0 flex-col justify-center px-3 py-3 sm:px-8 sm:py-4 lg:px-12 lg:py-6">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-4 sm:space-y-5"
          >
            {/* Section heading */}
            <motion.div variants={itemVariants} className="space-y-1 px-2">
              <div className="flex items-baseline gap-3">
                <span
                  className="text-[10px] font-semibold tabular-nums tracking-[0.24em]"
                  style={{ color: safeProjects[currentIndex].accent }}
                >
                  {formatIndex(currentIndex + 1)}
                </span>
                <h2
                  className="font-serif font-normal uppercase leading-[0.95] tracking-[-0.02em] text-[#EAFFF8]"
                  style={{ fontSize: 'clamp(1.5rem, 4vw, 2.75rem)' }}
                >
                  {title.split(' ')[0]}{' '}
                  <span style={{ color: safeProjects[currentIndex].accent }}>
                    {title.split(' ').slice(1).join(' ')}
                  </span>
                </h2>
                <span
                  className="ml-auto h-[1px] flex-1 bg-gradient-to-r from-[#5CF2C8]/40 to-transparent"
                  aria-hidden="true"
                />
              </div>
              <p className="max-w-2xl text-[11px] leading-[1.65] text-[#D3E4F5]/60 sm:text-[12px]">
                {intro}
              </p>
            </motion.div>

            {/* Horizontal flip-card track */}
            <motion.div variants={itemVariants} className="relative">
              <div
                ref={trackRef}
                tabIndex={0}
                aria-label="Project cards, horizontally scrollable"
                className="project-track flex gap-1 overflow-x-auto overflow-y-hidden pb-3 pt-1 outline-none"
                onMouseEnter={pauseAuto}
                onMouseLeave={resumeAuto}
                onFocus={pauseAuto}
                onBlur={resumeAuto}
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
              >
                {safeProjects.map((project, i) => (
                  <FlipCard key={project.id} project={project} index={i} />
                ))}
                {/* Duplicate set for seamless looping while auto-scrolling */}
                {safeProjects.map((project, i) => (
                  <FlipCard
                    key={`dup-${project.id}`}
                    project={project}
                    index={i}
                  />
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Footer Controls — Prev / Stepper / Next */}
        <div className="relative z-20 mx-auto w-full max-w-7xl shrink-0 px-5 pb-4 sm:px-10 sm:pb-6 lg:px-16 lg:pb-8">
          <div className="flex items-center justify-between gap-4">
            {/* Prev */}
            <button
              type="button"
              onClick={() => goToSlide(currentIndex - 1)}
              aria-label="Previous project"
              className="group inline-flex py-3 pr-6 cursor-pointer items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.24em] text-[#D3E4F5]/70 transition-colors hover:text-[#EAFFF8] sm:text-[10px]"
            >
              <span className="inline-block transition-transform duration-300 group-hover:-translate-x-1">
                &larr;
              </span>
              PREV
            </button>

            {/* Stepper */}
            <div className="mx-4 flex max-w-xs flex-1 items-center gap-3">
              <span className="text-[11px] font-semibold tabular-nums tracking-[0.2em] text-[#D3E4F5]">
                {formatIndex(currentIndex + 1)}
              </span>
              <div className="relative h-[1.5px] flex-1 overflow-hidden rounded-none bg-[#5CF2C8]/20">
                <motion.div
                  className="h-full rounded-none bg-gradient-to-r from-[#5CF2C8] via-[#7DD3FC] to-[#A78BFA] shadow-[0_0_10px_rgba(92,242,200,0.6)]"
                  animate={{ width: `${progressPercent}%` }}
                  transition={{ type: 'spring', stiffness: 240, damping: 28 }}
                />
              </div>
              <span className="text-[11px] font-semibold tabular-nums tracking-[0.2em] text-[#5CF2C8]/55">
                {formatIndex(total)}
              </span>
            </div>

            {/* Next */}
            <button
              type="button"
              onClick={() => goToSlide(currentIndex + 1)}
              aria-label="Next project"
              className="group inline-flex py-3 pl-6 cursor-pointer items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.24em] text-[#D3E4F5]/70 transition-colors hover:text-[#EAFFF8] sm:text-[10px]"
            >
              NEXT
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                &rarr;
              </span>
            </button>
          </div>

          {/* Quick dot steppers for all projects */}
          <div className="mt-3 flex items-center justify-center gap-2">
            {safeProjects.map((project, i) => (
              <button
                key={project.id}
                type="button"
                onClick={() => goToSlide(i)}
                aria-label={`Go to ${project.title}`}
                className={`h-1.5 rounded-none transition-all duration-300 ${
                  i === currentIndex
                    ? 'w-5 bg-[#5CF2C8]'
                    : 'w-1.5 bg-[#5CF2C8]/25 hover:bg-[#5CF2C8]/60'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Scoped styles for the horizontal track */}
        <style>{`
          .project-track {
            /* NOTE: no scroll-behavior here — JS switches it on demand */
            -webkit-overflow-scrolling: touch;
            scrollbar-width: none;        /* Firefox */
            -ms-overflow-style: none;     /* legacy Edge / IE */
          }
          .project-track::-webkit-scrollbar {
            display: none;                /* Chrome, Safari, Edge */
            width: 0;
            height: 0;
          }
          .project-track:focus-visible {
            box-shadow: 0 0 0 1px rgba(92,242,200,0.3);
            border-radius: 0;
          }
        `}</style>
      </section>
    </MotionConfig>
  );
};

export default ProjectSection;