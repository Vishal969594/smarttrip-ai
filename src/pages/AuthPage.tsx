import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useLocation, useNavigate } from 'react-router-dom';
import { login, register } from '../api/auth';
import AuthLayout from '../components/auth/AuthLayout';
import AuthTabs, { type AuthTab } from '../components/auth/AuthTabs';
import AuthFormCard from '../components/auth/AuthFormCard';
import PasswordStrength from '../components/auth/PasswordStrength';
import Button from '../components/ui/Button';
import StateBanner from '../components/ui/StateBanner';
import TextField from '../components/ui/TextField';
import { setAuthToken } from '../utils/authToken';

interface LoginFormValues {
  email: string;
  password: string;
}

interface RegisterFormValues {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

function emailRules() {
  return {
    required: 'Email is required',
    pattern: {
      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      message: 'Enter a valid email address'
    }
  };
}

export default function AuthPage() {
  const [tab, setTab] = useState<AuthTab>('login');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = (location.state as { from?: string } | null)?.from ?? '/dashboard';

  const loginForm = useForm<LoginFormValues>({
    defaultValues: { email: '', password: '' },
    mode: 'onTouched'
  });

  const registerForm = useForm<RegisterFormValues>({
    defaultValues: { name: '', email: '', password: '', confirmPassword: '' },
    mode: 'onTouched'
  });

  const activePassword = tab === 'login' ? loginForm.watch('password') : registerForm.watch('password');
  const isSubmitting = tab === 'login' ? loginForm.formState.isSubmitting : registerForm.formState.isSubmitting;

  const headerRight = useMemo(() => <AuthTabs value={tab} onChange={(t) => {
    setError(null);
    setTab(t);
  }} />, [tab]);

  async function onLogin(values: LoginFormValues) {
    setError(null);
    try {
      const res = await login(values);
      setAuthToken(res.token);
      navigate(redirectTo, { replace: true });
    } catch (e: unknown) {
      const message = e instanceof Error ? e.message : 'Login failed';
      setError(message);
    }
  }

  async function onRegister(values: RegisterFormValues) {
    setError(null);
    try {
      const res = await register({ name: values.name, email: values.email, password: values.password });
      setAuthToken(res.token);
      navigate(redirectTo, { replace: true });
    } catch (e: unknown) {
      const message = e instanceof Error ? e.message : 'Registration failed';
      setError(message);
    }
  }

  return (
    <AuthLayout
      title={tab === 'login' ? 'Welcome back' : 'Create your account'}
      subtitle={tab === 'login' ? 'Sign in to access your dashboard' : 'Start building smarter itineraries in minutes'}
      headerRight={headerRight}
    >
      {error ? (
        <div className="mb-4">
          <StateBanner tone="error" title="Authentication error" description={error} />
        </div>
      ) : null}

      <AuthFormCard>
        {tab === 'login' ? (
          <form className="space-y-4" onSubmit={loginForm.handleSubmit(onLogin)}>
            <TextField
              label="Email"
              type="email"
              autoComplete="email"
              placeholder="you@company.com"
              error={loginForm.formState.errors.email?.message}
              {...loginForm.register('email', emailRules())}
            />

            <TextField
              label="Password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              placeholder="••••••••"
              error={loginForm.formState.errors.password?.message}
              right={
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="text-xs font-semibold text-slate-200/70 hover:text-slate-100"
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              }
              {...loginForm.register('password', {
                required: 'Password is required',
                minLength: { value: 8, message: 'Password must be at least 8 characters' }
              })}
            />

            <PasswordStrength password={activePassword ?? ''} />

            <Button type="submit" variant="primary" disabled={isSubmitting} className="w-full">
              {isSubmitting ? 'Signing in…' : 'Login'}
            </Button>

            <p className="text-center text-xs text-slate-300/80">
              New to SmartTrip AI?{' '}
              <button
                type="button"
                className="font-semibold text-indigo-200 hover:text-indigo-100"
                onClick={() => {
                  setError(null);
                  setTab('register');
                }}
              >
                Create an account
              </button>
            </p>
          </form>
        ) : (
          <form className="space-y-4" onSubmit={registerForm.handleSubmit(onRegister)}>
            <TextField
              label="Full name"
              autoComplete="name"
              placeholder="Alex Morgan"
              error={registerForm.formState.errors.name?.message}
              {...registerForm.register('name', {
                required: 'Name is required',
                minLength: { value: 2, message: 'Name must be at least 2 characters' }
              })}
            />

            <TextField
              label="Email"
              type="email"
              autoComplete="email"
              placeholder="you@company.com"
              error={registerForm.formState.errors.email?.message}
              {...registerForm.register('email', emailRules())}
            />

            <TextField
              label="Password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              placeholder="At least 8 characters"
              error={registerForm.formState.errors.password?.message}
              right={
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="text-xs font-semibold text-slate-200/70 hover:text-slate-100"
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              }
              {...registerForm.register('password', {
                required: 'Password is required',
                minLength: { value: 8, message: 'Password must be at least 8 characters' },
                validate: {
                  hasNumber: (v) => (/\d/.test(v) ? true : 'Include at least one number'),
                  hasUpper: (v) => (/[A-Z]/.test(v) ? true : 'Include at least one uppercase letter')
                }
              })}
            />

            <TextField
              label="Confirm password"
              type={showConfirmPassword ? 'text' : 'password'}
              autoComplete="new-password"
              placeholder="Repeat your password"
              error={registerForm.formState.errors.confirmPassword?.message}
              right={
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((v) => !v)}
                  className="text-xs font-semibold text-slate-200/70 hover:text-slate-100"
                >
                  {showConfirmPassword ? 'Hide' : 'Show'}
                </button>
              }
              {...registerForm.register('confirmPassword', {
                required: 'Please confirm your password',
                validate: (v) => (v === registerForm.getValues('password') ? true : 'Passwords do not match')
              })}
            />

            <PasswordStrength password={activePassword ?? ''} />

            <Button type="submit" variant="primary" disabled={isSubmitting} className="w-full">
              {isSubmitting ? 'Creating account…' : 'Register'}
            </Button>

            <p className="text-center text-xs text-slate-300/80">
              Already have an account?{' '}
              <button
                type="button"
                className="font-semibold text-indigo-200 hover:text-indigo-100"
                onClick={() => {
                  setError(null);
                  setTab('login');
                }}
              >
                Login
              </button>
            </p>
          </form>
        )}
      </AuthFormCard>
    </AuthLayout>
  );
}
