import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-[var(--color-ai-bg)] text-white overflow-hidden font-sans">
      {/* Navbar */}
      <nav className="fixed w-full top-0 z-50 bg-[#0f1117]/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded bg-indigo-500 flex items-center justify-center">
              <i className="fa-solid fa-bolt text-white text-sm"></i>
            </div>
            <span className="text-xl font-bold tracking-tight">ArchwayGPT</span>
          </div>
          <div className="flex gap-4">
            <Link to="/login" className="px-5 py-2 rounded-full text-sm font-medium hover:bg-white/5 transition-colors">
              Log in
            </Link>
            <Link to="/signup" className="px-5 py-2 rounded-full text-sm font-medium bg-white text-black hover:bg-gray-200 transition-colors">
              Sign up
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 max-w-7xl mx-auto flex flex-col items-center text-center mt-12">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-500/20 blur-[120px] rounded-full pointer-events-none -z-10"></div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-green-400"></span>
          ArchwayGPT 2.0 is now available
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold tracking-tight mb-6 max-w-4xl bg-gradient-to-br from-white to-white/50 bg-clip-text text-transparent"
        >
          The intelligent assistant for your creative workflow
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl"
        >
          Experience the next generation of AI conversation. ArchwayGPT helps you write code, craft emails, and solve complex problems with unprecedented accuracy.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
        >
          <Link to="/signup" className="px-8 py-4 rounded-full bg-white text-black font-semibold hover:scale-105 transition-transform flex items-center justify-center gap-2">
            Get Started <i className="fa-solid fa-arrow-right text-sm"></i>
          </Link>
          <Link to="/login" className="px-8 py-4 rounded-full bg-white/10 text-white font-semibold hover:bg-white/20 transition-colors flex items-center justify-center gap-2 border border-white/5">
            Try Demo <i className="fa-solid fa-play text-xs"></i>
          </Link>
        </motion.div>
      </section>

      {/* Showcase Section */}
      <section className="px-6 py-10 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative rounded-2xl bg-[#1e2028] border border-white/10 shadow-2xl overflow-hidden aspect-video"
        >
          <div className="absolute top-0 w-full h-12 bg-white/5 flex items-center px-4 gap-2 border-b border-white/10">
            <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
            <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
          </div>
          <div className="pt-16 p-8 h-full flex flex-col justify-end bg-gradient-to-t from-black/40 to-transparent">
             <div className="max-w-2xl bg-[#2d303e] p-4 rounded-2xl rounded-tl-sm border border-white/5 self-start mb-4 shadow-lg">
                <p className="text-gray-200">How can I help you today?</p>
             </div>
             <div className="max-w-2xl bg-indigo-600 p-4 rounded-2xl rounded-br-sm border border-white/5 self-end shadow-lg">
                <p className="text-white">Write a React component for a modern landing page.</p>
             </div>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Built for productivity</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Everything you need to accelerate your work and bring your ideas to life.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            { icon: 'fa-bolt', title: 'Lightning Fast', desc: 'Get responses in milliseconds with our optimized infrastructure.' },
            { icon: 'fa-shield-halved', title: 'Secure & Private', desc: 'Your data is encrypted and never used to train public models.' },
            { icon: 'fa-clock-rotate-left', title: 'Thread History', desc: 'Seamlessly pick up where you left off with persistent chat history.' },
            { icon: 'fa-code', title: 'Code Generation', desc: 'Syntax highlighted code snippets with markdown support.' },
            { icon: 'fa-wand-magic-sparkles', title: 'Smart Context', desc: 'The AI remembers the context of your entire conversation.' },
            { icon: 'fa-mobile-screen', title: 'Fully Responsive', desc: 'Use ArchwayGPT on your desktop, tablet, or mobile phone.' },
          ].map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-6 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center mb-4 border border-indigo-500/20">
                <i className={`fa-solid ${feature.icon} text-xl`}></i>
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-indigo-500 flex items-center justify-center">
              <i className="fa-solid fa-bolt text-white text-xs"></i>
            </div>
            <span className="text-lg font-bold">ArchwayGPT</span>
          </div>
          <p className="text-gray-500 text-sm">© {new Date().getFullYear()} ArchwayGPT. All rights reserved.</p>
          <div className="flex gap-4 text-gray-500">
            <a href="#" className="hover:text-white transition-colors"><i className="fa-brands fa-twitter"></i></a>
            <a href="#" className="hover:text-white transition-colors"><i className="fa-brands fa-github"></i></a>
            <a href="#" className="hover:text-white transition-colors"><i className="fa-brands fa-discord"></i></a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
