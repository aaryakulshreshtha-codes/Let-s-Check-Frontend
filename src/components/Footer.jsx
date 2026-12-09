import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { CheckCircle2, ExternalLink, Lock, Scale, ShieldCheck, Cpu } from 'lucide-react';

export const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="mt-24 border-t border-[#E5E5EA] dark:border-[#2C2F36] bg-white dark:bg-[#16181E] text-[#6E6E73] dark:text-[#A5A5AD] transition-colors duration-200 w-full">
      <div className="w-full px-4 sm:px-8 lg:px-12 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          
          {/* Brand Info */}
          <div className="md:col-span-1 space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-[#007AFF] flex items-center justify-center text-white">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <span className="font-extrabold text-base text-[#1D1D1F] dark:text-[#F5F5F7]">
                {t('appName')}
              </span>
            </div>
            <p className="text-xs font-semibold text-[#007AFF]">
              "Before You Believe, Let's Check."
            </p>
            <p className="text-xs leading-relaxed">
              An intelligent multimodal verification and digital content authenticity analysis platform cross-referencing primary evidence and media provenance.
            </p>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#248A5B]/10 text-[#248A5B] text-[11px] font-semibold">
              <Lock className="w-3 h-3" />
              Zero-Retention Privacy Guarantee
            </div>
          </div>

          {/* Authoritative Registries & Networks */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#1D1D1F] dark:text-[#F5F5F7] mb-3">
              Primary Evidence Registries
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="https://factcheck.pib.gov.in/" target="_blank" rel="noreferrer" className="hover:text-[#007AFF] flex items-center gap-1">
                  PIB Fact Check Registry <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a href="https://www.eci.gov.in/myth-vs-reality" target="_blank" rel="noreferrer" className="hover:text-[#007AFF] flex items-center gap-1">
                  ECI Myth vs Reality Archive <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a href="https://rbi.org.in/" target="_blank" rel="noreferrer" className="hover:text-[#007AFF] flex items-center gap-1">
                  Reserve Bank Official Circulars <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a href="https://www.who.int/emergencies/diseases/novel-coronavirus-2019/advice-for-public/myth-busters" target="_blank" rel="noreferrer" className="hover:text-[#007AFF] flex items-center gap-1">
                  WHO Health Mythbusters <ExternalLink className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>

          {/* Platform Navigation */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#1D1D1F] dark:text-[#F5F5F7] mb-3">
              Specialized Checkers
            </h4>
            <ul className="space-y-2 text-xs">
              <li><Link to="/check/text" className="hover:text-[#007AFF]">Text & Message Fact Checker</Link></li>
              <li><Link to="/check/image" className="hover:text-[#007AFF]">AI Image & EXIF Detector</Link></li>
              <li><Link to="/check/url" className="hover:text-[#007AFF]">URL & Article Checker</Link></li>
              <li><Link to="/check/audio" className="hover:text-[#007AFF]">Audio & Speech Analyzer</Link></li>
              <li><Link to="/check/video" className="hover:text-[#007AFF]">Video Keyframe Forensics</Link></li>
              <li><Link to="/check/pdf" className="hover:text-[#007AFF]">PDF & Circular Inspector</Link></li>
            </ul>
          </div>

          {/* Evidence Standards */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#1D1D1F] dark:text-[#F5F5F7] mb-3 flex items-center gap-1.5">
              <Scale className="w-4 h-4 text-[#007AFF]" />
              <span>Evidence-First Standards</span>
            </h4>
            <p className="text-xs leading-relaxed mb-2">
              Let's Check cross-references claims against primary public records and provenance signals. Authenticity scores represent statistical indicators for informational review.
            </p>
            <div className="flex items-center gap-3 text-xs pt-1">
              <Link to="/history" className="text-[#007AFF] hover:underline">Check History</Link>
              <span>•</span>
              <Link to="/contribute" className="text-[#248A5B] font-semibold hover:underline">Report Rumor</Link>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-[#E5E5EA] dark:border-[#2C2F36] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© 2026 Let's Check ("Before You Believe, Let's Check."). All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link to="/contribute" className="hover:underline">Report Rumor</Link>
            <span className="text-gray-300 dark:text-gray-700">•</span>
            <Link to="/#dfd-architecture" className="hover:underline">DFD Architecture</Link>
          </div>
        </div>

      </div>
    </footer>
  );
};
