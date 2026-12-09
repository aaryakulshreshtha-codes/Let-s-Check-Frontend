import React, { useState } from 'react';
import { 
  BarChart3, 
  Activity, 
  Users, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Database, 
  Cpu, 
  Globe2,
  HeartHandshake,
  ShieldCheck,
  Mail,
  Phone
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const AdminDashboard = () => {
  const { user } = useAuth();
  
  const [stats, setStats] = useState({
    adminName: 'Aarya',
    adminEmail: 'aarya@gmail.com',
    totalAnalyses: 14280,
    contradictedCount: 8940,
    supportedCount: 3120,
    misleadingCount: 2220,
    aiIndicatorsCount: 1845,
    pendingContributions: 4,
    dbStatus: 'Connected (MongoDB Atlas)',
    factCheckApiStatus: 'Online (200 OK)',
    geminiApiStatus: 'Configured / Ready',
    ffmpegStatus: 'Installed & Verified'
  });

  const [contributions, setContributions] = useState([
    {
      id: 'LC-TIP-491028',
      submitter: 'Sunil Kumar',
      phone: '+91 9821038472',
      email: 'sunil.k@gmail.com',
      platform: 'WhatsApp',
      category: 'Fake Government Scheme',
      rumor: 'WhatsApp audio message claiming free solar pumps are being distributed directly through a third-party APK file link.',
      status: 'Pending Review',
      time: '12 mins ago'
    },
    {
      id: 'LC-TIP-490812',
      submitter: 'Anonymous Citizen',
      phone: 'Not provided',
      email: 'citizen@gmail.com',
      platform: 'YouTube',
      category: 'Deepfake Audio / Video',
      rumor: 'Viral YouTube short depicting a minister announcing early bank holidays and branch closures across Punjab.',
      status: 'In Investigation',
      time: '1 hour ago'
    }
  ]);

  return (
    <div className="w-full px-4 sm:px-8 lg:px-12 py-8 space-y-8">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E5E5EA] dark:border-[#2C2F36]">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
              Let's Check Operations Console
            </h1>
            <span className="px-2.5 py-0.5 rounded-md bg-purple-500/15 text-purple-700 dark:text-purple-300 text-xs font-bold">
              Admin: {stats.adminName}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[#6E6E73] dark:text-[#A5A5AD] mt-1 flex items-center gap-3">
            <span>Primary Contact: <strong className="text-[#007AFF]">{stats.adminEmail}</strong></span>
            <span>•</span>
            <span>Jurisdiction: India (+91)</span>
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-xl bg-[#248A5B]/10 text-[#248A5B] text-xs font-semibold flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5" />
            Engines Online & Healthy
          </span>
        </div>
      </div>

      {/* Analytics KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="macos-card rounded-2xl p-5 space-y-1">
          <span className="text-xs font-medium text-[#8E8E93]">Total Investigated</span>
          <p className="text-2xl font-black text-[#1D1D1F] dark:text-[#F5F5F7]">{stats.totalAnalyses.toLocaleString()}</p>
          <span className="text-[11px] text-[#248A5B] font-semibold">↑ 18% this month</span>
        </div>

        <div className="macos-card rounded-2xl p-5 space-y-1">
          <span className="text-xs font-medium text-[#8E8E93]">Debunked Rumors</span>
          <p className="text-2xl font-black text-[#C83B3B]">{stats.contradictedCount.toLocaleString()}</p>
          <span className="text-[11px] text-[#8E8E93]">62.6% of user forwards</span>
        </div>

        <div className="macos-card rounded-2xl p-5 space-y-1">
          <span className="text-xs font-medium text-[#8E8E93]">Verified Truth</span>
          <p className="text-2xl font-black text-[#248A5B]">{stats.supportedCount.toLocaleString()}</p>
          <span className="text-[11px] text-[#8E8E93]">21.8% backed by official docs</span>
        </div>

        <div className="macos-card rounded-2xl p-5 space-y-1">
          <span className="text-xs font-medium text-[#8E8E93]">Pending Citizen Tips</span>
          <p className="text-2xl font-black text-amber-500">{stats.pendingContributions}</p>
          <span className="text-[11px] text-[#8E8E93]">Community queue</span>
        </div>
      </div>

      {/* Citizen Rumor Contribution Queue */}
      <div className="macos-card rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-black/5 dark:border-white/5">
          <div className="flex items-center gap-2">
            <HeartHandshake className="w-5 h-5 text-[#248A5B]" />
            <h3 className="text-base font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">
              Citizen Rumor & Tip-Off Moderation Queue
            </h3>
          </div>
          <span className="text-xs text-[#8E8E93]">Admin View</span>
        </div>

        <div className="space-y-3">
          {contributions.map((item) => (
            <div 
              key={item.id}
              className="p-4 rounded-xl bg-[#F7F8FA] dark:bg-[#111318] border border-[#E5E5EA] dark:border-[#2C2F36] space-y-2"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-[#007AFF]">{item.id}</span>
                  <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-amber-500/10 text-amber-700 dark:text-amber-300">
                    {item.category}
                  </span>
                  <span className="text-xs text-[#8E8E93]">via {item.platform}</span>
                </div>
                <span className="text-xs text-[#8E8E93]">{item.time}</span>
              </div>

              <p className="text-xs sm:text-sm text-[#1D1D1F] dark:text-[#F5F5F7] font-medium">
                "{item.rumor}"
              </p>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-black/5 dark:border-white/5 text-[11px] text-[#8E8E93]">
                <div className="flex items-center gap-3">
                  <span>Submitter: <strong>{item.submitter}</strong></span>
                  <span>Phone: <strong className="font-mono">{item.phone}</strong></span>
                  <span>Email: <strong>{item.email}</strong></span>
                </div>
                <div className="flex items-center gap-2">
                  <button className="px-3 py-1 rounded-lg bg-[#007AFF] text-white text-xs font-semibold hover:bg-[#0062CC]">
                    Start Evidence Check
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Subsystem Health Grid */}
      <div className="space-y-4">
        <h3 className="text-base font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">
          Verification Engines & Subsystems
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="macos-card rounded-2xl p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Database className="w-5 h-5 text-blue-500" />
              <div>
                <p className="text-xs font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">Database Cluster</p>
                <p className="text-[11px] text-[#8E8E93]">{stats.dbStatus}</p>
              </div>
            </div>
            <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></div>
          </div>

          <div className="macos-card rounded-2xl p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Globe2 className="w-5 h-5 text-green-500" />
              <div>
                <p className="text-xs font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">PIB & Fact Check API</p>
                <p className="text-[11px] text-[#8E8E93]">{stats.factCheckApiStatus}</p>
              </div>
            </div>
            <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></div>
          </div>

          <div className="macos-card rounded-2xl p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Cpu className="w-5 h-5 text-purple-500" />
              <div>
                <p className="text-xs font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">Gemini Semantic Model</p>
                <p className="text-[11px] text-[#8E8E93]">{stats.geminiApiStatus}</p>
              </div>
            </div>
            <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></div>
          </div>

          <div className="macos-card rounded-2xl p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Activity className="w-5 h-5 text-amber-500" />
              <div>
                <p className="text-xs font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">FFmpeg Media Worker</p>
                <p className="text-[11px] text-[#8E8E93]">{stats.ffmpegStatus}</p>
              </div>
            </div>
            <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></div>
          </div>
        </div>
      </div>

    </div>
  );
};
