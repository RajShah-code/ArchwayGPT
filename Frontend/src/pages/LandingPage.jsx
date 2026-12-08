import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GithubLogo, ArrowRight } from '@phosphor-icons/react';
import { Wordmark, ArchMark } from '../components/ArchMark';
import { ArchRings } from '../components/AuthLayout';
import Composer from '../components/Composer';
import Markdown from '../components/Markdown';
import useAuthStore from '../context/authStore';
import { setPendingPrompt } from '../lib/session';

const STARTERS = [
  'Explain recursion with a real example',
  'Review this SQL query for performance',
  'Plan a two-week study schedule for DSA',
];

const SAMPLE_ANSWER = `Debouncing waits until input has **stopped** for a set time before running.

\`\`\`js
function debounce(fn, wait = 300) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), wait);
  };
}
\`\`\`

Use it for search-as-you-type, so you send one request after the user pauses instead of one per keystroke.`;

const PRIVACY_FACTS = [
  {
    term: 'Separate accounts',
    detail: 'Every thread is tied to the account that created it. No other user can list, open, continue or delete it.',
  },
  {
    term: 'Hashed passwords',
    detail: 'Passwords are stored as bcrypt hashes, never as plain text.',
  },
  {
    term: 'Signed sessions',
    detail: 'You stay logged in with a signed token that expires after seven days.',
  },
  {
    term: 'Delete anytime',
    detail: 'Remove a single conversation, or your whole account and everything in it.',
  },
];

