import { Link } from 'react-router-dom';

/** The brand mark: a solid arch with an opening. */
export function ArchMark({ className = 'size-7', tone = 'accent' }) {
  const fill = tone === 'light' ? 'var(--color-paper)' : 'var(--color-accent)';
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M3.5 21.5V10.5a8.5 8.5 0 0 1 17 0v11h-5.25V10.9a3.25 3.25 0 0 0-6.5 0v10.6z" fill={fill} />
    </svg>
  );
}

export function Wordmark({ to = '/', className = '' }) {
  return (
    <Link
      to={to}
      className={`inline-flex items-center gap-2 rounded-md text-ink ${className}`}
      aria-label="ArchwayGPT home"
    >
      <ArchMark className="size-6" />
      <span className="font-display text-[1.1rem] font-semibold tracking-[-0.02em]">ArchwayGPT</span>
    </Link>
  );
}
