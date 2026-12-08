import { lazy, Suspense, useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import LandingPage from './pages/LandingPage';
import NotFoundPage from './pages/NotFoundPage';
import ProtectedRoute, { GuestRoute } from './routes/ProtectedRoute';
import useAuthStore from './context/authStore';
import { ArchMark } from './components/ArchMark';
import useServerStatus from './context/serverStatusStore';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';

// Shown while the first API call is slow because the server is starting up.
const WakingBanner = () => {
  const waking = useServerStatus((s) => s.waking);
  return (
    <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      {waking && (
        <p className="animate-fade-up flex items-center gap-2.5 rounded-[10px] bg-ink px-3.5 py-2.5 text-[0.875rem] text-paper shadow-[var(--shadow-lift)]">
          <ArchMark className="size-4 shrink-0 animate-pulse-soft" />
          Waking up the server, this can take up to a minute.
        </p>
      )}
    </div>
  );
};

const LoginPage = lazy(() => import('./pages/LoginPage'));
const SignupPage = lazy(() => import('./pages/SignupPage'));
const ChatPage = lazy(() => import('./pages/ChatPage'));

const Splash = () => (
  <div className="grid min-h-dvh place-items-center bg-canvas" role="status" aria-label="Loading">
    <ArchMark className="size-9 animate-pulse-soft" />
  </div>
);

function App() {
  const checkAuth = useAuthStore((s) => s.checkAuth);
  const [isInitializing, setIsInitializing] = useState(true);

  useEffect(() => {
    checkAuth().finally(() => setIsInitializing(false));
  }, [checkAuth]);

  // Start waking a sleeping server as soon as the page opens, so it is likely
  // ready by the time someone signs up or logs in. Failures don't matter here.
  useEffect(() => {
    fetch(`${API_URL}/api/health`).catch(() => {});
  }, []);

  if (isInitializing) {
    return (
      <>
        <WakingBanner />
        <Splash />
      </>
    );
  }

  return (
    <Router>
      <WakingBanner />
      <Toaster
        position="top-center"
        toastOptions={{
          duration: 3500,
          style: {
            background: 'var(--color-ink)',
            color: 'var(--color-paper)',
            fontSize: '0.875rem',
            borderRadius: '10px',
            padding: '10px 14px',
          },
        }}
      />
      <Suspense fallback={<Splash />}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<GuestRoute><LoginPage /></GuestRoute>} />
          <Route path="/signup" element={<GuestRoute><SignupPage /></GuestRoute>} />
          <Route path="/chat" element={<ProtectedRoute><ChatPage /></ProtectedRoute>} />
          <Route path="/chat/:threadId" element={<ProtectedRoute><ChatPage /></ProtectedRoute>} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;
