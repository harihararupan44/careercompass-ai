import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate, useOutletContext } from 'react-router-dom';
import {
  Layers,
  Calendar,
  Award,
  XCircle,
  TrendingUp,
  Sparkles,
  ArrowRight,
  Clock,
  Briefcase,
  Bot,
  FileCheck,
  CheckCircle2,
  AlertCircle,
  UserCheck,
  BookOpen,
  Users,
  Send,
  Plus,
  ArrowUpRight,
  FileText,
  ChevronRight,
  Target,
  Loader2,
  Building2,
  BrainCircuit,
  Trophy,
  Flame
} from 'lucide-react';
import StatCard from '../components/common/StatCard';
import FitScore from '../components/common/FitScore';
import StatusBadge from '../components/common/StatusBadge';
import Card from '../components/common/Card';
import ProgressBar from '../components/common/ProgressBar';
import SkillBadge from '../components/common/SkillBadge';
import RequestGuidanceModal from '../components/people/RequestGuidanceModal';
import ReadinessRadar from '../components/analytics/ReadinessRadar';
import { useApplications } from '../context/ApplicationContext';
import { useAuth } from '../context/AuthContext';
import { useGuidance } from '../context/GuidanceContext';
import { dashboardApi, peopleApi, interviewExperienceApi, marketSkillApi } from '../services/api';
import { formatDate } from '../utils/formatters';

