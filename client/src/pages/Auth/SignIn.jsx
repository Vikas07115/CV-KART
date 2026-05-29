import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { signInWithPopup } from 'firebase/auth';
import { useDispatch } from 'react-redux';
import { motion } from 'framer-motion';
import { FiArrowLeft } from 'react-icons/fi';
import axios from 'axios';
import { toast } from 'react-toastify';
import { auth, googleProvider, isFirebaseConfigured } from '../../firebase';
import { BASE_URL } from '../../api';
import { signInFailure, signInStart, signInSuccess } from '../../redux/userSlice';
import { BRAND } from '../../constants/brand';
import { getApiErrorMessage, getFirebaseAuthErrorMessage } from '../../utils/authErrors';

export default function SignIn() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ email: '', password: '' });

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleEmailSignIn = async (e) => {
    e.preventDefault();

    if (!form.email.trim() || !form.password) {
      toast.error('Email and password are required');
      return;
    }

    try {
      dispatch(signInStart());
      setLoading(true);
      const response = await axios.post(`${BASE_URL}/auth/sign-in`, {
        email: form.email.trim(),
        password: form.password,
      });
      dispatch(signInSuccess(response.data.user));
      toast.success(response.data.message || 'Welcome back!');
      navigate('/dashboard');
    } catch (error) {
      const message = getApiErrorMessage(error, 'Login failed. Please try again.');
      dispatch(signInFailure(message));
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    if (!isFirebaseConfigured || !auth || !googleProvider) {
      toast.error(
        'Google sign-in is unavailable. Check Firebase settings in .env and restart the dev server.'
      );
      return;
    }

    try {
      dispatch(signInStart());
      setLoading(true);
      const result = await signInWithPopup(auth, googleProvider);
      const formData = {
        username: result?.user?.displayName || result?.user?.email?.split('@')[0] || 'user',
        email: result?.user?.email,
        avatar: result?.user?.photoURL || '',
      };
      const response = await axios.post(`${BASE_URL}/auth/google-sign-in`, formData);
      dispatch(signInSuccess(response.data.user));
      toast.success(response.data.message || `Welcome to ${BRAND.name}!`);
      navigate('/dashboard');
    } catch (error) {
      const message = getFirebaseAuthErrorMessage(error);
      dispatch(signInFailure(message));
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center overflow-hidden px-4 py-12">
      <div className="pointer-events-none absolute inset-0">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-gradient-to-br from-indigo-400/30 to-violet-400/20 blur-2xl"
            style={{
              width: 200 + i * 40,
              height: 200 + i * 40,
              left: `${10 + i * 15}%`,
              top: `${5 + (i % 3) * 25}%`,
            }}
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 5 + i, repeat: Infinity }}
          />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass relative z-10 w-full max-w-md rounded-3xl p-8 shadow-2xl sm:p-10"
      >
        <Link
          to="/"
          className="mb-6 inline-flex items-center gap-2 text-sm text-slate-500 transition hover:text-indigo-600"
        >
          <FiArrowLeft /> Back to home
        </Link>

        <div className="mb-8 text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl gradient-bg text-lg font-bold text-white shadow-lg">
            CV
          </span>
          <h1 className="mt-4 text-2xl font-bold text-slate-900">Welcome to {BRAND.name}</h1>
          <p className="mt-2 text-sm text-slate-600">Sign in to access your dashboard</p>
        </div>

        <form onSubmit={handleEmailSignIn} className="space-y-4">
          <div>
            <label htmlFor="email" className="mb-1 block text-sm font-medium text-slate-700">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={handleChange}
              disabled={loading}
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-slate-900 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
              placeholder="you@email.com"
            />
          </div>
          <div>
            <label htmlFor="password" className="mb-1 block text-sm font-medium text-slate-700">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              value={form.password}
              onChange={handleChange}
              disabled={loading}
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-slate-900 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
              placeholder="Your password"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full py-3.5 disabled:opacity-60"
          >
            {loading ? 'Signing in…' : 'Sign in with email'}
          </button>
        </form>

        <div className="my-6 flex items-center gap-3">
          <span className="h-px flex-1 bg-slate-200" />
          <span className="text-xs font-medium uppercase text-slate-400">or</span>
          <span className="h-px flex-1 bg-slate-200" />
        </div>

        <button
          type="button"
          onClick={handleGoogle}
          disabled={loading}
          className="flex w-full items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white py-3.5 font-semibold text-slate-800 shadow-sm transition hover:border-indigo-200 hover:bg-indigo-50/50 disabled:opacity-60"
        >
          <img src="https://www.google.com/favicon.ico" alt="" className="h-5 w-5" />
          Continue with Google
        </button>

        <p className="mt-6 text-center text-sm text-slate-600">
          Don&apos;t have an account?{' '}
          <Link to="/sign-up" className="font-semibold text-indigo-600 hover:text-indigo-700">
            Sign up
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
