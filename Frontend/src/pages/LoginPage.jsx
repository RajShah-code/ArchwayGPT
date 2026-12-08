import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import { Button, Field } from '../components/ui';
import useAuthStore from '../context/authStore';
import api from '../api/axios';
import { errorMessage, peekPendingPrompt } from '../lib/session';

const LoginPage = () => {
  const [form, setForm] = useState({ username: '', password: '' });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const login = useAuthStore((s) => s.login);
  const hasPendingPrompt = Boolean(peekPendingPrompt());

  const update = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setErrors((er) => ({ ...er, [key]: undefined }));
    setFormError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const next = {};
    if (!form.username.trim()) next.username = 'Enter your username or email.';
    if (!form.password) next.password = 'Enter your password.';
    setErrors(next);
    if (Object.keys(next).length) return;

    setIsLoading(true);
    try {
      const { data } = await api.post('/auth/login', { username: form.username.trim(), password: form.password });
      login(data.user, data.token);
      navigate(location.state?.from || '/chat', { replace: true });
    } catch (err) {
      setFormError(errorMessage(err, 'Login failed. Try again.'));
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Log in"
      subtitle={
        hasPendingPrompt
          ? 'Your question is saved. Log in and it will be sent right away.'
          : 'Pick up your conversations where you left them.'
      }
      footer={
        <>
          New to ArchwayGPT?{' '}
          <Link to="/signup" className="font-medium text-accent underline-offset-4 hover:underline">
            Create an account
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
        {formError && (
          <p role="alert" className="rounded-[var(--radius-control)] bg-danger-wash px-3.5 py-2.5 text-[0.875rem] text-danger">
            {formError}
          </p>
        )}
        <Field
          label="Username or email"
          autoComplete="username"
          autoFocus
          value={form.username}
          onChange={update('username')}
          error={errors.username}
        />
        <Field
          label="Password"
          type="password"
          autoComplete="current-password"
          value={form.password}
          onChange={update('password')}
          error={errors.password}
        />
        <Button type="submit" size="lg" loading={isLoading} className="mt-1 w-full">
          Log in
        </Button>
      </form>
    </AuthLayout>
  );
};

export default LoginPage;
