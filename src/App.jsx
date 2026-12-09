import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { VerificationDashboard } from './pages/VerificationDashboard';
import { ResultsPage } from './pages/ResultsPage';
import { ContributionPage } from './pages/ContributionPage';
import { HistoryPage } from './pages/HistoryPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { AdminDashboard } from './pages/AdminDashboard';
import { TextCheckerPage } from './pages/checkers/TextCheckerPage';
import { ImageCheckerPage } from './pages/checkers/ImageCheckerPage';
import { UrlCheckerPage } from './pages/checkers/UrlCheckerPage';
import { AudioCheckerPage } from './pages/checkers/AudioCheckerPage';
import { VideoCheckerPage } from './pages/checkers/VideoCheckerPage';
import { PdfCheckerPage } from './pages/checkers/PdfCheckerPage';
import { ThemeProvider } from './context/ThemeContext';
import { AccessibilityProvider } from './context/AccessibilityContext';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';

export function App() {
  return (
    <ThemeProvider>
      <AccessibilityProvider>
        <ToastProvider>
          <AuthProvider>
          <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
            <div className="min-h-screen flex flex-col bg-gradient-to-b from-[#EFF6FF] via-[#F8FBFF] to-[#E0F2FE]/40 dark:from-[#0B1324] dark:via-[#0F172A] dark:to-[#0B1324] text-[#0F172A] dark:text-[#F1F5F9] transition-colors duration-200">
              <Navbar />
              <main className="flex-1">
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/verify" element={<VerificationDashboard />} />
                  <Route path="/check" element={<Navigate to="/check/text" replace />} />
                  <Route path="/check/text" element={<TextCheckerPage />} />
                  <Route path="/check/image" element={<ImageCheckerPage />} />
                  <Route path="/check/url" element={<UrlCheckerPage />} />
                  <Route path="/check/audio" element={<AudioCheckerPage />} />
                  <Route path="/check/video" element={<VideoCheckerPage />} />
                  <Route path="/check/pdf" element={<PdfCheckerPage />} />
                  <Route path="/results/:id" element={<ResultsPage />} />
                  <Route path="/contribute" element={<ContributionPage />} />
                  <Route path="/history" element={<HistoryPage />} />
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="/register" element={<RegisterPage />} />
                  <Route path="/admin" element={<AdminDashboard />} />
                </Routes>
              </main>
              <Footer />
            </div>
          </Router>
          </AuthProvider>
        </ToastProvider>
      </AccessibilityProvider>
    </ThemeProvider>
  );
}

export default App;