export default function Dashboard() {
  const { stats, applications, setStatusFilter } = useApplications();
  const { user, isAuthenticated } = useAuth();
  const { sendGuidanceRequest } = useGuidance();
  const navigate = useNavigate();
  const { onOpenAddModal } = useOutletContext() || {};

  const [selectedPersonForGuidance, setSelectedPersonForGuidance] = useState(null);
  const [isGuidanceModalOpen, setIsGuidanceModalOpen] = useState(false);
  const [showRadarChart, setShowRadarChart] = useState(false);

  const [dashboardSummary, setDashboardSummary] = useState(null);
  const [recentActivities, setRecentActivities] = useState([]);
  const [recommendedPeople, setRecommendedPeople] = useState([]);
  const [recommendedExperiences, setRecommendedExperiences] = useState([]);
  const [marketSkillsPreview, setMarketSkillsPreview] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // Fetch live Dashboard summary & recommendations
  const fetchDashboardData = useCallback(async () => {
    if (!isAuthenticated) return;
    try {
      setIsLoading(true);
      const [summaryRes, actRes, peopleRes, expRes, skillRes] = await Promise.allSettled([
        dashboardApi.getSummary(),
        dashboardApi.getActivity({ limit: 8 }),
        peopleApi.getPeople({ limit: 3 }),
        interviewExperienceApi.getExperiences({ limit: 3 }),
        marketSkillApi.getMarketSkillDemand()
      ]);

      if (summaryRes.status === 'fulfilled' && summaryRes.value?.success) {
        setDashboardSummary(summaryRes.value.data);
      }
      if (actRes.status === 'fulfilled' && actRes.value?.success) {
        setRecentActivities(actRes.value.data || []);
      }
      if (peopleRes.status === 'fulfilled' && peopleRes.value?.success) {
        const pList = Array.isArray(peopleRes.value.data) ? peopleRes.value.data : (Array.isArray(peopleRes.value.people) ? peopleRes.value.people : []);
        setRecommendedPeople(pList.slice(0, 3));
      }
      if (expRes.status === 'fulfilled' && expRes.value?.success && Array.isArray(expRes.value.data)) {
        setRecommendedExperiences(expRes.value.data.slice(0, 3));
      }
      if (skillRes.status === 'fulfilled' && (skillRes.value?.success || skillRes.value?.data?.success)) {
        const val = skillRes.value;
        const recs = val?.personalizedRecommendations || (val?.data?.personalizedRecommendations ? val.data.personalizedRecommendations : []);
        setMarketSkillsPreview(recs.slice(0, 3));
      }
    } catch (err) {
      console.warn('Could not load dashboard data from backend:', err.message);
    } finally {
      setIsLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  const upcomingInterviews = applications
    .filter((a) => a.status === 'Interview' || a.status === 'Technical Interview' || a.interviewDate)
    .slice(0, 3);

  const readinessScore = dashboardSummary?.careerReadinessScore ?? dashboardSummary?.readiness ?? (applications.length > 0 ? 82 : 45);
  const profilePercent = dashboardSummary?.profileCompletion ?? 85;

  const appCounts = dashboardSummary?.applications || {};
  const pipelineStages = [
    { key: 'Saved', label: 'Saved', count: applications.filter(a => a.status === 'Saved').length },
    { key: 'Applied', label: 'Applied', count: applications.filter(a => a.status === 'Applied').length },
    { key: 'Screening', label: 'Screening', count: applications.filter(a => a.status === 'Screening' || a.status === 'Assessment').length },
    { key: 'Technical Interview', label: 'Tech Round', count: applications.filter(a => a.status === 'Technical Interview' || a.status === 'Interview').length },
    { key: 'Offer', label: 'Offer', count: applications.filter(a => a.status === 'Offer').length },
    { key: 'Rejected', label: 'Rejected', count: applications.filter(a => a.status === 'Rejected').length },
  ];

  const totalAppCount = applications.length;
  const interviewCount = applications.filter(a => a.status === 'Technical Interview' || a.status === 'Interview').length;
  const offerCount = applications.filter(a => a.status === 'Offer').length;
  const rejectionCount = applications.filter(a => a.status === 'Rejected').length;
  const avgFit = 86;

  const handleStageClick = (stageKey) => {
    setStatusFilter(stageKey);
    navigate('/applications');
  };

  const handleOpenGuidance = (person) => {
    setSelectedPersonForGuidance(person);
    setIsGuidanceModalOpen(true);
  };

  const handleGuidanceSubmit = (newRequestData) => {
    const personId = selectedPersonForGuidance?._id || selectedPersonForGuidance?.id || (selectedPersonForGuidance?.user?._id || selectedPersonForGuidance?.user);
    sendGuidanceRequest({
      mentorId: personId,
      mentorName: selectedPersonForGuidance?.name || selectedPersonForGuidance?.user?.name,
      mentorRole: selectedPersonForGuidance?.role || selectedPersonForGuidance?.headline || selectedPersonForGuidance?.targetRole,
      mentorCompany: selectedPersonForGuidance?.company || selectedPersonForGuidance?.currentCompany,
      mentorAvatar: selectedPersonForGuidance?.avatar,
      targetCompany: newRequestData.targetCompany || selectedPersonForGuidance?.company,
      targetRole: newRequestData.targetRole || selectedPersonForGuidance?.role,
      topics: newRequestData.topics,
      message: newRequestData.message
    });
  };

  return (
    <div className="space-y-6 pb-12 animate-fadeIn">
      {/* 1. HERO BANNER */}
      <div className="p-6 sm:p-8 bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 rounded-3xl border border-blue-500/20 shadow-xl relative overflow-hidden">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-500/40 text-blue-300 text-xs font-semibold mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              CareerCompass AI Intelligence Dashboard
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Welcome back, {user?.name?.split(' ')[0] || 'Engineer'} 👋
            </h1>
            <p className="text-xs sm:text-sm text-slate-300">
              Your career pipeline is active. You have <strong>{totalAppCount}</strong> applications tracked and <strong>+{offerCount}</strong> confirmed offer!
            </p>

            <div className="pt-2 flex items-center gap-3">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-300">
                <Target className="w-3.5 h-3.5 text-blue-400" />
                <span>Career Readiness:</span>
                <span className="font-bold text-blue-400">{readinessScore}/100</span>
              </div>
              <div className="w-36 bg-slate-800 h-2 rounded-full overflow-hidden border border-slate-700">
                <div 
                  className="bg-gradient-to-r from-blue-500 to-indigo-500 h-full rounded-full transition-all duration-500" 
                  style={{ width: `${Math.min(100, Math.max(10, readinessScore))}%` }} 
                />
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              onClick={() => onOpenAddModal?.('Applied')}
              className="flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 active:scale-98 rounded-xl shadow-lg shadow-blue-600/30 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Track Application</span>
            </button>
            <button
              onClick={() => navigate('/jd-analyzer')}
              className="flex items-center gap-1.5 px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-slate-200 bg-slate-800/90 hover:bg-slate-700 border border-slate-700 rounded-xl transition-all"
            >
              <Bot className="w-4 h-4 text-indigo-400" />
              <span>Analyze JD & Match</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. STATS OVERVIEW */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <StatCard
          title="Applications"
          value={totalAppCount}
          subtitle="Pipeline active"
          icon={Layers}
          color="indigo"
          onClick={() => navigate('/applications')}
        />
        <StatCard
          title="Tech Rounds"
          value={interviewCount}
          subtitle="Active interviews"
          icon={Calendar}
          color="amber"
          onClick={() => navigate('/applications')}
        />
        <StatCard
          title="Offers"
          value={offerCount}
          subtitle="Confirmed offers"
          icon={Award}
          color="emerald"
          onClick={() => navigate('/applications')}
        />
        <StatCard
          title="Rejections"
          value={rejectionCount}
          subtitle="Analyzed"
          icon={XCircle}
          color="rose"
          onClick={() => navigate('/applications')}
        />
        <StatCard
          title="Avg Match"
          value={`${avgFit}%`}
          subtitle="Skill overlap"
          icon={TrendingUp}
          color="blue"
          onClick={() => navigate('/jd-analyzer')}
        />
        <StatCard
          title="Readiness"
          value={`${readinessScore}/100`}
          subtitle="Mock diagnostic"
          icon={Sparkles}
          color="purple"
          onClick={() => navigate('/mock-interview')}
        />
      </div>

      {/* 3. YOUR NEXT BEST ACTION & HIGH LEVERAGE SKILLS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Next Best Action Card (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Flame className="w-5 h-5 text-amber-400" />
                <h3 className="font-bold text-white text-base">Your Next Best Actions</h3>
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2 py-0.5 rounded-full">
                AI Recommendation
              </span>
            </div>

            <div className="space-y-3">
              <div 
                onClick={() => navigate('/company-prep')}
                className="p-3.5 rounded-xl bg-slate-800/40 border border-slate-700/60 hover:border-indigo-500/60 cursor-pointer transition-all flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-indigo-500/20 text-indigo-400">
                    <Building2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white text-xs sm:text-sm group-hover:text-indigo-300">
                      Study Target Playbook for Google / Amazon
                    </h4>
                    <p className="text-[11px] text-slate-400">Master Round 2 Distributed System Design rubrics</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-indigo-400 group-hover:translate-x-0.5 transition-all" />
              </div>

              <div 
                onClick={() => navigate('/mock-interview')}
                className="p-3.5 rounded-xl bg-slate-800/40 border border-slate-700/60 hover:border-blue-500/60 cursor-pointer transition-all flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-blue-500/20 text-blue-400">
                    <Bot className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white text-xs sm:text-sm group-hover:text-blue-300">
                      Launch Mock Interview (+16% Improvement Velocity)
                    </h4>
                    <p className="text-[11px] text-slate-400">Practice speech recognition & solve system trade-off questions</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-blue-400 group-hover:translate-x-0.5 transition-all" />
              </div>
            </div>
          </div>

          {/* 6-Stage Pipeline Funnel */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-white text-sm">6-Stage Application Funnel</h3>
              <button onClick={() => navigate('/applications')} className="text-xs text-blue-400 hover:underline">
                View Tracker ({totalAppCount}) →
              </button>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {pipelineStages.map((stage) => (
                <div
                  key={stage.key}
                  onClick={() => handleStageClick(stage.key)}
                  className="p-3 bg-slate-800/50 hover:bg-slate-800 border border-slate-700/60 rounded-xl text-center cursor-pointer transition-all group"
                >
                  <span className="text-[10px] text-slate-400 block truncate">{stage.label}</span>
                  <span className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors">
                    {stage.count}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Market Skill Gaps & Readiness (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <BrainCircuit className="w-5 h-5 text-indigo-400" />
                <h3 className="font-bold text-white text-sm">Skills to Learn Next</h3>
              </div>
              <button onClick={() => navigate('/market-skills')} className="text-xs text-indigo-400 hover:underline">
                Explore All →
              </button>
            </div>

            <div className="space-y-2.5">
              {(marketSkillsPreview.length > 0 ? marketSkillsPreview : [
                { name: 'System Design & Scalability', priority: 'HIGH', marketDemandPercentage: 74 },
                { name: 'AWS & Cloud Architecture', priority: 'HIGH', marketDemandPercentage: 66 },
                { name: 'Docker & Kubernetes', priority: 'HIGH', marketDemandPercentage: 61 }
              ]).map((skill, idx) => (
                <div key={idx} className="p-3 bg-slate-800/40 border border-slate-700/50 rounded-xl flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold text-white text-xs">{skill.name}</h4>
                    <span className="text-[10px] text-slate-400">{skill.marketDemandPercentage}% in industry JDs</span>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-red-500/10 text-red-400 border border-red-500/20">
                    {skill.priority || 'HIGH'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Hired Journeys Teaser Card */}
          <div className="bg-gradient-to-r from-emerald-950/40 to-teal-950/40 border border-emerald-500/20 rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-2 text-emerald-400">
              <Trophy className="w-4 h-4" />
              <h4 className="font-bold text-white text-xs">Community Hired Journeys</h4>
            </div>
            <p className="text-xs text-slate-300 mb-3">
              Read verified offers and timelines from candidates who cracked Google, Amazon & Deloitte.
            </p>
            <button
              onClick={() => navigate('/hired-journeys')}
              className="text-xs font-semibold text-emerald-400 hover:text-emerald-300 flex items-center gap-1"
            >
              <span>Explore Success Stories</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* 4. UPCOMING INTERVIEWS */}
      <Card
        title="Active Upcoming Interviews"
        subtitle="Scheduled rounds with interview preparation shortcuts"
        action={
          <button onClick={() => navigate('/applications')} className="text-xs text-blue-400 hover:underline">
            View All Applications →
          </button>
        }
      >
        <div className="space-y-3">
          {upcomingInterviews.length === 0 ? (
            <div className="py-6 text-center text-slate-400 text-xs">
              No interview rounds currently scheduled.
            </div>
          ) : (
            upcomingInterviews.map((app) => (
              <div
                key={app.id || app._id}
                className="p-4 bg-slate-800/40 border border-slate-700/50 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-600 text-white font-bold text-sm flex items-center justify-center">
                    {app.company?.substring(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm">{app.company} — {app.jobTitle}</h4>
                    <span className="text-xs text-slate-400">
                      {app.interviewRound || 'Technical Round 2'} • Match: {app.matchScore || app.fitScore || 85}%
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => navigate(`/mock-interview?company=${encodeURIComponent(app.company)}&role=${encodeURIComponent(app.jobTitle)}`)}
                    className="px-3.5 py-1.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg shadow-md shadow-blue-600/30"
                  >
                    Launch Mock Prep
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </Card>
    </div>
  );
}
