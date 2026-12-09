import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { History, Search, Filter, Trash2, ExternalLink, ArrowRight, ShieldCheck, CheckCircle2, XCircle, AlertTriangle, Lock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { apiUrl } from '../utils/api';
import { HistorySkeleton } from '../components/SkeletonLoader';

export const HistoryPage = () => {
  const navigate = useNavigate();
  const { isAuthenticated, token } = useAuth();

  const [items, setItems] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedVerdict, setSelectedVerdict] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      if (!isAuthenticated || !token) {
        setItems([]);
        setLoading(false);
        return;
      }

      setLoading(true);
      try {
        const res = await fetch(apiUrl('/api/analysis/history'), {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (res.ok) {
          const data = await res.json();
          setItems(data.data || []);
        } else {
          setItems([]);
        }
      } catch (e) {
        console.warn('Failed to load user history:', e);
        setItems([]);
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, [isAuthenticated, token]);

  const handleDelete = async (id, e) => {
    e.stopPropagation();
    if (!window.confirm('Are you sure you want to delete this verification record?')) return;
    
    setItems(prev => prev.filter(item => item._id !== id));
    if (token) {
      try {
        await fetch(apiUrl(`/api/analysis/${id}`), {
          method: 'DELETE',
          headers: { Authorization: `Bearer ${token}` }
        });
      } catch (err) {
        console.error(err);
      }
    }
  };

  const filteredItems = items.filter(item => {
    const matchesSearch = (item.originalInput || '').toLowerCase().includes(searchTerm.toLowerCase());
    const matchesVerdict = selectedVerdict === 'all' || (item.factualVerdict || '').toLowerCase() === selectedVerdict.toLowerCase();
    return matchesSearch && matchesVerdict;
  });

  if (!isAuthenticated) {
    return (
      <div className="w-full px-4 sm:px-8 lg:px-12 py-16">
        <div className="macos-card rounded-3xl p-10 text-center space-y-5 max-w-xl mx-auto">
          <div className="w-14 h-14 rounded-2xl bg-[#E0F2FE] text-[#0284C7] border border-[#93C5FD] flex items-center justify-center mx-auto">
            <Lock className="w-7 h-7" />
          </div>
          <h1 className="text-2xl font-bold text-[#0F172A] dark:text-[#F1F5F9] font-typewriter">
            Sign In to View Your Search History
          </h1>
          <p className="text-sm text-[#475569] dark:text-[#94A3B8]">
            Personal verification history is private to your account. Please sign in or create an account to view and manage your own searches.
          </p>
          <div className="flex items-center justify-center gap-3 pt-2">
            <Link
              to="/login"
              className="px-6 py-2.5 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white text-xs font-bold font-typewriter shadow-sm transition-all"
            >
              Sign In
            </Link>
            <Link
              to="/register"
              className="px-6 py-2.5 rounded-xl bg-white dark:bg-[#131D33] border border-[#93C5FD] dark:border-[#1E3A5F] text-[#0369A1] dark:text-[#7DD3FC] text-xs font-bold font-typewriter hover:bg-[#E0F2FE] transition-all"
            >
              Create Account
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full px-4 sm:px-8 lg:px-12 py-8 space-y-6">
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E5E5EA] dark:border-[#2C2F36]">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7] flex items-center gap-2">
            <History className="w-7 h-7 text-[#007AFF]" />
            <span>Verification History</span>
          </h1>
          <p className="text-xs sm:text-sm text-[#6E6E73] dark:text-[#A5A5AD] mt-1">
            Search and review previous claims, citations, and media forensics reports.
          </p>
        </div>

        {!isAuthenticated && (
          <span className="px-3 py-1.5 rounded-xl bg-amber-500/10 text-amber-700 dark:text-amber-400 text-xs font-semibold">
            Viewing Session History (Guest Mode)
          </span>
        )}
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center gap-3">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-[#8E8E93] absolute left-3.5 top-3" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search previous investigations by keyword..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl text-xs sm:text-sm bg-white dark:bg-[#1C1F26] border border-[#E5E5EA] dark:border-[#2C2F36] focus:border-[#007AFF] outline-none"
          />
        </div>

        <select
          value={selectedVerdict}
          onChange={(e) => setSelectedVerdict(e.target.value)}
          className="w-full sm:w-auto px-3.5 py-2.5 rounded-xl text-xs sm:text-sm bg-white dark:bg-[#1C1F26] border border-[#E5E5EA] dark:border-[#2C2F36] focus:border-[#007AFF] outline-none"
        >
          <option value="all">All Verdicts</option>
          <option value="supported">Supported (True)</option>
          <option value="contradicted">Contradicted (False)</option>
          <option value="misleading">Misleading Context</option>
          <option value="unverified">Unverified</option>
        </select>
      </div>

      {/* List */}
      <div className="space-y-3">
        {loading ? (
          <HistorySkeleton />
        ) : filteredItems.length === 0 ? (
          <div className="macos-card rounded-2xl p-12 text-center text-[#8E8E93]">
            <p className="text-sm">No analysis history matches your query.</p>
          </div>
        ) : (
          filteredItems.map((item) => (
            <div
              key={item._id}
              onClick={() => navigate(`/results/${item._id}`)}
              className="macos-card rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-[#007AFF]/40 cursor-pointer transition-all duration-150"
            >
              <div className="space-y-1.5 flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-black/5 dark:bg-white/10 text-[#6E6E73] dark:text-[#A5A5AD]">
                    {item.inputType}
                  </span>
                  <span className="text-xs text-[#8E8E93]">
                    {new Date(item.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-sm font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] truncate">
                  "{item.originalInput}"
                </p>
                <div className="flex items-center gap-2 text-xs text-[#8E8E93]">
                  <span>Media: {item.authenticityVerdict}</span>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                <span className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                  item.factualVerdict === 'Supported' ? 'bg-[#248A5B]/15 text-[#248A5B]' :
                  item.factualVerdict === 'Contradicted' ? 'bg-[#C83B3B]/15 text-[#C83B3B]' :
                  'bg-amber-500/15 text-amber-700 dark:text-amber-400'
                }`}>
                  {item.factualVerdict}
                </span>

                <button
                  onClick={(e) => handleDelete(item._id, e)}
                  className="p-2 rounded-lg text-[#8E8E93] hover:text-[#C83B3B] hover:bg-red-500/10 transition-colors"
                  title="Delete record"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

    </div>
  );
};
