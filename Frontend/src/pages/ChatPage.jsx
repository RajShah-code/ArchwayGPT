import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { List, NotePencil } from '@phosphor-icons/react';
import Sidebar from '../components/chat/Sidebar';
import Composer from '../components/Composer';
import { AssistantMessage, ThinkingMessage, ThreadSkeleton, UserMessage } from '../components/chat/Messages';
import useAuthStore from '../context/authStore';
import useChatStore from '../context/chatStore';
import api from '../api/axios';
import { errorMessage, takePendingPrompt } from '../lib/session';

const STARTERS = [
  'Explain Big-O notation with examples from everyday code',
  'Write a regex that validates an Indian phone number',
  'Compare REST and GraphQL for a small team project',
  'Help me structure a cover letter for an internship',
];

const uid = () => (crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random()));

const toThread = (t) => ({ id: t.threadId, title: t.title, updatedAt: t.updatedAt });
const toMessage = (m, i) => ({ id: m._id || String(i), role: m.role, content: m.content });

const ChatPage = () => {
  const { threadId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);
  const {
    threads,
    threadsLoaded,
    setThreads,
    upsertThread,
    messages,
    setMessages,
    addMessage,
    updateMessage,
    removeMessage,
    isGenerating,
    setIsGenerating,
  } = useChatStore();

  const [draft, setDraft] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  // Which thread's messages are on screen; anything else is still loading.
  const [loadedThreadId, setLoadedThreadId] = useState(null);
  const [threadsError, setThreadsError] = useState('');

  const scrollRef = useRef(null);
  const composerRef = useRef(null);
  // The thread we just created: its messages are already on screen, so the
  // fetch triggered by the URL change is skipped.
  const skipFetchFor = useRef(null);
  // Changes on every navigation; a reply that arrives after the user has
  // moved to another chat must not be appended to the wrong screen.
  const locationKeyRef = useRef(location.key);
  useLayoutEffect(() => {
    locationKeyRef.current = location.key;
  }, [location.key]);

  const activeThread = threads.find((t) => t.id === threadId);
  const loadingThread = Boolean(threadId) && loadedThreadId !== threadId;

  // Load the user's thread list once per session
  useEffect(() => {
    if (threadsLoaded) return;
    api
      .get('/api/thread')
      .then(({ data }) => setThreads(data.map(toThread)))
      .catch((err) => setThreadsError(errorMessage(err, "Couldn't load your conversations.")));
  }, [threadsLoaded, setThreads]);

  // Load messages once per navigation (not again on StrictMode's re-run,
  // which would wipe a message that is already being sent).
  const handledKey = useRef(null);
  const latestRequest = useRef(0);
  useEffect(() => {
    if (handledKey.current === location.key) return;
    handledKey.current = location.key;
    if (!threadId) {
      latestRequest.current++;
      setMessages([]);
      return;
    }
    if (skipFetchFor.current === threadId) {
      skipFetchFor.current = null;
      return;
    }
    // Only the latest request may update the screen.
    const request = ++latestRequest.current;
    const isCurrent = () => latestRequest.current === request;
    setMessages([]);
    api
      .get(`/api/thread/${threadId}`)
      .then(({ data }) => {
        if (!isCurrent()) return;
        setMessages(data.map(toMessage));
        setLoadedThreadId(threadId);
      })
      .catch((err) => {
        if (!isCurrent() || err.response?.status === 401) return;
        toast.error(
          err.response?.status === 404 ? "That conversation doesn't exist." : errorMessage(err, "Couldn't open the conversation.")
        );
        navigate('/chat', { replace: true });
      });
  }, [threadId, location.key, setMessages, navigate]);

  useEffect(() => {
    document.title = activeThread ? `${activeThread.title} | ArchwayGPT` : 'New chat | ArchwayGPT';
    return () => {
      document.title = 'ArchwayGPT';
    };
  }, [activeThread]);

  // Keep the latest message in view
  useLayoutEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: messages.length > 2 ? 'smooth' : 'auto' });
  }, [messages, isGenerating]);

  const send = useCallback(
    async (text) => {
      if (useChatStore.getState().isGenerating) return;
      const sentFrom = threadId ?? null;
      const sentKey = locationKeyRef.current;
      const userMsg = { id: uid(), role: 'user', content: text };

      addMessage(userMsg);
      setIsGenerating(true);

      try {
        const { data } = await api.post('/api/chat', { threadId: sentFrom, message: text });
        upsertThread({ id: data.threadId, title: data.title, updatedAt: new Date().toISOString() });
        if (locationKeyRef.current !== sentKey) return;
        addMessage({ id: uid(), role: 'assistant', content: data.reply });
        if (!sentFrom) {
          skipFetchFor.current = data.threadId;
          setLoadedThreadId(data.threadId);
          navigate(`/chat/${data.threadId}`, { replace: true });
        }
      } catch (err) {
        if (err.response?.status === 401) return; // logged out by the interceptor
        if (locationKeyRef.current === sentKey) {
          updateMessage(userMsg.id, { status: 'failed', error: errorMessage(err) });
        } else {
          toast.error(errorMessage(err));
        }
      } finally {
        setIsGenerating(false);
        composerRef.current?.focus();
      }
    },
    [threadId, addMessage, setIsGenerating, upsertThread, updateMessage, navigate]
  );

  const retry = (failed) => {
    removeMessage(failed.id);
    send(failed.content);
  };

  // A question typed on the landing page before signing in
  useEffect(() => {
    if (threadId) return;
    const pending = takePendingPrompt();
    // Sending is a one-time side effect of arriving here; send() only touches
    // React state after its request resolves.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (pending) send(pending);
    // Run once on arrival only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!sidebarOpen) return;
    const onKey = (e) => e.key === 'Escape' && setSidebarOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [sidebarOpen]);

  const isEmpty = !threadId && messages.length === 0 && !isGenerating;

  return (
    <div className="flex h-dvh overflow-hidden bg-canvas">
      <Sidebar
        activeThreadId={threadId}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        loadError={threadsError}
      />

      <main className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 shrink-0 items-center gap-2 border-b border-line px-3 sm:px-5 md:border-transparent">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="grid size-9 place-items-center rounded-[var(--radius-control)] text-ink-soft hover:bg-ink/[0.06] md:hidden"
            aria-label="Open conversations"
          >
            <List size={20} />
          </button>
          <h1 className="min-w-0 flex-1 truncate font-sans text-[0.925rem] font-medium tracking-normal text-ink">
            {activeThread?.title || (threadId ? '' : 'New chat')}
          </h1>
          {threadId && (
            <button
              type="button"
              onClick={() => navigate('/chat')}
              className="grid size-9 place-items-center rounded-[var(--radius-control)] text-ink-soft hover:bg-ink/[0.06] md:hidden"
              aria-label="New chat"
            >
              <NotePencil size={19} />
            </button>
          )}
        </header>

        <div ref={scrollRef} className="flex-1 overflow-y-auto">
          {isEmpty ? (
            <div className="mx-auto flex min-h-full w-full max-w-[46rem] flex-col justify-center px-5 py-10 sm:px-8">
              <h2 className="text-[2rem] font-semibold leading-[1.1] text-ink sm:text-[2.4rem]">
                {user?.username ? `Hi ${user.username}.` : 'Hi.'}
                <span className="block text-muted">What are you working on?</span>
              </h2>
              <ul className="mt-8 grid gap-2 sm:grid-cols-2" aria-label="Suggested questions">
                {STARTERS.map((s) => (
                  <li key={s}>
                    <button
                      type="button"
                      onClick={() => send(s)}
                      className="h-full w-full rounded-[12px] border border-line bg-paper px-4 py-3 text-left text-[0.9rem] leading-snug text-ink-soft transition-[border-color,color,transform] duration-200 hover:border-line-strong hover:text-ink active:translate-y-px"
                    >
                      {s}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="mx-auto w-full max-w-[46rem] space-y-9 px-5 pb-10 pt-6 sm:px-8" aria-live="polite">
              {loadingThread ? (
                <ThreadSkeleton />
              ) : (
                messages.map((m) =>
                  m.role === 'user' ? (
                    <UserMessage key={m.id} message={m} onRetry={retry} />
                  ) : (
                    <AssistantMessage key={m.id} message={m} />
                  )
                )
              )}
              {isGenerating && <ThinkingMessage />}
            </div>
          )}
        </div>

        <div className="shrink-0 px-3 pb-3 sm:px-5 sm:pb-4">
          <div className="mx-auto w-full max-w-[46rem]">
            <Composer
              ref={composerRef}
              value={draft}
              onChange={setDraft}
              onSubmit={(text) => {
                setDraft('');
                send(text);
              }}
              disabled={isGenerating || loadingThread}
              autoFocus
              placeholder={threadId ? 'Ask a follow-up' : 'Message ArchwayGPT'}
            />
            <p className="mt-2 text-center text-[0.75rem] text-muted">
              AI answers can be wrong. Check anything important.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ChatPage;
