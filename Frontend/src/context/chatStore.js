import { create } from 'zustand';

// Threads: { id, title, updatedAt }
// Messages: { id, role, content, status?: 'failed' }
const useChatStore = create((set) => ({
  threads: [],
  threadsLoaded: false,
  messages: [],
  isGenerating: false,

  setThreads: (threads) => set({ threads, threadsLoaded: true }),
  upsertThread: (thread) =>
    set((state) => ({
      threads: [thread, ...state.threads.filter((t) => t.id !== thread.id)],
    })),
  removeThread: (id) => set((state) => ({ threads: state.threads.filter((t) => t.id !== id) })),

  setMessages: (messages) => set({ messages }),
  addMessage: (message) => set((state) => ({ messages: [...state.messages, message] })),
  updateMessage: (id, patch) =>
    set((state) => ({
      messages: state.messages.map((m) => (m.id === id ? { ...m, ...patch } : m)),
    })),
  removeMessage: (id) => set((state) => ({ messages: state.messages.filter((m) => m.id !== id) })),

  setIsGenerating: (isGenerating) => set({ isGenerating }),

  reset: () => set({ threads: [], threadsLoaded: false, messages: [], isGenerating: false }),
}));

export default useChatStore;
