import { Wordmark, ArchMark } from './ArchMark';

/** Concentric arch outlines, like the voussoir rings of a stone archway. */
export function ArchRings({ className = '' }) {
  return (
    <svg
      viewBox="0 0 400 520"
      className={className}
      aria-hidden="true"
      preserveAspectRatio="xMidYMax meet"
      style={{ maskImage: 'linear-gradient(to bottom, #000 0%, #000 38%, transparent 72%)' }}
    >
      {[0, 1, 2, 3, 4].map((i) => {
        const inset = 36 + i * 34;
        const w = 400 - inset * 2;
        const r = w / 2;
        return (
          <path
            key={i}
            d={`M${inset} 520 V${r + inset} a${r} ${r} 0 0 1 ${w} 0 V520`}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.25"
            opacity={0.5 - i * 0.08}
          />
        );
      })}
    </svg>
  );
}

export default function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
      <main className="flex flex-col px-6 py-6 sm:px-10">
        <Wordmark />
        <div className="mx-auto flex w-full max-w-[400px] flex-1 flex-col justify-center py-12">
          <h1 className="text-[2rem] font-semibold leading-[1.1] text-ink">{title}</h1>
          {subtitle && <p className="mt-2.5 text-[0.95rem] text-muted">{subtitle}</p>}
          <div className="mt-8">{children}</div>
          {footer && <div className="mt-8 text-[0.9rem] text-muted">{footer}</div>}
        </div>
      </main>

      <aside className="relative hidden overflow-hidden p-6 lg:block" aria-hidden="true">
        <div className="arch animate-rise relative flex h-full flex-col justify-end overflow-hidden bg-accent-deep p-10 text-[#cfe1d8]">
          <ArchRings className="absolute inset-x-0 bottom-0 mx-auto h-[88%] w-auto text-[#7fb3a0]" />
          <div className="relative">
            <ArchMark className="mb-6 size-10" tone="light" />
            <p className="max-w-[26ch] font-display text-[1.6rem] font-medium leading-[1.2] tracking-[-0.02em] text-paper">
              Every conversation you start is saved to your account, and only you can open it.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}