const LandingPage = () => {
  const [prompt, setPrompt] = useState('');
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const navigate = useNavigate();

  const ask = (text) => {
    setPendingPrompt(text);
    navigate(isAuthenticated ? '/chat' : '/signup');
  };

  return (
    <div className="min-h-dvh">
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <header className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5 sm:px-8">
        <Wordmark />
        <nav className="flex items-center gap-1.5" aria-label="Account">
          {isAuthenticated ? (
            <Link
              to="/chat"
              className="inline-flex h-9 items-center gap-1.5 rounded-[var(--radius-control)] bg-ink px-3.5 text-[0.875rem] font-medium text-paper transition-colors hover:bg-[#26302b]"
            >
              Open your chats <ArrowRight size={15} weight="bold" />
            </Link>
          ) : (
            <>
              <Link to="/login" className="inline-flex h-9 items-center rounded-[var(--radius-control)] px-3.5 text-[0.875rem] font-medium text-ink transition-colors hover:bg-ink/[0.06]">
                Log in
              </Link>
              <Link to="/signup" className="inline-flex h-9 items-center rounded-[var(--radius-control)] bg-ink px-3.5 text-[0.875rem] font-medium text-paper transition-colors hover:bg-[#26302b]">
                Sign up
              </Link>
            </>
          )}
        </nav>
      </header>

      <main id="main">
        {/* Hero: the arch holds a working prompt box */}
        <section className="mx-auto grid max-w-[1200px] items-center gap-8 px-5 pb-20 pt-6 sm:gap-12 sm:px-8 md:pt-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16 lg:pb-28">
          <div className="animate-fade-up max-w-[34rem]">
            <h1 className="text-[2.6rem] font-semibold leading-[1.04] text-ink sm:text-[3.4rem] lg:text-[4rem]">
              Think out loud. Pick up where you left off.
            </h1>
            <p className="mt-5 max-w-[30rem] text-[1.075rem] sm:mt-6 leading-relaxed text-ink-soft">
              ArchwayGPT is an AI assistant that saves every conversation to your own private history, so nothing
              gets lost between sessions.
            </p>
            {!isAuthenticated && (
              <p className="mt-8 hidden text-[0.925rem] text-muted sm:block">
                Have an account?{' '}
                <Link to="/login" className="font-medium text-accent underline-offset-4 hover:underline">
                  Log in
                </Link>
              </p>
            )}
          </div>

          <div className="arch animate-rise relative overflow-hidden bg-accent-deep px-5 pb-5 pt-[min(42%,13rem)] sm:px-8 sm:pb-8">
            <ArchRings className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto h-full w-auto text-[#6fa893]" />
            <div className="relative">
              <p className="mb-3 font-display text-[1.15rem] font-medium text-paper">What are you working on?</p>
              <Composer
                value={prompt}
                onChange={setPrompt}
                onSubmit={ask}
                minRows={2}
                label="Your question"
                placeholder={
                  isAuthenticated
                    ? 'Ask anything. It opens as a new chat.'
                    : "Ask anything. You'll create an account, then get your answer."
                }
              />
              <ul className="mt-4 flex flex-col gap-1" aria-label="Example questions">
                {STARTERS.map((s) => (
                  <li key={s}>
                    <button
                      type="button"
                      onClick={() => ask(s)}
                      className="group flex w-full items-center justify-between gap-3 rounded-[var(--radius-control)] px-2.5 py-2 text-left text-[0.9rem] text-[#d4e5dc] transition-colors hover:bg-white/[0.07] hover:text-paper"
                    >
                      {s}
                      <ArrowRight size={15} className="shrink-0 opacity-0 transition-[opacity,transform] duration-200 group-hover:translate-x-0.5 group-hover:opacity-100" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Privacy */}
        <section className="border-y border-line bg-paper">
          <div className="mx-auto grid max-w-[1200px] gap-12 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20">
            <div>
              <h2 className="text-[2rem] font-semibold leading-[1.1] text-ink sm:text-[2.5rem]">
                Your history is yours alone.
              </h2>
              <p className="mt-5 max-w-[28rem] leading-relaxed text-ink-soft">
                Sign in from any device and your threads are there. Sign in as someone else and they aren't.
              </p>
            </div>
            <dl className="divide-y divide-line">
              {PRIVACY_FACTS.map(({ term, detail }) => (
                <div key={term} className="grid gap-1.5 py-5 first:pt-0 last:pb-0 sm:grid-cols-[11rem_1fr] sm:gap-8">
                  <dt className="font-medium text-ink">{term}</dt>
                  <dd className="leading-relaxed text-ink-soft">{detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Answers */}
        <section className="mx-auto grid max-w-[1200px] items-center gap-12 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-20">
          <figure className="order-2 lg:order-1">
            <div className="rounded-[var(--radius-panel)] bg-sheet p-6 shadow-[var(--shadow-lift)] sm:p-8">
              <div className="mb-5 flex justify-end">
                <p className="max-w-[85%] rounded-[14px] rounded-br-[4px] bg-canvas px-4 py-2.5 text-[0.95rem] text-ink">
                  What's debouncing in JavaScript?
                </p>
              </div>
              <div className="flex gap-3.5">
                <ArchMark className="mt-1 size-5 shrink-0" />
                <Markdown>{SAMPLE_ANSWER}</Markdown>
              </div>
            </div>
            <figcaption className="mt-3 text-[0.85rem] text-muted">An example answer, as it appears in the chat.</figcaption>
          </figure>
          <div className="order-1 lg:order-2">
            <h2 className="text-[2rem] font-semibold leading-[1.1] text-ink sm:text-[2.5rem]">
              Answers you can read, copy and build on.
            </h2>
            <p className="mt-5 max-w-[30rem] leading-relaxed text-ink-soft">
              Code arrives formatted with a copy button. Lists, tables and headings render properly.
            </p>
            <p className="mt-4 max-w-[30rem] leading-relaxed text-ink-soft">
              Follow-ups work too: the recent messages in a thread are sent with each question, so "make it shorter"
              knows what you mean.
            </p>
          </div>
        </section>

        {/* Closing */}
        <section className="mx-auto max-w-[1200px] px-5 pb-24 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-[var(--radius-panel)] bg-ink px-7 py-10 sm:flex-row sm:items-center sm:px-10">
            <h2 className="max-w-[22ch] text-[1.75rem] font-semibold leading-[1.15] text-paper">
              Start with the question you've been putting off.
            </h2>
            <Link
              to={isAuthenticated ? '/chat' : '/signup'}
              className="inline-flex h-11 shrink-0 items-center gap-2 rounded-[var(--radius-control)] bg-paper px-5 text-[0.925rem] font-medium text-ink transition-colors hover:bg-white"
            >
              {isAuthenticated ? 'Open your chats' : 'Sign up'} <ArrowRight size={16} weight="bold" />
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-5 py-8 text-[0.85rem] text-muted sm:flex-row sm:items-center sm:px-8">
          <p>© {new Date().getFullYear()} ArchwayGPT. AI answers can be wrong, so check anything important.</p>
          <a
            href="https://github.com/RajShah-code/ArchwayGPT"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md text-ink-soft transition-colors hover:text-ink"
          >
            <GithubLogo size={16} /> Source on GitHub
          </a>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
