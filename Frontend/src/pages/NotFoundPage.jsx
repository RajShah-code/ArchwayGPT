import { Link } from 'react-router-dom';
import { ArchMark } from '../components/ArchMark';

const NotFoundPage = () => (
  <main className="grid min-h-dvh place-items-center px-6">
    <div className="flex max-w-sm flex-col items-center text-center">
      <ArchMark className="size-10" />
      <h1 className="mt-6 text-[1.75rem] font-semibold text-ink">This page doesn't exist</h1>
      <p className="mt-2 text-muted">The link may be old, or the address has a typo.</p>
      <Link
        to="/"
        className="mt-7 inline-flex h-10 items-center rounded-[var(--radius-control)] bg-ink px-4 text-[0.9rem] font-medium text-paper transition-colors hover:bg-[#26302b]"
      >
        Go to the home page
      </Link>
    </div>
  </main>
);

export default NotFoundPage;
