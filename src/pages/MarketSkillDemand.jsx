import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  Cpu, 
  Layers, 
  Database, 
  Cloud, 
  BrainCircuit, 
  Users, 
  Sparkles, 
  ArrowUpRight, 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  Target, 
  BookOpen,
  Filter,
  BarChart2,
  RefreshCw,
  Search
} from 'lucide-react';
import { marketSkillApi } from '../services/api';
import { useToast } from '../context/ToastContext';

export default function MarketSkillDemand() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [marketData, setMarketData] = useState(null);
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const { addToast } = useToast();

  useEffect(() => {
    fetchMarketSkills();
  }, []);

  const fetchMarketSkills = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await marketSkillApi.getMarketSkillDemand();
      
      // Defensively extract data whether res is directly payload or wrapped in axios .data
      const payload = res?.marketSkillCategories ? res : (res?.data?.marketSkillCategories ? res.data : null);

      if (payload && payload.marketSkillCategories) {
        setMarketData(payload);
      } else {
        throw new Error(res?.message || 'Invalid response from market intelligence service');
      }
    } catch (err) {
      console.error('Error fetching market skill demand:', err);
      setError('Unable to load market intelligence. Please verify the backend service.');
      addToast({
        title: 'Market Intelligence Error',
        message: 'Unable to load market skill demand data. Please check connection.',
        type: 'error'
      });
    } finally {
      setLoading(false);
    }
  };

  const categories = [
    { id: 'all', label: 'All Domains', icon: Layers },
    { id: 'languages', label: 'Languages', icon: Cpu },
    { id: 'frameworks', label: 'Frameworks', icon: Layers },
    { id: 'databases', label: 'Databases', icon: Database },
    { id: 'cloudDevOps', label: 'Cloud & DevOps', icon: Cloud },
    { id: 'aiAndData', label: 'AI & Architecture', icon: BrainCircuit },
    { id: 'softSkills', label: 'Soft Skills', icon: Users },
  ];

  const getFilteredSkills = () => {
    if (!marketData || !marketData.marketSkillCategories) return [];
    
    let all = [];
    const catMap = marketData.marketSkillCategories;
    
    if (activeCategory === 'all') {
      Object.keys(catMap).forEach(k => {
        all = [...all, ...catMap[k]];
      });
    } else if (catMap[activeCategory]) {
      all = [...catMap[activeCategory]];
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      all = all.filter(s => s.name.toLowerCase().includes(q) || s.category?.toLowerCase().includes(q));
    }

    return all;
  };

  const getPriorityBadgeClass = (priority) => {
    switch (priority) {
      case 'HIGH':
        return 'bg-red-500/10 text-red-500 border-red-500/30';
      case 'MEDIUM':
        return 'bg-amber-500/10 text-amber-500 border-amber-500/30';
      default:
        return 'bg-blue-500/10 text-blue-500 border-blue-500/30';
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-900/40 via-indigo-900/30 to-purple-900/40 border border-blue-500/20 rounded-2xl p-6 lg:p-8 backdrop-blur-sm relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-500/40 text-blue-300 text-xs font-semibold mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              Real-Time Industry Intelligence
            </div>
            <h1 className="text-3xl font-bold text-white tracking-tight">Market Skill Demand</h1>
            <p className="text-slate-300 text-sm md:text-base max-w-2xl mt-2">
              Analyzed from over <strong>1,200+</strong> active job postings across top tech employers. Discover market-critical competencies, trending frameworks, and prioritized learning roadmaps.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="bg-slate-800/80 border border-slate-700/60 rounded-xl px-4 py-3 text-center min-w-[120px]">
              <span className="text-xs text-slate-400 block font-medium">JDs Scanned</span>
              <span className="text-2xl font-bold text-white">{marketData?.totalAnalyzedJDs || '1,200+'}</span>
            </div>
            <div className="bg-slate-800/80 border border-slate-700/60 rounded-xl px-4 py-3 text-center min-w-[120px]">
              <span className="text-xs text-slate-400 block font-medium">Market Pulse</span>
              <span className="text-2xl font-bold text-emerald-400">Active</span>
            </div>
          </div>
        </div>
      </div>

      {/* Error state */}
      {error && !loading && (
        <div className="bg-rose-500/10 border border-rose-500/30 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <AlertCircle className="w-6 h-6 text-rose-400 shrink-0" />
            <div>
              <h3 className="font-bold text-white text-sm">Unable to load market intelligence</h3>
              <p className="text-xs text-rose-300/80 mt-0.5">{error}</p>
            </div>
          </div>
          <button
            onClick={fetchMarketSkills}
            className="flex items-center gap-1.5 px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white rounded-xl text-xs font-semibold shadow-md transition-all shrink-0"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Retry Connection</span>
          </button>
        </div>
      )}

      {/* Recommended Skills to Learn Next */}
      {marketData?.personalizedRecommendations && marketData.personalizedRecommendations.length > 0 && (
        <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-indigo-500/20 text-indigo-400">
                <Target className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-white">Skills to Learn Next (Personalized Gap Engine)</h2>
                <p className="text-xs text-slate-400">High-leverage skills missing from your profile with immediate callback ROI</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {marketData.personalizedRecommendations.map((rec, idx) => (
              <div 
                key={idx} 
                className="bg-slate-800/50 border border-slate-700/60 hover:border-indigo-500/50 rounded-xl p-5 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-semibold text-white group-hover:text-indigo-300 transition-colors">
                      {rec.name}
                    </h3>
                    <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${getPriorityBadgeClass(rec.priority)}`}>
                      {rec.priority} PRIORITY
                    </span>
                  </div>
                  <span className="text-xs text-slate-400 block mb-3">{rec.category}</span>
                  <p className="text-xs text-slate-300 leading-relaxed mb-4 bg-slate-900/60 p-3 rounded-lg border border-slate-800">
                    {rec.rationale}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-700/50 flex items-center justify-between text-xs">
                  <span className="text-slate-400 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-slate-500" />
                    Est: {rec.estimatedTimeToMaster}
                  </span>
                  <span className="font-semibold text-indigo-400 flex items-center gap-1">
                    {rec.marketDemandPercentage}% in JDs
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Main Market Skills Explorer */}
      <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-blue-500/20 text-blue-400">
              <BarChart2 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">Market Skill Demand Breakdown</h2>
              <p className="text-xs text-slate-400">Frequency distribution across top software & tech roles</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="text"
                placeholder="Search skill (e.g. AWS, Python)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-slate-800 border border-slate-700 rounded-lg pl-8 pr-3 py-1.5 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 w-56"
              />
            </div>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 pb-4 mb-6 border-b border-slate-800">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                    : 'bg-slate-800/80 text-slate-400 hover:text-slate-200 hover:bg-slate-800 border border-slate-700/50'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        {loading ? (
          <div className="py-16 text-center text-slate-400 text-sm">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-500 mb-3"></div>
            <p>Aggregating live market skill demand...</p>
          </div>
        ) : getFilteredSkills().length === 0 ? (
          <div className="py-12 text-center text-slate-400 text-sm bg-slate-800/30 rounded-xl border border-slate-800">
            No skills found matching "{searchQuery}".
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {getFilteredSkills().map((skill, index) => (
              <div 
                key={index}
                className="bg-slate-800/40 border border-slate-700/50 hover:border-slate-600 rounded-xl p-4.5 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-white text-sm">{skill.name}</span>
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      {skill.trend}
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-400 block mb-3">{skill.category}</span>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs text-slate-300 mb-1.5">
                    <span className="text-slate-400">Market Presence</span>
                    <span className="font-bold text-blue-400">{skill.percentage}%</span>
                  </div>
                  <div className="w-full bg-slate-700/50 rounded-full h-2 overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-500 ${
                        skill.percentage >= 65 
                          ? 'bg-gradient-to-r from-blue-500 to-indigo-500' 
                          : skill.percentage >= 45 
                          ? 'bg-gradient-to-r from-teal-500 to-emerald-500' 
                          : 'bg-gradient-to-r from-slate-500 to-slate-400'
                      }`}
                      style={{ width: `${skill.percentage}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between mt-2.5 text-[11px] text-slate-400">
                    <span>Demand: <strong className="text-slate-300">{skill.demandLevel}</strong></span>
                    <span className="text-indigo-300">Top 100 Co. Target</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
