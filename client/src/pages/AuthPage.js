import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const ZMark = () => (
  <img src="/Zolilo_logo.jpg.jpeg" alt="Zolilo" className="w-8 h-8 rounded" />
);

export default function AuthPage({ nav }) {
  const { login, signup } = useAuth();
  const [mode,   setMode]   = useState('login');
  const [form,   setForm]   = useState({ name: '', email: '', password: '' });
  const [error,  setError]  = useState('');
  const [loading, setLoading] = useState(false);

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  const handle = async (e) => {
    e.preventDefault();
    setError(''); setLoading(true);
    try {
      if (mode === 'login') {
        await login(form.email, form.password);
      } else {
        if (!form.name) { setError('Name is required'); setLoading(false); return; }
        await signup(form.name, form.email, form.password);
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Something went wrong');
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <ZMark />
            <span className="text-2xl font-bold">Zolilo</span>
          </div>
          <h1 className="text-2xl font-bold text-white">{mode === 'login' ? 'Welcome back' : 'Create account'}</h1>
          <p className="text-gray-400 text-sm mt-1">{mode === 'login' ? 'Sign in to your dashboard' : 'Start automating your business'}</p>
        </div>


        <form onSubmit={handle} className="bg-gray-900 border border-white/5 rounded-2xl p-7 space-y-4">
          {mode === 'signup' && (
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5">Full Name</label>
              <input value={form.name} onChange={set('name')} placeholder="Your name"
                className="w-full bg-gray-800 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-brand-500 transition" />
            </div>
          )}
          <div>
            <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5">Email</label>
            <input type="email" value={form.email} onChange={set('email')} placeholder="you@example.com"
              className="w-full bg-gray-800 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-brand-500 transition" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5">Password</label>
            <input type="password" value={form.password} onChange={set('password')} placeholder="••••••••"
              className="w-full bg-gray-800 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-brand-500 transition" />
          </div>

          {error && <p className="text-red-400 text-sm text-center">{error}</p>}

          <button type="submit" disabled={loading}
            className="w-full py-2.5 bg-brand-600 hover:bg-brand-500 disabled:opacity-50 rounded-xl font-semibold text-white transition flex items-center justify-center gap-2">
            {loading && <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />}
            {mode === 'login' ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-5">
          {mode === 'login' ? "Don't have an account?" : 'Already have an account?'}{' '}
          <button onClick={() => { setMode(m => m === 'login' ? 'signup' : 'login'); setError(''); }}
            className="text-brand-400 hover:text-brand-300 font-semibold transition">
            {mode === 'login' ? 'Sign up' : 'Sign in'}
          </button>
        </p>
        <p className="text-center text-xs text-gray-600 mt-3">
          <button onClick={() => nav('landing')} className="hover:text-gray-400 transition">← Back to home</button>
        </p>
      </div>
    </div>
  );
}
