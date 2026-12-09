import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { 
  CheckCircle2, 
  Search, 
  Eye, 
  FileText, 
  HelpCircle, 
  HeartHandshake, 
  Scale, 
  Cpu, 
  Layers, 
  Image as ImageIcon, 
  Mic, 
  Video as VideoIcon, 
  Link as LinkIcon, 
  FileDown, 
  Info, 
  ArrowRight, 
  GraduationCap, 
  PenTool, 
  Building2, 
  Check, 
  ChevronDown, 
  ChevronUp, 
  ShieldAlert, 
  Sparkles, 
  BarChart3, 
  FileCheck, 
  Globe2, 
  UploadCloud, 
  FileSpreadsheet,
  Clock,
  Mail,
  MessageSquare,
  Quote
} from 'lucide-react';
import { VerificationInputCard } from '../components/VerificationInputCard';
import { homeTranslations } from '../locales/homeTranslations';

export const HomePage = () => {
  const { t, i18n } = useTranslation();
  const [activeFaq, setActiveFaq] = useState(null);
  const langKey = (i18n.language || 'en').slice(0, 2);
  const hp = homeTranslations[langKey] || homeTranslations.en;

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const separateCheckerMeta = [
    { path: '/check/text', icon: FileText },
    { path: '/check/image', icon: ImageIcon },
    { path: '/check/url', icon: LinkIcon },
    { path: '/check/audio', icon: Mic },
    { path: '/check/video', icon: VideoIcon },
    { path: '/check/pdf', icon: FileDown },
  ];
  const separateCheckers = hp.separateCheckers.map((item, idx) => ({
    ...item,
    ...separateCheckerMeta[idx],
  }));

  const trustedToolMeta = [
    { icon: Clock, path: '/check/text' },
    { icon: ImageIcon, path: '/check/image' },
    { icon: VideoIcon, path: '/check/video' },
    { icon: FileText, path: '/check/text' },
    { icon: Search, path: '/check/url' },
    { icon: Sparkles, path: '/check/text' },
    { icon: Layers, path: '/check/text' },
    { icon: FileCheck, path: '/check/text' },
    { icon: BarChart3, path: '/check/text' },
    { icon: Globe2, path: '/check/text' },
    { icon: Eye, path: '/check/image' },
    { icon: MessageSquare, path: '/check/text' },
    { icon: FileSpreadsheet, path: '/check/text' },
    { icon: Mail, path: '/check/text' },
    { icon: Quote, path: '/check/url' },
  ];
  const trustedTools = hp.trustedSection.items.map((item, idx) => ({
    ...item,
    ...trustedToolMeta[idx],
  }));

  const imageSampleImgs = [
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1544717305-2782549b5136?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1508921912186-1d1a45ebb3c1?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=600&auto=format&fit=crop&q=80',
  ];
  const imageCheckerUseCases = hp.imageSection.useCases.map((item, idx) => ({
    ...item,
    sampleImg: imageSampleImgs[idx],
  }));

  const popularGenerators = [
    { name: 'DALL-E 3', provider: 'OpenAI' },
    { name: 'Nano Banana', provider: 'Google DeepMind' },
    { name: 'Midjourney v6', provider: 'Midjourney' },
    { name: 'GANs & StyleGAN', provider: 'Generative Adversarial' },
    { name: 'Stable Diffusion XL', provider: 'Stability AI' },
    { name: 'Flux.1', provider: 'Black Forest Labs' },
    { name: 'Imagen 3', provider: 'Google DeepMind' }
  ];

  const textCheckSteps = hp.stepsSection.steps.map((s, idx) => ({
    step: idx + 1,
    ...s,
  }));

  const calculatesAiScoreCards = hp.probSection.specCards;

  const verificationToolIcons = [Search, VideoIcon, Eye, Cpu, LinkIcon, FileDown];
  const verificationTools = hp.toolsSection.items.map((item, idx) => ({
    ...item,
    icon: verificationToolIcons[idx],
  }));

  const audienceIcons = [GraduationCap, GraduationCap, PenTool, Building2];
  const audienceGroups = hp.audienceSection.groups.map((item, idx) => ({
    ...item,
    icon: audienceIcons[idx],
  }));

  const apartIcons = [FileText, Layers, Cpu, FileDown, Globe2, UploadCloud];
  const whatSetsApartFeatures = hp.apartSection.items.map((item, idx) => ({
    ...item,
    icon: apartIcons[idx],
  }));

  const comparisonRows = hp.comparisonSection.rows;
  const faqs = hp.faqSection.items;

  return (
    <div className="w-full space-y-24 sm:space-y-32">
      
      {/* ==========================================
          1. HERO & UNIFIED VERIFICATION STUDIO
          ========================================== */}
      <section className="relative pt-8 sm:pt-16 pb-8 overflow-hidden w-full px-4 sm:px-8 lg:px-12">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[450px] bg-gradient-to-tr from-[#007AFF]/15 to-[#34C759]/15 blur-[140px] rounded-full pointer-events-none -z-10"></div>

        <div className="w-full text-center mb-10">
          {/* Tagline Pill */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#007AFF]/10 to-[#34C759]/10 border border-[#007AFF]/20 text-[#007AFF] dark:text-[#69A9FF] text-xs sm:text-sm font-bold mb-6 shadow-sm">
            <CheckCircle2 className="w-4 h-4 text-[#34C759]" />
            <span className="font-typewriter tracking-wide">{hp.hero.tagline}</span>
          </div>

          {/* Hero Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7] leading-[1.12] mb-6 w-full">
            {t('heroHeadline')}
          </h1>

          {/* Subheading */}
          <p className="max-w-3xl mx-auto text-base sm:text-xl text-[#6E6E73] dark:text-[#A5A5AD] font-normal leading-relaxed mb-8">
            {t('heroSubheading')}
          </p>

          {/* Quick Metrics Banner */}
          <div className="inline-flex flex-wrap items-center justify-center gap-4 sm:gap-8 px-6 py-3 rounded-2xl bg-white/70 dark:bg-[#1C1F26]/70 macos-blur border border-[#E5E5EA] dark:border-[#2C2F36] shadow-macos-sm text-xs sm:text-sm font-medium text-[#6E6E73] dark:text-[#A5A5AD]">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#248A5B]" />
              <span className="font-typewriter">{hp.hero.badge1}</span>
            </div>
            <div className="hidden sm:block w-1 h-1 rounded-full bg-gray-300 dark:bg-gray-700"></div>
            <div className="flex items-center gap-2">
              <Eye className="w-4 h-4 text-[#007AFF]" />
              <span className="font-typewriter">{hp.hero.badge2}</span>
            </div>
            <div className="hidden sm:block w-1 h-1 rounded-full bg-gray-300 dark:bg-gray-700"></div>
            <div className="flex items-center gap-2">
              <Scale className="w-4 h-4 text-purple-600" />
              <span className="font-typewriter">{hp.hero.badge3}</span>
            </div>
          </div>
        </div>

        {/* Separate Checkers Quick Grid */}
        <div className="w-full mb-10">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {separateCheckers.map((tool) => {
              const Icon = tool.icon;
              return (
                <Link
                  key={tool.path}
                  to={tool.path}
                  className="macos-card rounded-2xl p-4 flex flex-col justify-between hover:border-[#007AFF]/40 hover:translate-y-[-2px] transition-all group"
                >
                  <div>
                    <div className="w-9 h-9 rounded-xl bg-[#007AFF]/10 text-[#007AFF] flex items-center justify-center mb-2.5 group-hover:scale-105 transition-transform">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="text-xs sm:text-sm font-bold text-[#1D1D1F] dark:text-[#F5F5F7] group-hover:text-[#007AFF] transition-colors">
                      {tool.title}
                    </h3>
                  </div>
                  <span className="text-[11px] font-semibold text-[#007AFF] mt-3 flex items-center gap-1 font-typewriter">
                    {hp.hero.openBtn} <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* The Verification Interactive macOS Card */}
        <div className="w-full">
          <VerificationInputCard initialType="text" />
        </div>
      </section>


      {/* =========================================================================
          2. HI, KEEP WORKING WITH THE TRUSTED TOOLS EVERYONE LOVES (Image 7)
          ========================================================================= */}
      <section className="w-full px-4 sm:px-8 lg:px-12">
        <div className="w-full space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
              {hp.trustedSection.titlePre} <span className="marker-highlight">{hp.trustedSection.titleHighlight}</span> {hp.trustedSection.titlePost}
            </h2>
            <p className="text-sm text-[#6E6E73] dark:text-[#A5A5AD]">
              {hp.trustedSection.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {trustedTools.map((tItem, idx) => {
              const TIcon = tItem.icon;
              return (
                <Link
                  key={idx}
                  to={tItem.path}
                  className="macos-card rounded-2xl p-4 flex items-center justify-between hover:border-[#007AFF]/40 hover:translate-y-[-2px] transition-all group"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#007AFF]/10 text-[#007AFF] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                      <TIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-[#1D1D1F] dark:text-[#F5F5F7] group-hover:text-[#007AFF] transition-colors">
                        {tItem.title}
                      </h3>
                      <p className="text-xs text-[#8E8E93]">{tItem.desc}</p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#8E8E93] group-hover:text-[#007AFF] group-hover:translate-x-1 transition-all" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>


      {/* ==========================================
          3. VISUAL DATA FLOW DIAGRAM (DFD) SECTION (Image 4)
          ========================================== */}
      <section id="dfd-architecture" className="w-full px-4 sm:px-8 lg:px-12">
        <div className="w-full">
          
          <div className="text-center mb-10 space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-blue-500/10 text-[#007AFF] text-xs font-bold uppercase tracking-wider font-typewriter">
              <Cpu className="w-3.5 h-3.5" />
              <span>{hp.dfdSection.badge}</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
              {hp.dfdSection.titlePre} <span className="marker-highlight">{hp.dfdSection.titleHighlight}</span> {hp.dfdSection.titlePost}
            </h2>
            <p className="text-sm sm:text-base text-[#6E6E73] dark:text-[#A5A5AD] max-w-2xl mx-auto">
              {hp.dfdSection.subtitle}
            </p>
          </div>

          {/* DFD Visual Flowchart Card */}
          <div className="macos-card rounded-3xl p-6 sm:p-12 border border-[#E5E5EA] dark:border-[#1E3A5F] shadow-macos-lg bg-gradient-to-b from-white to-[#F7F8FA] dark:from-[#131D33] dark:to-[#0F172A]">
            <div className="max-w-2xl mx-auto flex flex-col items-center">
              
              {/* Step 1: Input Box */}
              <div className="w-full max-w-md px-6 py-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-dashed border-[#8E8E93]/40 text-center space-y-1">
                <span className="text-xs sm:text-sm font-bold text-[#1D1D1F] dark:text-[#F5F5F7] block">
                  {hp.dfdSection.step1Title}
                </span>
                <span className="text-[11px] font-typewriter text-[#8E8E93] block">
                  {hp.dfdSection.step1Sub}
                </span>
              </div>

              {/* Arrow Down */}
              <div className="h-8 flex items-center justify-center text-[#007AFF]">
                <div className="w-0.5 h-full bg-[#007AFF]/40 relative">
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 border-r-2 border-b-2 border-[#007AFF] rotate-45"></div>
                </div>
              </div>

              {/* Step 2: Ingestion Box */}
              <div className="w-full max-w-md px-6 py-3.5 rounded-xl bg-[#007AFF]/10 dark:bg-[#007AFF]/20 border border-[#007AFF]/30 text-center">
                <span className="text-xs sm:text-sm font-bold text-[#007AFF] dark:text-[#69A9FF] block">
                  {hp.dfdSection.step2Title}
                </span>
                <span className="text-[11px] font-typewriter text-[#6E6E73] dark:text-[#A5A5AD]">
                  {hp.dfdSection.step2Sub}
                </span>
              </div>

              {/* Arrow Down */}
              <div className="h-8 flex items-center justify-center text-[#007AFF]">
                <div className="w-0.5 h-full bg-[#007AFF]/40 relative">
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 border-r-2 border-b-2 border-[#007AFF] rotate-45"></div>
                </div>
              </div>

              {/* Step 3: MULTIMODAL VERIFICATION & DETECTION ENGINE */}
              <div className="w-full rounded-2xl bg-white dark:bg-[#0B1324] border-2 border-emerald-500/40 dark:border-emerald-500/30 p-5 sm:p-7 shadow-macos-md">
                <div className="flex items-center justify-center gap-2 mb-4 pb-3 border-b border-[#E5E5EA] dark:border-[#1E3A5F]">
                  <Sparkles className="w-4 h-4 text-emerald-500" />
                  <span className="text-xs sm:text-sm font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400 font-typewriter">
                    {hp.dfdSection.engineTitle}
                  </span>
                </div>

                <div className="space-y-3">
                  {hp.dfdSection.engineSteps.map((step, sIdx) => (
                    <div key={sIdx} className="p-3.5 rounded-xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 flex items-start gap-3">
                      <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {sIdx + 1}
                      </span>
                      <div>
                        <h4 className="text-xs sm:text-sm font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">
                          {step.title}
                        </h4>
                        <p className="text-[11px] font-typewriter text-[#6E6E73] dark:text-[#A5A5AD]">
                          {step.sub}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Arrow Down */}
              <div className="h-8 flex items-center justify-center text-[#007AFF]">
                <div className="w-0.5 h-full bg-[#007AFF]/40 relative">
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 border-r-2 border-b-2 border-[#007AFF] rotate-45"></div>
                </div>
              </div>

              {/* Step 4: Output Box */}
              <div className="w-full max-w-md px-6 py-4 rounded-2xl bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border border-emerald-500/40 text-center space-y-1 shadow-sm">
                <span className="text-sm sm:text-base font-extrabold text-[#1D1D1F] dark:text-[#F5F5F7] block">
                  {hp.dfdSection.outputTitle}
                </span>
                <span className="text-xs font-typewriter text-emerald-700 dark:text-emerald-300 block">
                  {hp.dfdSection.outputSub}
                </span>
              </div>

              {/* Bottom Chip */}
              <div className="mt-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/5 dark:bg-white/5 text-[11px] font-bold font-typewriter text-[#8E8E93]">
                <span>{hp.dfdSection.bottomChip}</span>
              </div>

            </div>
          </div>
        </div>
      </section>


      {/* =========================================================================
          4. PROBABILITY-BASED NLP ARCHITECTURE & SCORE CALCULATION (Images 1 & 2)
          ========================================================================= */}
      <section className="w-full px-4 sm:px-8 lg:px-12">
        <div className="w-full space-y-12">
          
          <div className="text-center space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-bold uppercase tracking-wider font-typewriter">
              <span>{hp.probSection.badge}</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
              {hp.probSection.titlePre} <span className="marker-highlight">{hp.probSection.titleHighlight}</span>{hp.probSection.titlePost}
            </h2>
            <p className="text-sm sm:text-base text-[#6E6E73] dark:text-[#A5A5AD] max-w-2xl mx-auto">
              {hp.probSection.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Card: Methodology and Accuracy Note */}
            <div className="lg:col-span-7 macos-card rounded-3xl p-6 sm:p-8 space-y-6">
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-[#0F172A] dark:text-[#F1F5F9] mb-3 font-typewriter">
                  {t('home.authMethodologyTitle')}
                </h3>
                <p className="text-xs sm:text-sm text-[#6E6E73] dark:text-[#A5A5AD] leading-relaxed">
                  {hp.probSection.methodologyBody}
                </p>
              </div>

              {/* Accuracy Note Callout Box */}
              <div className="p-4 sm:p-5 rounded-2xl bg-emerald-500/10 dark:bg-emerald-500/15 border-l-4 border-emerald-500 space-y-2">
                <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 font-typewriter block">
                  {hp.probSection.accuracyTitle}
                </span>
                <p className="text-xs text-[#1D1D1F] dark:text-[#F5F5F7] leading-relaxed font-normal">
                  {hp.probSection.accuracyBody}
                </p>
              </div>
            </div>

            {/* Right Side: 6 Quick Spec Cards (From Image 2) */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
              {calculatesAiScoreCards.map((spec, sIdx) => (
                <div key={sIdx} className="macos-card rounded-2xl p-4 space-y-1">
                  <span className="text-[10px] font-bold text-[#8E8E93] uppercase tracking-wider font-typewriter block">
                    {spec.label}
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-[#1D1D1F] dark:text-[#F5F5F7] block">
                    {spec.val}
                  </span>
                </div>
              ))}
            </div>

          </div>

        </div>
      </section>


      {/* =========================================================================
          5. STEP BY STEP: HOW TO CHECK TEXT FOR AI FOR FREE (Image 3)
          ========================================================================= */}
      <section className="w-full px-4 sm:px-8 lg:px-12">
        <div className="w-full macos-card rounded-3xl p-6 sm:p-10 space-y-8">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold text-[#007AFF] uppercase tracking-widest font-typewriter block">
              {hp.stepsSection.badge}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
              {hp.stepsSection.titlePre} <span className="marker-highlight">{hp.stepsSection.titleHighlight}</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#8E8E93]">
              {hp.stepsSection.subtitle}
            </p>
          </div>

          <div className="space-y-4">
            {textCheckSteps.map((s, idx) => (
              <div 
                key={idx}
                className="flex items-start gap-4 p-4 rounded-2xl bg-black/[0.02] dark:bg-white/[0.02] border border-[#E5E5EA] dark:border-[#2C2F36]"
              >
                <div className="w-8 h-8 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold text-xs shrink-0 font-typewriter">
                  {s.step}
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-[#1D1D1F] dark:text-[#F5F5F7] mb-0.5">
                    {s.title}
                  </h4>
                  <p className="text-xs text-[#6E6E73] dark:text-[#A5A5AD] leading-relaxed">
                    {s.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* =========================================================================
          6. WHAT YOU CAN CHECK WITH AI IMAGE CHECKER (Image 8 & 9)
          ========================================================================= */}
      <section className="w-full px-4 sm:px-8 lg:px-12">
        <div className="w-full space-y-12">
          
          <div className="text-center space-y-2 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-400 text-xs font-bold uppercase tracking-wider font-typewriter">
              <span>{hp.imageSection.badge}</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
              {hp.imageSection.titlePre} <span className="marker-highlight">{hp.imageSection.titleHighlight}</span>
            </h2>
            <p className="text-sm sm:text-base text-[#6E6E73] dark:text-[#A5A5AD]">
              {hp.imageSection.subtitle}
            </p>
          </div>

          {/* 6 Visual Cards (From Image 8) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {imageCheckerUseCases.map((uc, uIdx) => (
              <div 
                key={uIdx}
                className="macos-card rounded-3xl overflow-hidden flex flex-col justify-between hover:translate-y-[-2px] transition-all group"
              >
                <div className="relative h-44 w-full overflow-hidden bg-black/10">
                  <img 
                    src={uc.sampleImg} 
                    alt={uc.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-black/70 backdrop-blur-md text-white text-[10px] font-bold font-typewriter flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span>
                    <span>{uc.badge}</span>
                  </div>
                </div>
                <div className="p-5 sm:p-6 space-y-2">
                  <h3 className="text-sm sm:text-base font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">
                    {uc.title}
                  </h3>
                  <p className="text-xs text-[#6E6E73] dark:text-[#A5A5AD] leading-relaxed">
                    {uc.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Popular AI Generators Bar (From Image 9) */}
          <div className="macos-card rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="text-center space-y-1">
              <h3 className="text-base sm:text-lg font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">
                {hp.imageSection.genTitle}
              </h3>
              <p className="text-xs text-[#8E8E93]">
                {hp.imageSection.genSubtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              {popularGenerators.map((gen, gIdx) => (
                <div 
                  key={gIdx} 
                  className="px-4 py-2.5 rounded-xl bg-black/5 dark:bg-white/5 border border-[#E5E5EA] dark:border-[#2C2F36] flex items-center gap-2 hover:border-[#007AFF]/40 transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#007AFF]" />
                  <span className="text-xs font-bold text-[#1D1D1F] dark:text-[#F5F5F7] font-typewriter">
                    {gen.name}
                  </span>
                  <span className="text-[10px] text-[#8E8E93]">
                    ({gen.provider})
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>


      {/* =========================================================================
          7. BUILT FOR EVERYONE (Image 10 Top)
          ========================================================================= */}
      <section className="w-full px-4 sm:px-8 lg:px-12">
        <div className="w-full space-y-12">
          
          <div className="text-center space-y-3">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
              {hp.audienceSection.title}
            </h2>
            <p className="text-base sm:text-lg text-[#6E6E73] dark:text-[#A5A5AD]">
              {hp.audienceSection.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {audienceGroups.map((group, idx) => {
              const Icon = group.icon;
              return (
                <div 
                  key={idx}
                  className="macos-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between hover:translate-y-[-2px] transition-all duration-200 border border-[#E5E5EA] dark:border-[#2C2F36]"
                >
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-2xl bg-blue-500/10 text-[#007AFF] flex items-center justify-center">
                      <Icon className="w-6 h-6" />
                    </div>

                    <div>
                      <h3 className="text-lg font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">
                        {group.title}
                      </h3>
                      <p className="text-xs text-[#6E6E73] dark:text-[#A5A5AD] mt-1.5 leading-relaxed">
                        {group.desc}
                      </p>
                    </div>

                    <div className="text-xs font-bold font-typewriter text-emerald-600 dark:text-emerald-400">
                      {group.stat}
                    </div>

                    <ul className="space-y-2 pt-2 border-t border-[#E5E5EA] dark:border-[#2C2F36] text-xs text-[#6E6E73] dark:text-[#A5A5AD]">
                      {group.bullets.map((b, bIdx) => (
                        <li key={bIdx} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#007AFF]"></span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>


      {/* =========================================================================
          8. DISAGREEMENT IS THE SIGNAL & CONSENSUS VENN (Image 10 Bottom)
          ========================================================================= */}
      <section className="w-full px-4 sm:px-8 lg:px-12">
        <div className="w-full macos-card rounded-3xl p-8 sm:p-14 border border-[#E5E5EA] dark:border-[#2C2F36] shadow-macos-lg">
          
          <div className="max-w-3xl mb-12">
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7] leading-tight">
              {hp.disagreementSection.titlePre} <span className="marker-green text-emerald-600 dark:text-emerald-400">{hp.disagreementSection.titleHighlight}</span> {hp.disagreementSection.titlePost}
            </h2>
            <p className="text-base sm:text-lg text-[#6E6E73] dark:text-[#A5A5AD] mt-4 leading-relaxed">
              {hp.disagreementSection.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* LEFT COLUMN: Aggregation Strategy Table */}
            <div className="lg:col-span-7 overflow-x-auto">
              <div className="rounded-2xl border border-[#E5E5EA] dark:border-[#2C2F36] overflow-hidden">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-black/5 dark:bg-white/5 border-b border-[#E5E5EA] dark:border-[#2C2F36]">
                    <tr>
                      <th className="py-3.5 px-4 sm:px-6 font-bold uppercase tracking-wider text-[#8E8E93] font-typewriter">
                        {hp.disagreementSection.colStrategy}
                      </th>
                      <th className="py-3.5 px-4 sm:px-6 font-bold uppercase tracking-wider text-[#8E8E93] font-typewriter text-right">
                        {hp.disagreementSection.colFpr}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5E5EA] dark:divide-[#2C2F36] font-typewriter">
                    {hp.disagreementSection.rows.map((r, rIdx) => (
                      <tr key={rIdx} className={rIdx === hp.disagreementSection.rows.length - 1 ? 'bg-emerald-500/10 dark:bg-emerald-500/20' : 'hover:bg-black/[0.02] dark:hover:bg-white/[0.02]'}>
                        <td className={`py-4 px-4 sm:px-6 ${rIdx === hp.disagreementSection.rows.length - 1 ? 'font-bold text-emerald-700 dark:text-emerald-300' : 'font-medium text-[#1D1D1F] dark:text-[#F5F5F7]'}`}>
                          {r.label}
                        </td>
                        <td className={`py-4 px-4 sm:px-6 text-right ${rIdx === 0 ? 'font-bold text-red-500' : rIdx === hp.disagreementSection.rows.length - 1 ? 'font-black text-emerald-600 dark:text-emerald-400 text-base' : 'font-bold text-[#1D1D1F] dark:text-[#F5F5F7]'}`}>
                          {r.val}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* RIGHT COLUMN: 4-Ring Multi-Detector Consensus Venn Diagram */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center">
              <div className="relative w-72 h-72 sm:w-80 sm:h-80">
                <svg className="w-full h-full" viewBox="0 0 300 300">
                  {/* Circle 1: Top Left - AIDETECTOR.COM */}
                  <circle cx="115" cy="115" r="75" fill="rgba(52, 199, 89, 0.08)" stroke="#34C759" strokeWidth="1.8" />
                  {/* Circle 2: Top Right - ORIGINALITY */}
                  <circle cx="185" cy="115" r="75" fill="rgba(255, 59, 48, 0.08)" stroke="#FF3B30" strokeWidth="1.8" />
                  {/* Circle 3: Bottom Left - ZEROGPT */}
                  <circle cx="115" cy="185" r="75" fill="rgba(255, 149, 0, 0.08)" stroke="#FF9500" strokeWidth="1.8" />
                  {/* Circle 4: Bottom Right - WINSTON AI */}
                  <circle cx="185" cy="185" r="75" fill="rgba(0, 122, 255, 0.08)" stroke="#007AFF" strokeWidth="1.8" />

                  {/* Labels on Circles */}
                  <text x="50" y="80" fill="#248A5B" fontSize="9" fontWeight="bold" fontFamily="Courier Prime, monospace">AIDETECTOR.COM</text>
                  <text x="195" y="80" fill="#C83B3B" fontSize="9" fontWeight="bold" fontFamily="Courier Prime, monospace">ORIGINALITY</text>
                  <text x="65" y="240" fill="#B66A00" fontSize="9" fontWeight="bold" fontFamily="Courier Prime, monospace">ZEROGPT</text>
                  <text x="195" y="240" fill="#007AFF" fontSize="9" fontWeight="bold" fontFamily="Courier Prime, monospace">WINSTON AI</text>

                  {/* Center Intersection: consensus NO FALSE POSITIVES */}
                  <circle cx="150" cy="150" r="28" fill="#FFFFFF" className="dark:fill-[#1C1F26]" stroke="#1D1D1F" strokeWidth="1.2" strokeDasharray="3,3" />
                  <text x="150" y="146" textAnchor="middle" fill="currentColor" fontSize="8.5" fontWeight="bold" fontFamily="Courier Prime, monospace">consensus</text>
                  <text x="150" y="157" textAnchor="middle" fill="#248A5B" fontSize="7" fontWeight="bold" fontFamily="Courier Prime, monospace">NO FALSE POSITIVES</text>
                </svg>
              </div>

              <span className="text-[11px] font-typewriter text-[#8E8E93] text-center mt-2">
                {hp.disagreementSection.vennCaption}
              </span>
            </div>

          </div>

        </div>
      </section>


      {/* =========================================================================
          9. COMPARISON TABLE: LET'S CHECK VS OTHER TOOLS (Image 6)
          ========================================================================= */}
      <section className="w-full px-4 sm:px-8 lg:px-12">
        <div className="w-full space-y-10">
          
          <div className="text-center space-y-3">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
              {hp.comparisonSection.titlePre} <span className="marker-highlight">{hp.comparisonSection.titleHighlight}</span> {hp.comparisonSection.titlePost}
            </h2>
            <p className="text-sm sm:text-base text-[#6E6E73] dark:text-[#A5A5AD] max-w-2xl mx-auto">
              {hp.comparisonSection.subtitle}
            </p>
          </div>

          {/* 3 Metric Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="macos-card rounded-3xl p-6 sm:p-8 text-center border border-[#E5E5EA] dark:border-[#2C2F36]">
              <div className="text-4xl sm:text-5xl font-black text-emerald-600 dark:text-emerald-400 font-typewriter mb-2">
                ₹0
              </div>
              <p className="text-xs sm:text-sm font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">
                {hp.comparisonSection.card1Sub}
              </p>
            </div>

            <div className="macos-card rounded-3xl p-6 sm:p-8 text-center border border-[#E5E5EA] dark:border-[#2C2F36]">
              <div className="text-4xl sm:text-5xl font-black text-[#007AFF] dark:text-[#69A9FF] font-typewriter mb-2">
                10,000
              </div>
              <p className="text-xs sm:text-sm font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">
                {hp.comparisonSection.card2Sub}
              </p>
            </div>

            <div className="macos-card rounded-3xl p-6 sm:p-8 text-center border border-[#E5E5EA] dark:border-[#2C2F36]">
              <div className="text-4xl sm:text-5xl font-black text-purple-600 dark:text-purple-400 font-typewriter mb-2">
                0-100
              </div>
              <p className="text-xs sm:text-sm font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">
                {hp.comparisonSection.card3Sub}
              </p>
            </div>
          </div>

          {/* Detailed Feature Comparison Table */}
          <div className="macos-card rounded-3xl overflow-hidden border border-[#E5E5EA] dark:border-[#2C2F36] shadow-macos-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-black/5 dark:bg-white/5 border-b border-[#E5E5EA] dark:border-[#2C2F36]">
                  <tr>
                    <th className="py-4 px-6 font-bold uppercase tracking-wider text-[#8E8E93] font-typewriter">
                      {hp.comparisonSection.thWhat}
                    </th>
                    <th className="py-4 px-6 font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 font-typewriter">
                      {hp.comparisonSection.thOurs}
                    </th>
                    <th className="py-4 px-6 font-bold uppercase tracking-wider text-[#8E8E93] font-typewriter">
                      {hp.comparisonSection.thFree}
                    </th>
                    <th className="py-4 px-6 font-bold uppercase tracking-wider text-[#8E8E93] font-typewriter">
                      {hp.comparisonSection.thPaid}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E5EA] dark:divide-[#2C2F36]">
                  {comparisonRows.map((row, idx) => (
                    <tr key={idx} className="hover:bg-black/[0.02] dark:hover:bg-white/[0.02]">
                      <td className="py-4 px-6 font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                        {row.criterion}
                      </td>
                      <td className="py-4 px-6 font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/5 font-typewriter">
                        {row.letsCheck}
                      </td>
                      <td className="py-4 px-6 text-[#6E6E73] dark:text-[#A5A5AD]">
                        {row.freeCheckers}
                      </td>
                      <td className="py-4 px-6 text-[#6E6E73] dark:text-[#A5A5AD]">
                        {row.paidCheckers}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </section>


      {/* =========================================================================
          10. WHAT SETS US APART GRID (Image 7 Bottom)
          ========================================================================= */}
      <section className="w-full px-4 sm:px-8 lg:px-12">
        <div className="w-full space-y-12">
          
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-bold uppercase tracking-wider font-typewriter">
              <span>{hp.apartSection.badge}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
              {hp.apartSection.titlePre} <span className="marker-highlight">{hp.apartSection.titleHighlight}</span>{hp.apartSection.titlePost}
            </h2>
            <p className="text-sm sm:text-base text-[#6E6E73] dark:text-[#A5A5AD] max-w-2xl mx-auto">
              {hp.apartSection.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whatSetsApartFeatures.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div 
                  key={idx}
                  className="macos-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between hover:translate-y-[-2px] transition-all duration-200 border border-[#E5E5EA] dark:border-[#2C2F36]"
                >
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-[#007AFF]/10 text-[#007AFF] flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-[#1D1D1F] dark:text-[#F5F5F7] mb-2">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#6E6E73] dark:text-[#A5A5AD] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>


      {/* =========================================================================
          11. HOW ARE WE VERIFYING? TOOLS & FORENSIC ENGINES WE USE
          ========================================================================= */}
      <section id="tools-engines" className="w-full px-4 sm:px-8 lg:px-12">
        <div className="w-full space-y-12">
          
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-400 text-xs font-bold uppercase tracking-wider font-typewriter">
              <Cpu className="w-3.5 h-3.5" />
              <span>{hp.toolsSection.badge}</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
              {hp.toolsSection.title}
            </h2>
            <p className="text-sm sm:text-base text-[#6E6E73] dark:text-[#A5A5AD]">
              {hp.toolsSection.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {verificationTools.map((tool, idx) => {
              const Icon = tool.icon;
              return (
                <div 
                  key={idx}
                  className="macos-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between hover:translate-y-[-2px] transition-transform duration-200 border border-[#E5E5EA] dark:border-[#2C2F36]"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[11px] font-bold font-typewriter uppercase tracking-wider px-2.5 py-1 rounded-md bg-black/5 dark:bg-white/10 text-[#6E6E73] dark:text-[#A5A5AD]">
                        {tool.tag}
                      </span>
                      <div className="w-10 h-10 rounded-xl bg-[#007AFF]/10 text-[#007AFF] flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-[#1D1D1F] dark:text-[#F5F5F7] mb-1">
                      {tool.name}
                    </h3>
                    <p className="text-xs font-semibold text-[#007AFF] mb-3 font-typewriter">
                      {tool.purpose}
                    </p>
                    <p className="text-xs sm:text-sm text-[#6E6E73] dark:text-[#A5A5AD] leading-relaxed">
                      {tool.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>


      {/* =========================================================================
          12. CITIZEN TIP-OFF DESK CALLOUT
          ========================================================================= */}
      <section className="w-full px-4 sm:px-8 lg:px-12">
        <div className="w-full macos-card rounded-3xl p-8 sm:p-12 bg-gradient-to-r from-emerald-500/10 via-transparent to-blue-500/10 border border-emerald-500/20 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#34C759]/20 text-[#248A5B] flex items-center justify-center shrink-0 mt-1">
              <HeartHandshake className="w-7 h-7" />
            </div>
            <div>
              <span className="text-xs font-bold font-typewriter uppercase tracking-wider text-[#248A5B] block">{hp.tipOffSection.badge}</span>
              <h3 className="text-xl sm:text-2xl font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">
                {hp.tipOffSection.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#6E6E73] dark:text-[#A5A5AD] mt-1 max-w-2xl leading-relaxed">
                {hp.tipOffSection.desc}
              </p>
            </div>
          </div>
          <Link
            to="/contribute"
            className="px-7 py-3.5 rounded-xl bg-[#248A5B] hover:bg-[#1E724B] text-white text-xs sm:text-sm font-bold shadow-md transition-all shrink-0 flex items-center gap-2 font-typewriter"
          >
            <span>{hp.tipOffSection.btn}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>


      {/* =========================================================================
          13. FREQUENTLY ASKED QUESTIONS
          ========================================================================= */}
      <section id="faq" className="w-full px-4 sm:px-8 lg:px-12">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/5 dark:bg-white/10 text-xs font-semibold mb-3 font-typewriter">
            <HelpCircle className="w-3.5 h-3.5 text-blue-500" />
            <span>{hp.faqSection.badge}</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
            {t('faq')}
          </h2>
          <p className="mt-2 text-sm text-[#6E6E73] dark:text-[#A5A5AD]">
            {hp.faqSection.subtitle}
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = activeFaq === index;
            return (
              <div 
                key={index}
                className="macos-card rounded-2xl overflow-hidden transition-all duration-200"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(index)}
                  className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 font-semibold text-sm sm:text-base text-[#1D1D1F] dark:text-[#F5F5F7] hover:bg-black/[0.02] dark:hover:bg-white/[0.02] transition-colors"
                >
                  <span>{faq.q}</span>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-[#007AFF] shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-[#8E8E93] shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 text-xs sm:text-sm text-[#6E6E73] dark:text-[#A5A5AD] leading-relaxed border-t border-[#E5E5EA] dark:border-[#2C2F36] pt-4 animate-in fade-in duration-150">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
};
