import { create } from 'zustand';

const useChatStore = create((set) => ({
  threads: [],
  activeThreadId: null,
  messages: [],
  isGenerating: false,
  
  setThreads: (threads) => set({ threads }),
  setActiveThread: (id) => set({ activeThreadId: id }),
  setMessages: (messages) => set({ messages }),
  
  addMessage: (message) => set((state) => ({ 
    messages: [...state.messages, message] 
  })),
  
  setIsGenerating: (status) => set({ isGenerating: status }),
  
  addThread: (thread) => set((state) => ({
    threads: [thread, ...state.threads],
    activeThreadId: thread.id
  })),
}));

export default useChatStore;
