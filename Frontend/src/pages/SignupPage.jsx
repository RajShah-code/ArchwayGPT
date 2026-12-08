import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import { Button, Field } from '../components/ui';
import useAuthStore from '../context/authStore';
import api from '../api/axios';
import { errorMessage, peekPendingPrompt } from '../lib/session';

// Mirrors the server-side rules in Backend/Routes/user.js
const validate = ({ username, email, password, passwordConfirm }) => {
  const errors = {};
  if (!/^[a-zA-Z0-9_]{3,30}$/.test(username.trim()))
    errors.username = '3-30 characters: letters, numbers or underscores.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.email = 'Enter a valid email address.';
  if (password.length < 8) errors.password = 'Use at least 8 characters.';
  else if (password.length > 72) errors.password = 'Use 72 characters or fewer.';
  if (!passwordConfirm) errors.passwordConfirm = 'Repeat your password.';
  else if (password !== passwordConfirm) errors.passwordConfirm = "Passwords don't match.";
  return errors;
};

const SignupPage = () => {
  const [form, setForm] = useState({ username: '', email: '', password: '', passwordConfirm: '' });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const login = useAuthStore((s) => s.login);
  const hasPendingPrompt = Boolean(peekPendingPrompt());

  const update = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setErrors((er) => ({ ...er, [key]: undefined }));
    setFormError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const next = validate(form);
    setErrors(next);
    if (Object.keys(next).length) return;

    setIsLoading(true);
    try {
      const { data } = await api.post('/auth/register', {
        username: form.username.trim(),
        email: form.email.trim(),
        password: form.password,
        passwordConfirm: form.passwordConfirm,
      });
      login(data.user, data.token);
      navigate('/chat', { replace: true });
    } catch (err) {
      setFormError(errorMessage(err, "We couldn't create your account. Try again."));
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Create your account"
      subtitle={
        hasPendingPrompt
          ? 'Your question is saved. It will be sent as soon as your account is ready.'
          : 'Free to use. Your conversations stay private to you.'
      }
      footer={
        <>
          Already have an account?{' '}
          <Link to="/login" className="font-medium text-accent underline-offset-4 hover:underline">
            Log in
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
          label="Username"
          autoComplete="username"
          autoFocus
          value={form.username}
          onChange={update('username')}
          error={errors.username}
          hint="Letters, numbers or underscores. You can log in with this or your email."
        />
        <Field
          label="Email"
          type="email"
          autoComplete="email"
          value={form.email}
          onChange={update('email')}
          error={errors.email}
        />
        <div className="grid gap-5 sm:grid-cols-2">
          <Field
            label="Password"
            type="password"
            autoComplete="new-password"
            value={form.password}
            onChange={update('password')}
            error={errors.password}
            hint="At least 8 characters."
          />
          <Field
            label="Confirm password"
            type="password"
            autoComplete="new-password"
            value={form.passwordConfirm}
            onChange={update('passwordConfirm')}
            error={errors.passwordConfirm}
          />
        </div>
        <Button type="submit" size="lg" loading={isLoading} className="mt-1 w-full">
          Create account
        </Button>
      </form>
    </AuthLayout>
  );
};

export default SignupPage;
