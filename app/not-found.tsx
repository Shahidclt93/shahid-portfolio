import Link from 'next/link';

const QUICK_LINKS = [
  { label: 'About', href: '/about' },
  { label: 'Skills', href: '/skills' },
  { label: 'Projects', href: '/projects' },
  { label: 'Experience', href: '/experience' },
  { label: 'Contact', href: '/contact' },
];

export default function NotFound() {
  return (
    <section
      id="not-found"
      aria-label="Page not found"
      className="relative flex h-[100svh] max-h-[100svh] w-full select-none flex-col items-center justify-center overflow-hidden bg-[#070C1C] px-6 text-[#D3E4F5]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,rgba(79,70,229,0.45),rgba(7,12,28,0.95)_70%,#04070F_100%)]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[8%] z-0 flex justify-center overflow-hidden px-3"
      >
        <div
          className="font-serif font-normal uppercase leading-[0.8] tracking-[-0.03em] text-[#D3E4F5] opacity-[0.06] whitespace-nowrap [mask-image:linear-gradient(to_bottom,black_35%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_35%,transparent_100%)]"
          style={{ fontSize: 'clamp(6rem, 30vw, 380px)' }}
        >
          404
        </div>
      </div>

      <div className="relative z-10 flex w-full max-w-xl flex-col items-center text-center">
        <p className="font-mono text-[10px] font-medium uppercase tracking-[0.32em] text-[#5CF2C8]/80">
          Error · 404
        </p>

        <h1
          className="mt-4 font-serif font-normal uppercase leading-[0.95] tracking-[-0.02em] text-[#EAFFF8]"
          style={{ fontSize: 'clamp(2.25rem, 7vw, 4.5rem)' }}
        >
          Page <span className="whitespace-nowrap text-[#5CF2C8]">Not Found</span>
        </h1>

        <span className="mt-5 block h-[3px] w-16 bg-gradient-to-r from-[#5CF2C8] via-[#A78BFA] to-transparent" />

        <p className="mt-5 max-w-md text-[12px] leading-[1.7] text-[#D3E4F5]/75 sm:text-[13px] lg:text-sm">
          The page you are looking for doesn&apos;t exist, was moved, or the link is
          incorrect.
        </p>

        <div className="mt-7">
          <Link
            href="/"
            className="group relative inline-flex items-center gap-3 overflow-hidden rounded-none border-2 border-[#5CF2C8] bg-[#5CF2C8] px-6 py-3 text-[10px] font-bold uppercase tracking-[0.28em] text-[#02040A] shadow-[4px_4px_0_0_#A78BFA] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_#A78BFA] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0_0_#A78BFA]"
          >
            <span className="relative">Back to Home</span>
            <span className="relative inline-block transition-transform duration-300 group-hover:translate-x-1">
              &rarr;
            </span>
          </Link>
        </div>

        <ul
          aria-label="Quick links"
          className="mt-8 flex flex-wrap items-center justify-center gap-2"
        >
          {QUICK_LINKS.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="inline-block rounded-sm border border-[#5CF2C8]/25 border-l-2 border-l-[#A78BFA] bg-[#5CF2C8]/[0.06] px-3 py-1.5 font-mono text-[9px] font-medium uppercase tracking-[0.18em] text-[#D3E4F5]/80 transition-colors hover:border-[#5CF2C8]/60 hover:text-[#EAFFF8] sm:text-[10px]"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}