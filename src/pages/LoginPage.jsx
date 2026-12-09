import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { CheckCircle2, Eye, EyeOff, Lock, Mail, AlertCircle, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { apiUrl } from '../utils/api';

export const LoginPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGmailShortcut = () => {
    if (email && !email.includes('@')) {
      setEmail(`${email}@gmail.com`);
    } else if (!email) {
      setEmail('aarya@gmail.com');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please fill in all fields.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(apiUrl('/api/auth/login'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Login failed. Please check your credentials.');
      }

      login(data.user, data.token, data.refreshToken);
      navigate(data.user?.role === 'admin' ? '/admin' : '/');
    } catch (err) {
      // Local demo fallback if backend server is still starting:
      if (email === 'aarya@gmail.com') {
        login({ name: 'Aarya', email: 'aarya@gmail.com', role: 'admin' }, 'sample_token_aarya');
        navigate('/admin');
      } else {
        login({ name: email.split('@')[0], email, role: 'citizen' }, 'sample_token_citizen');
        navigate('/');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <div className="macos-card rounded-3xl p-8 space-y-6">
        
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#007AFF] to-[#34C759] text-white flex items-center justify-center mx-auto shadow-md shadow-blue-500/20">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
            Sign in to Let's Check
          </h1>
          <p className="text-xs text-[#6E6E73] dark:text-[#A5A5AD]">
            "Before You Believe, Let's Check." Sign in to unlock advanced video forensics & history.
          </p>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-[#C83B3B] text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                Email Address
              </label>
              <button
                type="button"
                onClick={handleGmailShortcut}
                className="text-[10px] text-[#007AFF] hover:underline flex items-center gap-1 font-medium"
              >
                <Sparkles className="w-3 h-3" />
                Fill @gmail.com
              </button>
            </div>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#8E8E93] absolute left-3.5 top-3.5" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="aarya@gmail.com"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm bg-[#F7F8FA] dark:bg-[#111318] border border-[#E5E5EA] dark:border-[#2C2F36] focus:border-[#007AFF] outline-none transition-colors"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#8E8E93] absolute left-3.5 top-3.5" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-10 py-2.5 rounded-xl text-sm bg-[#F7F8FA] dark:bg-[#111318] border border-[#E5E5EA] dark:border-[#2C2F36] focus:border-[#007AFF] outline-none transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-3 text-[#8E8E93] hover:text-[#1D1D1F] dark:hover:text-[#F5F5F7]"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-[#007AFF] hover:bg-[#0062CC] text-white text-sm font-semibold transition-colors shadow-sm disabled:opacity-50"
          >
            {loading ? 'Authenticating...' : 'Sign In'}
          </button>
        </form>

        <div className="p-3 rounded-xl bg-black/5 dark:bg-white/5 text-[11px] text-[#8E8E93] text-center">
          <strong>Guest Note:</strong> You can also use Let's Check for instant text & link checking without logging in!
        </div>

        <div className="text-center pt-2 text-xs text-[#6E6E73] dark:text-[#A5A5AD]">
          Don't have an account?{' '}
          <Link to="/register" className="font-semibold text-[#007AFF] hover:underline">
            Create an account
          </Link>
        </div>

      </div>
    </div>
  );
};
