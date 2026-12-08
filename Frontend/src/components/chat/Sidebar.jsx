import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import {
  NotePencil,
  MagnifyingGlass,
  Trash,
  X,
  SignOut,
  UserMinus,
  CaretUpDown,
  GithubLogo,
} from '@phosphor-icons/react';
import { Wordmark } from '../ArchMark';
import { Button } from '../ui';
import api from '../../api/axios';
import useAuthStore from '../../context/authStore';
import useChatStore from '../../context/chatStore';
import { errorMessage } from '../../lib/session';

const DAY = 24 * 60 * 60 * 1000;

function groupThreads(threads) {
  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);
  const t0 = startOfToday.getTime();
  const groups = [
    { label: 'Today', items: [] },
    { label: 'Yesterday', items: [] },
    { label: 'Previous 7 days', items: [] },
    { label: 'Older', items: [] },
  ];
  for (const thread of threads) {
    const time = new Date(thread.updatedAt).getTime();
    if (time >= t0) groups[0].items.push(thread);
    else if (time >= t0 - DAY) groups[1].items.push(thread);
    else if (time >= t0 - 7 * DAY) groups[2].items.push(thread);
    else groups[3].items.push(thread);
  }
  return groups.filter((g) => g.items.length);
}

function ThreadItem({ thread, active, onDeleted, onNavigate }) {
  const [confirming, setConfirming] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const remove = async () => {
    setDeleting(true);
    try {
      await api.delete(`/api/thread/${thread.id}`);
      onDeleted(thread.id);
      toast('Conversation deleted');
    } catch (err) {
      toast.error(errorMessage(err, "Couldn't delete the conversation."));
      setDeleting(false);
      setConfirming(false);
    }
  };

  if (confirming) {
    return (
      <li className="flex items-center gap-1 rounded-[var(--radius-control)] bg-danger-wash py-1 pl-3 pr-1">
        <span className="flex-1 truncate text-[0.85rem] text-danger">Delete this chat?</span>
        <button
          type="button"
          onClick={remove}
          disabled={deleting}
          className="h-7 rounded-md bg-danger px-2.5 text-[0.78rem] font-medium text-paper hover:bg-[#87291f] disabled:opacity-60"
        >
          Delete
        </button>
        <button
          type="button"
          onClick={() => setConfirming(false)}
          className="h-7 rounded-md px-2 text-[0.78rem] font-medium text-ink-soft hover:bg-ink/[0.06]"
        >
          Cancel
        </button>
      </li>
    );
  }

  return (
    <li className="group relative">
      <Link
        to={`/chat/${thread.id}`}
        onClick={onNavigate}
        aria-current={active ? 'page' : undefined}
        className={`block truncate rounded-[var(--radius-control)] py-2 pl-3 pr-9 text-[0.875rem] transition-colors ${
          active ? 'bg-accent-wash font-medium text-accent-deep' : 'text-ink-soft hover:bg-ink/[0.05] hover:text-ink'
        }`}
        title={thread.title}
      >
        {thread.title}
      </Link>
      <button
        type="button"
        onClick={() => setConfirming(true)}
        aria-label={`Delete "${thread.title}"`}
        className="absolute right-1 top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded-md text-muted opacity-0 transition-opacity hover:bg-ink/[0.07] hover:text-danger focus-visible:opacity-100 group-hover:opacity-100 max-md:opacity-100"
      >
        <Trash size={15} />
      </button>
    </li>
  );
}

