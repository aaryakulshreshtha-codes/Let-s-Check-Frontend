import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  CheckCircle2,
  Moon,
  Sun,
  Globe,
  User as UserIcon,
  LogOut,
  Menu,
  X,
  History,
  HeartHandshake,
  FileText,
  Image as ImageIcon,
  Link as LinkIcon,
  Video as VideoIcon,
  Mic,
  FileDown,
  Home,
  ShieldAlert,
  Lock
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

export const Navbar = () => {
  const { t, i18n } = useTranslation();
  const { theme, toggleTheme } = useTheme();
  const { user, isAuthenticated, logout } = useAuth();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    localStorage.setItem('letcheck_lang', lng);
    setLangDropdownOpen(false);
  };

  const languages = [
    { code: 'en', label: 'English', native: 'EN' },
    { code: 'hi', label: 'हिन्दी', native: 'HI' },
    { code: 'pa', label: 'ਪੰਜਾਬੀ', native: 'PA' }
  ];

  const folderTabs = [
    { name: t('nav.overview'), path: '/', icon: Home, pastel: 'bg-[#E0F2FE] text-[#0369A1]' },
    { name: t('nav.textChecker'), path: '/check/text', icon: FileText, pastel: 'bg-[#DBEAFE] text-[#1D4ED8]' },
    { name: t('nav.imageChecker'), path: '/check/image', icon: ImageIcon, pastel: 'bg-[#E0E7FF] text-[#4338CA]' },
    { name: t('nav.urlChecker'), path: '/check/url', icon: LinkIcon, pastel: 'bg-[#CCFBF1] text-[#0F766E]' },
    { name: t('nav.audioChecker'), path: '/check/audio', icon: Mic, pastel: 'bg-[#EDE9FE] text-[#6D28D9]', requiresAuth: true },
    { name: t('nav.videoChecker'), path: '/check/video', icon: VideoIcon, pastel: 'bg-[#FCE7F3] text-[#BE185D]', requiresAuth: true },
    { name: t('nav.pdfChecker'), path: '/check/pdf', icon: FileDown, pastel: 'bg-[#FEF3C7] text-[#B45309]' },
    { name: t('nav.tipOff'), path: '/contribute', icon: HeartHandshake, pastel: 'bg-[#DCFCE7] text-[#15803D]' },
  ];

  if (isAuthenticated) {
    folderTabs.push({
      name: t('nav.history'),
      path: '/history',
      icon: History,
      pastel: 'bg-[#F1F5F9] text-[#334155]'
    });
  }

  if (isAuthenticated && user?.role === 'admin') {
    folderTabs.push({
      name: t('nav.admin'),
      path: '/admin',
      icon: ShieldAlert,
      pastel: 'bg-[#F3E8FF] text-[#7E22CE]'
    });
  }

  return (
    <header className="sticky top-0 z-50 w-full macos-blur macos-glass-light transition-colors duration-200">
      {/* Top Utility Bar */}
      <div className="w-full px-4 sm:px-8 lg:px-12 h-14 flex items-center justify-between gap-3">
        {/* Brand Logo & Tagline */}
        <Link to="/" className="flex items-center gap-2.5 group shrink-0">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#0284C7] via-[#38BDF8] to-[#34D399] flex items-center justify-center text-white shadow-md shadow-sky-500/20 group-hover:scale-105 transition-transform duration-200">
            <CheckCircle2 className="w-5 h-5 stroke-[2.4]" />
          </div>
          <div>
            <span className="font-extrabold text-base sm:text-lg tracking-tight text-[#0F172A] dark:text-[#F1F5F9] font-typewriter">
              {t('appName')}
            </span>
            <p className="text-[11px] text-[#0369A1] dark:text-[#7DD3FC] hidden sm:block font-typewriter">
              {t('tagline')}
            </p>
          </div>
        </Link>

        {/* Controls & Quick Switches */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Language Selector Dropdown */}
          <div className="relative">
            <button
              onClick={() => setLangDropdownOpen(!langDropdownOpen)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold font-typewriter text-[#0369A1] dark:text-[#7DD3FC] bg-white/80 dark:bg-[#131D33] border border-[#93C5FD] dark:border-[#1E3A5F] hover:bg-[#E0F2FE] dark:hover:bg-[#1E3358] transition-all interactive-lift"
              aria-label="Select Language"
            >
              <Globe className="w-3.5 h-3.5 text-[#0284C7] dark:text-[#38BDF8]" />
              <span>{languages.find((l) => l.code === i18n.language)?.label || 'English'}</span>
            </button>

            {langDropdownOpen && (
              <div className="absolute right-0 mt-2 w-40 rounded-xl bg-white dark:bg-[#131D33] border border-[#93C5FD] dark:border-[#1E3A5F] shadow-lg py-1 z-50 animate-in fade-in zoom-in-95 duration-100">
                {languages.map((lng) => (
                  <button
                    key={lng.code}
                    onClick={() => changeLanguage(lng.code)}
                    className={`w-full text-left px-3 py-2 text-xs font-typewriter flex items-center justify-between hover:bg-[#EFF6FF] dark:hover:bg-[#1E3358] transition-colors ${i18n.language === lng.code
                        ? 'text-[#0284C7] dark:text-[#38BDF8] font-bold bg-[#E0F2FE]/60 dark:bg-[#1E3358]/60'
                        : 'text-[#0F172A] dark:text-[#F1F5F9]'
                      }`}
                  >
                    <span>{lng.label}</span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#DBEAFE] dark:bg-[#1E3A5F] text-[#0369A1] dark:text-[#93C5FD]">
                      {lng.native}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Dark / Light Mode Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl text-[#0369A1] dark:text-[#7DD3FC] bg-white/80 dark:bg-[#131D33] border border-[#93C5FD] dark:border-[#1E3A5F] hover:bg-[#E0F2FE] dark:hover:bg-[#1E3358] transition-all interactive-lift"
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-[#0284C7]" />}
          </button>

          {/* User Auth or Guest Indicator */}
          {isAuthenticated ? (
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold font-typewriter bg-[#E0F2FE] text-[#0369A1] dark:bg-[#1E3A5F] dark:text-[#7DD3FC] border border-[#93C5FD] dark:border-[#38BDF8]/40">
                <UserIcon className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{user?.name || 'Account'}</span>
              </div>
              <button
                onClick={logout}
                title={t('logout')}
                className="p-2 rounded-xl text-[#BE123C] bg-[#FFE4E6]/70 hover:bg-[#FFE4E6] dark:bg-red-500/10 dark:hover:bg-red-500/20 transition-colors"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-1.5">
              <Link
                to="/login"
                className="px-3 py-1.5 rounded-xl text-xs font-bold font-typewriter text-[#0369A1] dark:text-[#93C5FD] bg-white/80 dark:bg-[#131D33] border border-[#93C5FD] dark:border-[#1E3A5F] hover:bg-[#E0F2FE] transition-all"
              >
                {t('login')}
              </Link>
              <Link
                to="/register"
                className="px-3 py-1.5 rounded-xl text-xs font-bold font-typewriter bg-[#0284C7] hover:bg-[#0369A1] text-white shadow-sm transition-all hidden sm:block"
              >
                {t('register')}
              </Link>
            </div>
          )}

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl text-[#0369A1] dark:text-[#7DD3FC] bg-white/80 dark:bg-[#131D33] border border-[#93C5FD] dark:border-[#1E3A5F]"
            aria-label="Open mobile menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Document Folder-Tab Navigation Bar (Pop-up Active Tab like Reference Image) */}
      <div className="hidden md:block w-full px-4 sm:px-8 lg:px-12 pt-1">
        <nav className="flex items-end gap-1.5 overflow-x-auto no-scrollbar" aria-label="Document Tabs">
          {folderTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = location.pathname === tab.path;
            return (
              <Link
                key={tab.path}
                to={tab.path}
                className={`group relative flex items-center gap-1.5 px-3.5 rounded-t-xl text-xs font-typewriter whitespace-nowrap shrink-0 transition-all duration-150 ${isActive
                    ? 'folder-tab-active pt-2.5 pb-3 font-bold z-10'
                    : 'folder-tab py-2 font-semibold opacity-90 hover:opacity-100'
                  }`}
              >
                <span
                  className={`w-5 h-5 rounded-md flex items-center justify-center transition-transform group-hover:scale-110 ${isActive
                      ? 'bg-[#E0F2FE] text-[#0284C7] dark:bg-[#1E3A5F] dark:text-[#38BDF8]'
                      : 'bg-white/60 dark:bg-black/20'
                    }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                </span>
                <span>{tab.name}</span>
                {tab.requiresAuth && !isAuthenticated && (
                  <Lock className="w-3 h-3 text-amber-600 dark:text-amber-400 shrink-0" title="Login required" />
                )}
                {isActive && (
                  <span className="ml-1 w-1.5 h-1.5 rounded-full bg-[#0284C7] dark:bg-[#38BDF8] animate-pulse" />
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#93C5FD] dark:border-[#1E3A5F] bg-[#F8FBFF] dark:bg-[#0F172A] px-4 py-4 space-y-2">
          <div className="grid grid-cols-2 gap-2">
            {folderTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = location.pathname === tab.path;
              return (
                <Link
                  key={tab.path}
                  to={tab.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-typewriter font-bold border transition-all ${isActive
                      ? 'bg-white dark:bg-[#131D33] border-[#38BDF8] text-[#0284C7] dark:text-[#38BDF8] shadow-sm'
                      : 'bg-[#DBEAFE]/60 dark:bg-[#172542] border-[#93C5FD]/60 dark:border-[#1E3A5F] text-[#1E3A8A] dark:text-[#93C5FD]'
                    }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{tab.name}</span>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
};
