import { lazy, Suspense, useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import LandingPage from './pages/LandingPage';
import NotFoundPage from './pages/NotFoundPage';
import ProtectedRoute, { GuestRoute } from './routes/ProtectedRoute';
import useAuthStore from './context/authStore';
import { ArchMark } from './components/ArchMark';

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

  if (isInitializing) return <Splash />;

  return (
    <Router>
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