function AccountMenu() {
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const threadCount = useChatStore((s) => s.threads.length);
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const ref = useRef(null);

  const close = () => {
    setOpen(false);
    setConfirmDelete(false);
  };

  useEffect(() => {
    if (!open) return;
    const shut = () => {
      setOpen(false);
      setConfirmDelete(false);
    };
    const onDown = (e) => !ref.current?.contains(e.target) && shut();
    const onKey = (e) => e.key === 'Escape' && shut();
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const signOut = () => {
    logout();
    navigate('/login', { replace: true });
  };

  const deleteAccount = async () => {
    setDeleting(true);
    try {
      await api.delete('/auth/account');
      // Leave the protected route first so it doesn't redirect to /login.
      navigate('/', { replace: true });
      logout();
      toast('Your account and conversations were deleted');
    } catch (err) {
      toast.error(errorMessage(err, "Couldn't delete your account."));
      setDeleting(false);
    }
  };

  const initial = (user?.username || '?').charAt(0).toUpperCase();

  return (
    <div ref={ref} className="relative">
      {open && (
        <div
          role="menu"
          className="absolute inset-x-0 bottom-[calc(100%+6px)] z-30 rounded-[12px] border border-line bg-sheet p-1.5 shadow-[var(--shadow-lift)]"
        >
          {confirmDelete ? (
            <div className="p-2">
              <p className="text-[0.85rem] font-medium text-ink">Delete your account?</p>
              <p className="mt-1 text-[0.8rem] leading-relaxed text-muted">
                This permanently removes your account and {threadCount === 1 ? '1 conversation' : `all ${threadCount} conversations`}. It can't be undone.
              </p>
              <div className="mt-3 flex gap-2">
                <Button variant="danger" size="sm" loading={deleting} onClick={deleteAccount}>
                  Delete account
                </Button>
                <Button variant="quiet" size="sm" onClick={() => setConfirmDelete(false)}>
                  Cancel
                </Button>
              </div>
            </div>
          ) : (
            <>
              <button
                role="menuitem"
                type="button"
                onClick={signOut}
                className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[0.875rem] text-ink hover:bg-ink/[0.05]"
              >
                <SignOut size={17} /> Log out
              </button>
              <button
                role="menuitem"
                type="button"
                onClick={() => setConfirmDelete(true)}
                className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[0.875rem] text-danger hover:bg-danger-wash"
              >
                <UserMinus size={17} /> Delete account
              </button>
            </>
          )}
        </div>
      )}
      <button
        type="button"
        onClick={() => (open ? close() : setOpen(true))}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Account menu for ${user?.username ?? 'you'}`}
        className="flex w-full items-center gap-3 rounded-[var(--radius-control)] p-2 text-left transition-colors hover:bg-ink/[0.05]"
      >
        <span className="grid size-9 shrink-0 place-items-center rounded-[10px] bg-accent-wash font-display text-[0.95rem] font-semibold text-accent-deep">
          {initial}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[0.875rem] font-medium text-ink">{user?.username}</span>
          <span className="block truncate text-[0.78rem] text-muted">{user?.email}</span>
        </span>
        <CaretUpDown size={16} className="shrink-0 text-muted" />
      </button>
    </div>
  );
}

export default function Sidebar({ activeThreadId, open, onClose, loadError }) {
  const threads = useChatStore((s) => s.threads);
  const threadsLoaded = useChatStore((s) => s.threadsLoaded);
  const removeThread = useChatStore((s) => s.removeThread);
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? threads.filter((t) => t.title.toLowerCase().includes(q)) : threads;
  }, [threads, query]);
  const groups = useMemo(() => groupThreads(filtered), [filtered]);

  const onDeleted = (id) => {
    removeThread(id);
    if (id === activeThreadId) navigate('/chat', { replace: true });
  };

  return (
    <>
      <div
        onClick={onClose}
        className={`fixed inset-0 z-20 bg-ink/30 transition-opacity duration-300 md:hidden ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        aria-hidden="true"
      />
      <aside
        aria-label="Conversations"
        className={`fixed inset-y-0 left-0 z-30 flex w-[284px] flex-col border-r border-line bg-paper transition-transform duration-300 ease-[var(--ease-out-expo)] md:static md:z-auto md:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-14 items-center justify-between px-4">
          <Wordmark />
          <button
            type="button"
            onClick={onClose}
            className="grid size-9 place-items-center rounded-[var(--radius-control)] text-muted hover:bg-ink/[0.06] hover:text-ink md:hidden"
            aria-label="Close conversations"
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex flex-col gap-2 px-3 pb-3">
          <Link
            to="/chat"
            onClick={onClose}
            className="flex h-10 items-center gap-2 rounded-[var(--radius-control)] bg-ink px-3 text-[0.875rem] font-medium text-paper transition-colors hover:bg-[#26302b]"
          >
            <NotePencil size={17} /> New chat
          </Link>
          {threads.length > 4 && (
            <div className="relative">
              <MagnifyingGlass size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
              <label htmlFor="thread-search" className="sr-only">
                Search conversations
              </label>
              <input
                id="thread-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search conversations"
                className="h-9 w-full rounded-[var(--radius-control)] border border-line bg-sheet pl-8 pr-3 text-[0.85rem] text-ink outline-none placeholder:text-muted focus:border-accent"
              />
            </div>
          )}
        </div>

        <nav className="flex-1 overflow-y-auto px-3 pb-4" aria-label="Conversation history">
          {!threadsLoaded && !loadError && (
            <div className="space-y-2 px-1 pt-2" aria-label="Loading conversations">
              {[72, 88, 60, 80, 66].map((w, i) => (
                <div key={i} className="h-4 rounded bg-ink/[0.07] animate-pulse-soft" style={{ width: `${w}%` }} />
              ))}
            </div>
          )}
          {loadError && <p className="px-2 pt-2 text-[0.85rem] text-danger">{loadError}</p>}
          {threadsLoaded && threads.length === 0 && (
            <p className="px-2 pt-2 text-[0.85rem] leading-relaxed text-muted">
              Your conversations will appear here. Only you can see them.
            </p>
          )}
          {threadsLoaded && threads.length > 0 && filtered.length === 0 && (
            <p className="px-2 pt-2 text-[0.85rem] text-muted">No conversations match "{query}".</p>
          )}
          {groups.map((group) => (
            <section key={group.label} className="mt-4 first:mt-1">
              <h2 className="px-3 pb-1.5 font-sans text-[0.75rem] font-medium tracking-normal text-muted">{group.label}</h2>
              <ul className="space-y-0.5">
                {group.items.map((thread) => (
                  <ThreadItem
                    key={thread.id}
                    thread={thread}
                    active={thread.id === activeThreadId}
                    onDeleted={onDeleted}
                    onNavigate={onClose}
                  />
                ))}
              </ul>
            </section>
          ))}
        </nav>

        <div className="border-t border-line p-2">
          <a
            href="https://github.com/RajShah-code/ArchwayGPT"
            target="_blank"
            rel="noopener noreferrer"
            className="mb-1 flex items-center gap-2 rounded-[var(--radius-control)] px-3 py-1.5 text-[0.8rem] text-muted transition-colors hover:bg-ink/[0.05] hover:text-ink"
          >
            <GithubLogo size={15} /> Source on GitHub
          </a>
          <AccountMenu />
        </div>
      </aside>
    </>
  );
}
