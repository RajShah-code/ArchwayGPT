import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import { useNavigate } from 'react-router-dom';
import useAuthStore from '../context/authStore';
import useChatStore from '../context/chatStore';
import { toast } from 'react-hot-toast';
import api from '../api/axios';

const ChatPage = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [inputMessage, setInputMessage] = useState('');
  const messagesEndRef = useRef(null);
  const { logout, user } = useAuthStore();
  const { messages, addMessage, isGenerating, setIsGenerating, threads, addThread, setThreads, setMessages, activeThreadId, setActiveThread } = useChatStore();
  const navigate = useNavigate();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isGenerating]);

  // Fetch threads on mount
  useEffect(() => {
    const fetchThreads = async () => {
      try {
        const res = await api.get('/api/thread');
        // Group by date or just map directly (mock date for now)
        const mappedThreads = res.data.map(t => ({
          id: t.threadId,
          title: t.title,
          date: new Date(t.updatedAt).toDateString() === new Date().toDateString() ? 'Today' : 'Previous'
        }));
        setThreads(mappedThreads);
      } catch (err) {
        console.error(err);
      }
    };
    fetchThreads();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Fetch messages when activeThreadId changes
  useEffect(() => {
    if (!activeThreadId) {
      setMessages([]);
      return;
    }
    const fetchMessages = async () => {
      try {
        const res = await api.get(`/api/thread/${activeThreadId}`);
        const mappedMessages = res.data.map((msg, idx) => ({
          id: idx.toString(),
          role: msg.role,
          content: msg.content,
          timestamp: new Date().toISOString() // Assuming the schema doesn't have individual message timestamps
        }));
        setMessages(mappedMessages);
      } catch (err) {
        console.error(err);
      }
    };
    fetchMessages();
  }, [activeThreadId, setMessages]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    if (!inputMessage.trim() || isGenerating) return;

    const userMsg = inputMessage;
    setInputMessage('');
    
    // Add user message
    addMessage({
      id: Date.now().toString(),
      role: 'user',
      content: userMsg,
      timestamp: new Date().toISOString()
    });

    setIsGenerating(true);

    try {
      const res = await api.post('/api/chat', {
        threadId: activeThreadId, // Can be null for new threads
        message: userMsg
      });

      // Update active thread if it's a new thread
      if (!activeThreadId && res.data.threadId) {
        setActiveThread(res.data.threadId);
        addThread({
          id: res.data.threadId,
          title: userMsg,
          date: 'Today'
        });
      }

      addMessage({
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: res.data.reply,
        timestamp: new Date().toISOString()
      });
    } catch (err) {
      console.error(err);
      toast.error('Failed to get response');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    toast.success('Copied to clipboard', {
      icon: '📋',
      style: {
        borderRadius: '10px',
        background: '#333',
        color: '#fff',
      },
    });
  };

  return (
    <div className="flex h-screen bg-[#0f1117] text-white overflow-hidden font-sans">
      
      {/* Sidebar Overlay (Mobile) */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSidebarOpen(false)}
            className="md:hidden fixed inset-0 bg-black/60 z-20"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <AnimatePresence>
        {(sidebarOpen || window.innerWidth >= 768) && (
          <motion.div
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            transition={{ type: 'spring', bounce: 0, duration: 0.4 }}
            className={`fixed md:relative z-30 w-72 h-full bg-[#1e2028] border-r border-white/5 flex flex-col ${
              !sidebarOpen ? 'hidden md:flex' : 'flex'
            }`}
          >
            {/* Sidebar Header */}
            <div className="p-4 flex items-center justify-between">
              <button 
                onClick={() => {
                  setActiveThread(null);
                  useChatStore.setState({ messages: [] });
                }}
                className="flex-1 flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-xl transition-colors font-medium text-sm"
              >
                <i className="fa-solid fa-plus"></i> New Chat
              </button>
              <button 
                onClick={() => setSidebarOpen(false)}
                className="md:hidden ml-2 w-10 h-10 flex items-center justify-center rounded-lg hover:bg-white/5 text-gray-400"
              >
                <i className="fa-solid fa-xmark"></i>
              </button>
            </div>

            {/* Chat History List */}
            <div className="flex-1 overflow-y-auto px-3 py-2 space-y-6">
              <div>
                <div className="text-xs font-semibold text-gray-500 mb-2 px-2 uppercase tracking-wider">Today</div>
                <div className="space-y-1">
                  {threads.filter(t => t.date === 'Today').map(thread => (
                    <button 
                      key={thread.id}
                      onClick={() => setActiveThread(thread.id)}
                      className={`w-full text-left px-3 py-2.5 rounded-lg text-sm truncate flex items-center gap-3 transition-colors ${
                        activeThreadId === thread.id 
                          ? 'bg-white/10 text-white' 
                          : 'text-gray-400 hover:bg-white/5 hover:text-gray-200'
                      }`}
                    >
                      <i className="fa-regular fa-message text-xs opacity-70"></i>
                      <span className="truncate">{thread.title}</span>
                    </button>
                  ))}
                </div>
              </div>
              
              <div>
                <div className="text-xs font-semibold text-gray-500 mb-2 px-2 uppercase tracking-wider">Previous</div>
                <div className="space-y-1">
                  {threads.filter(t => t.date !== 'Today').map(thread => (
                    <button 
                      key={thread.id}
                      onClick={() => setActiveThread(thread.id)}
                      className={`w-full text-left px-3 py-2.5 rounded-lg text-sm truncate flex items-center gap-3 transition-colors ${
                        activeThreadId === thread.id 
                          ? 'bg-white/10 text-white' 
                          : 'text-gray-400 hover:bg-white/5 hover:text-gray-200'
                      }`}
                    >
                      <i className="fa-regular fa-message text-xs opacity-70"></i>
                      <span className="truncate">{thread.title}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* User Profile */}
            <div className="p-4 border-t border-white/5">
              <button 
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/5 transition-colors text-left"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-sm">
                  {user?.name?.charAt(0) || 'U'}
                </div>
                <div className="flex-1 truncate">
                  <div className="text-sm font-medium text-white truncate">{user?.name || 'User'}</div>
                  <div className="text-xs text-gray-500 truncate">{user?.email || 'user@example.com'}</div>
                </div>
                <i className="fa-solid fa-arrow-right-from-bracket text-gray-500 hover:text-red-400 transition-colors"></i>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col relative w-full">
        
        {/* Mobile Header */}
        <div className="md:hidden flex items-center justify-between p-4 border-b border-white/5 bg-[#0f1117]">
          <button 
            onClick={() => setSidebarOpen(true)}
            className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-white/5 text-gray-400"
          >
            <i className="fa-solid fa-bars"></i>
          </button>
          <div className="font-semibold">ArchwayGPT</div>
          <div className="w-10 h-10"></div> {/* Spacer for centering */}
        </div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto w-full scroll-smooth">
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center max-w-2xl mx-auto px-6 text-center">
              <div className="w-16 h-16 rounded-2xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center mb-6 border border-indigo-500/20">
                <i className="fa-solid fa-bolt text-3xl"></i>
              </div>
              <h2 className="text-3xl font-bold mb-2">How can I help you today?</h2>
              <p className="text-gray-400 mb-8">ArchwayGPT is ready to assist you with any task.</p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
                {[
                  { icon: 'fa-code', text: 'Write a React component for a dropdown menu' },
                  { icon: 'fa-pen-nib', text: 'Draft an email to a potential client' },
                  { icon: 'fa-lightbulb', text: 'Brainstorm ideas for a hackathon project' },
                  { icon: 'fa-bug', text: 'Help me debug this error message' }
                ].map((suggestion, idx) => (
                  <button
                    key={idx}
                    onClick={() => setInputMessage(suggestion.text)}
                    className="p-4 rounded-xl bg-[#1e2028] border border-white/5 hover:border-indigo-500/50 hover:bg-white/5 transition-all text-left group"
                  >
                    <div className="text-indigo-400 mb-2"><i className={`fa-solid ${suggestion.icon}`}></i></div>
                    <div className="text-sm text-gray-300 group-hover:text-white transition-colors">{suggestion.text}</div>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="max-w-4xl mx-auto w-full pb-32">
              {messages.map((msg, idx) => (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  key={msg.id || idx}
                  className={`py-8 px-4 sm:px-6 flex gap-4 sm:gap-6 ${
                    msg.role === 'assistant' ? 'bg-[#1e2028]/50 border-y border-white/5' : ''
                  }`}
                >
                  <div className="flex-shrink-0">
                    {msg.role === 'assistant' ? (
                      <div className="w-8 h-8 rounded flex items-center justify-center bg-indigo-600 text-white">
                        <i className="fa-solid fa-bolt text-xs"></i>
                      </div>
                    ) : (
                      <div className="w-8 h-8 rounded bg-gradient-to-tr from-gray-700 to-gray-600 flex items-center justify-center text-white text-sm font-medium">
                        {user?.name?.charAt(0) || 'U'}
                      </div>
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold mb-1 text-sm text-gray-400">
                      {msg.role === 'assistant' ? 'ArchwayGPT' : 'You'}
                    </div>
                    <div className="prose prose-invert max-w-none prose-p:leading-relaxed prose-pre:bg-[#0f1117] prose-pre:border prose-pre:border-white/10 prose-pre:rounded-xl">
                      <ReactMarkdown>{msg.content}</ReactMarkdown>
                    </div>
                    
                    {msg.role === 'assistant' && (
                      <div className="mt-4 flex items-center gap-2">
                        <button 
                          onClick={() => copyToClipboard(msg.content)}
                          className="p-1.5 rounded hover:bg-white/10 text-gray-500 hover:text-gray-300 transition-colors"
                          title="Copy message"
                        >
                          <i className="fa-regular fa-copy text-sm"></i>
                        </button>
                        <button 
                          className="p-1.5 rounded hover:bg-white/10 text-gray-500 hover:text-gray-300 transition-colors"
                          title="Good response"
                        >
                          <i className="fa-regular fa-thumbs-up text-sm"></i>
                        </button>
                        <button 
                          className="p-1.5 rounded hover:bg-white/10 text-gray-500 hover:text-gray-300 transition-colors"
                          title="Bad response"
                        >
                          <i className="fa-regular fa-thumbs-down text-sm"></i>
                        </button>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
              
              {isGenerating && (
                <div className="py-8 px-4 sm:px-6 flex gap-4 sm:gap-6 bg-[#1e2028]/50 border-y border-white/5">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 rounded flex items-center justify-center bg-indigo-600 text-white">
                      <i className="fa-solid fa-bolt text-xs"></i>
                    </div>
                  </div>
                  <div className="flex-1 flex items-center gap-1.5 pt-2">
                    <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1.5, delay: 0 }} className="w-2 h-2 rounded-full bg-indigo-400"></motion.div>
                    <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1.5, delay: 0.2 }} className="w-2 h-2 rounded-full bg-indigo-400"></motion.div>
                    <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1.5, delay: 0.4 }} className="w-2 h-2 rounded-full bg-indigo-400"></motion.div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#0f1117] via-[#0f1117] to-transparent pt-10 pb-6 px-4">
          <div className="max-w-3xl mx-auto w-full relative">
            <div className="relative flex items-end bg-[#1e2028] border border-white/10 rounded-2xl shadow-xl overflow-hidden focus-within:border-indigo-500/50 transition-colors">
              <button 
                type="button"
                className="p-4 text-gray-400 hover:text-white transition-colors"
              >
                <i className="fa-solid fa-paperclip"></i>
              </button>
              
              <textarea
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Message ArchwayGPT..."
                className="flex-1 max-h-48 min-h-[56px] py-4 bg-transparent border-none focus:ring-0 resize-none text-white placeholder-gray-500 outline-none"
                rows={1}
                style={{ height: 'auto' }}
              />
              
              <div className="p-2">
                <button
                  onClick={handleSubmit}
                  disabled={!inputMessage.trim() || isGenerating}
                  className="w-10 h-10 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <i className="fa-solid fa-arrow-up"></i>
                </button>
              </div>
            </div>
            <div className="text-center mt-2 text-xs text-gray-500">
              ArchwayGPT can make mistakes. Consider verifying important information.
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ChatPage;
