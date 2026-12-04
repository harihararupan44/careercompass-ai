import React, { useState, useEffect } from 'react';
import { 
  Trophy, 
  Sparkles, 
  Search, 
  Filter, 
  Building2, 
  Heart, 
  Share2, 
  CheckCircle2, 
  Clock, 
  Send, 
  Plus, 
  MessageSquare, 
  Briefcase, 
  GraduationCap, 
  X,
  Layers,
  Flame,
  ArrowRight
} from 'lucide-react';
import { hiredJourneyApi } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export default function HiredJourneys() {
  const { user } = useAuth();
  const { addToast } = useToast();

  const [journeys, setJourneys] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCompany, setSelectedCompany] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // New Journey Form state
  const [formData, setFormData] = useState({
    candidateName: user?.name || '',
    college: user?.college || '',
    degree: user?.degree || 'B.Tech CSE',
    company: '',
    role: '',
    prepDurationMonths: 4,
    applicationsSent: 35,
    interviewsAttended: 5,
    startingBackground: '',
    skillsLearned: '',
    criticalSuccessFactors: '',
    adviceForCandidates: '',
    interviewRounds: [
      { roundName: 'OA (Online Assessment)', format: '2 Coding problems + MCQs' },
      { roundName: 'Technical Round 1', format: 'DSA & Core Problem Solving' },
      { roundName: 'Technical Round 2', format: 'System Design & Projects' },
      { roundName: 'Behavioral / Leadership', format: 'STAR format behavioral scenarios' }
    ]
  });

  useEffect(() => {
    fetchJourneys();
  }, []);

  const fetchJourneys = async () => {
    try {
      setLoading(true);
      const res = await hiredJourneyApi.getHiredJourneys();
      const list = res?.journeys || (res?.data?.journeys ? res.data.journeys : []);
      setJourneys(list);
    } catch (err) {
      console.error('Error fetching hired journeys:', err);
      addToast('Failed to load hired journeys', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleLike = async (id) => {
    try {
      const res = await hiredJourneyApi.likeJourney(id);
      const likesCount = res?.likesCount !== undefined ? res.likesCount : res?.data?.likesCount;
      if (likesCount !== undefined) {
        setJourneys(prev => prev.map(j => (j._id === id || j.id === id ? { ...j, likesCount } : j)));
      }
    } catch (err) {
      console.error('Error liking journey:', err);
    }
  };

  const handleSubmitJourney = async (e) => {
    e.preventDefault();
    if (!formData.company.trim() || !formData.role.trim()) {
      addToast('Please provide company and role name', 'warning');
      return;
    }

    try {
      setSubmitting(true);
      const payload = {
        ...formData,
        skillsLearned: typeof formData.skillsLearned === 'string'
          ? formData.skillsLearned.split(',').map(s => s.trim()).filter(Boolean)
          : formData.skillsLearned,
        criticalSuccessFactors: typeof formData.criticalSuccessFactors === 'string'
          ? formData.criticalSuccessFactors.split(',').map(s => s.trim()).filter(Boolean)
          : formData.criticalSuccessFactors
      };

      const res = await hiredJourneyApi.createHiredJourney(payload);
      if (res?.success || res?.data?.success) {
        addToast('Your Hired Journey was shared successfully!', 'success');
        setIsModalOpen(false);
        fetchJourneys();
      }
    } catch (err) {
      console.error('Error creating journey:', err);
      addToast('Failed to share your journey', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const companiesList = ['all', 'Google', 'Amazon', 'Deloitte', 'Microsoft'];

  const filteredJourneys = journeys.filter(j => {
    const matchesSearch = 
      j.candidateName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      j.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      j.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (j.skillsLearned && j.skillsLearned.some(s => s.toLowerCase().includes(searchQuery.toLowerCase())));

    const matchesCompany = selectedCompany === 'all' || j.company.toLowerCase() === selectedCompany.toLowerCase();
    return matchesSearch && matchesCompany;
  });

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-emerald-950/50 via-teal-950/40 to-slate-900/60 border border-emerald-500/20 rounded-2xl p-6 lg:p-8 backdrop-blur-sm relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-semibold mb-3">
              <Trophy className="w-3.5 h-3.5" />
              Verified Community Offers & Playbooks
            </div>
            <h1 className="text-3xl font-bold text-white tracking-tight">Hired Journeys Community</h1>
            <p className="text-slate-300 text-sm md:text-base max-w-2xl mt-2">
              Explore real blueprints, timelines, interview questions, and key turning points from candidates who secured offers at top tech organizations.
            </p>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-semibold rounded-xl shadow-lg shadow-emerald-600/30 transition-all text-sm shrink-0"
          >
            <Plus className="w-4 h-4" />
            Share Your Hired Journey
          </button>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
          {companiesList.map((comp) => (
            <button
              key={comp}
              onClick={() => setSelectedCompany(comp)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                selectedCompany === comp
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30'
                  : 'bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-700/50'
              }`}
            >
              {comp === 'all' ? 'All Companies' : comp}
            </button>
          ))}
        </div>

        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search by candidate, role, skill..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-slate-800 border border-slate-700 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500 w-full sm:w-64"
          />
        </div>
      </div>

      {/* Journeys List */}
      {loading ? (
        <div className="py-16 text-center text-slate-400 text-sm">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-emerald-500 mb-3"></div>
          <p>Loading community journeys...</p>
        </div>
      ) : filteredJourneys.length === 0 ? (
        <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-12 text-center text-slate-400">
          No hired journeys found matching your search.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {filteredJourneys.map((journey) => (
            <div
              key={journey._id}
              className="bg-slate-900/80 border border-slate-800 hover:border-slate-700 rounded-2xl p-6 transition-all space-y-5"
            >
              {/* Header: Candidate & Offer */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
                <div className="flex items-center gap-3.5">
                  <img
                    src={journey.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'}
                    alt={journey.candidateName}
                    className="w-12 h-12 rounded-xl object-cover ring-2 ring-emerald-500/30"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-white text-base">{journey.candidateName}</h3>
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                        OFFER SECURED
                      </span>
                    </div>
                    <span className="text-xs text-slate-400">
                      {journey.college} • {journey.degree}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="bg-slate-800/90 border border-slate-700/60 rounded-xl px-4 py-2 text-right">
                    <span className="text-[11px] text-slate-400 block font-medium">Hired At</span>
                    <span className="text-sm font-bold text-emerald-400">
                      {journey.company} — {journey.role}
                    </span>
                  </div>
                </div>
              </div>

              {/* Journey Metrics Bar */}
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-slate-800/40 border border-slate-700/40 rounded-xl p-3 text-center">
                  <span className="text-[11px] text-slate-400 block mb-0.5">Prep Timeline</span>
                  <span className="text-xs font-bold text-slate-200">{journey.prepDurationMonths} Months</span>
                </div>
                <div className="bg-slate-800/40 border border-slate-700/40 rounded-xl p-3 text-center">
                  <span className="text-[11px] text-slate-400 block mb-0.5">Applications</span>
                  <span className="text-xs font-bold text-slate-200">{journey.applicationsSent} Sent</span>
                </div>
                <div className="bg-slate-800/40 border border-slate-700/40 rounded-xl p-3 text-center">
                  <span className="text-[11px] text-slate-400 block mb-0.5">Interviews</span>
                  <span className="text-xs font-bold text-slate-200">{journey.interviewsAttended} Rounds</span>
                </div>
              </div>

              {/* Background & Skills Acquired */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-slate-800/30 border border-slate-800 rounded-xl p-4">
                  <span className="text-xs font-bold text-slate-400 block mb-1">Starting Background:</span>
                  <p className="text-xs text-slate-300 leading-relaxed">{journey.startingBackground}</p>
                </div>

                <div className="bg-slate-800/30 border border-slate-800 rounded-xl p-4">
                  <span className="text-xs font-bold text-slate-400 block mb-2">Key Skills Built During Prep:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {journey.skillsLearned && journey.skillsLearned.map((skill, sIdx) => (
                      <span key={sIdx} className="text-[11px] bg-slate-800 text-emerald-300 border border-slate-700 px-2.5 py-0.5 rounded-md">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Critical Success Factors & Advice */}
              <div className="bg-slate-800/20 border border-slate-800 rounded-xl p-4 space-y-2">
                <span className="text-xs font-bold text-indigo-400 block">Candidate Advice & Turning Point:</span>
                <p className="text-xs text-slate-300 leading-relaxed italic">
                  "{journey.adviceForCandidates}"
                </p>
              </div>

              {/* Footer: Upvote / Likes */}
              <div className="flex items-center justify-between pt-2">
                <button
                  onClick={() => handleLike(journey._id)}
                  className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-rose-400 bg-slate-800/80 hover:bg-slate-800 border border-slate-700/60 px-3 py-1.5 rounded-lg transition-all"
                >
                  <Heart className="w-4 h-4 text-rose-500 fill-rose-500/20" />
                  <span className="font-semibold">{journey.likesCount || 0} Helpful</span>
                </button>

                <span className="text-[11px] text-slate-500">
                  Shared on {new Date(journey.createdAt).toLocaleDateString()}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Share Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full p-6 space-y-5 my-8">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-emerald-400" />
                <h3 className="font-bold text-white text-lg">Share Your Hired Journey</h3>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitJourney} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Company Hired At *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Google, Amazon, Deloitte"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Job Role *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Software Engineer, Backend Dev"
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Prep Months</label>
                  <input
                    type="number"
                    value={formData.prepDurationMonths}
                    onChange={(e) => setFormData({ ...formData, prepDurationMonths: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Applications</label>
                  <input
                    type="number"
                    value={formData.applicationsSent}
                    onChange={(e) => setFormData({ ...formData, applicationsSent: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Interviews</label>
                  <input
                    type="number"
                    value={formData.interviewsAttended}
                    onChange={(e) => setFormData({ ...formData, interviewsAttended: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Starting Background</label>
                <textarea
                  rows={2}
                  placeholder="e.g. Tier-3 college graduate with 0 internships, basic Java knowledge."
                  value={formData.startingBackground}
                  onChange={(e) => setFormData({ ...formData, startingBackground: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 resize-none"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Skills Built (comma-separated)</label>
                <input
                  type="text"
                  placeholder="e.g. React, Node.js, System Design, Redis, LeetCode 300+"
                  value={formData.skillsLearned}
                  onChange={(e) => setFormData({ ...formData, skillsLearned: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Advice & Key Takeaways</label>
                <textarea
                  rows={3}
                  placeholder="What was the most important thing that helped you get hired?"
                  value={formData.adviceForCandidates}
                  onChange={(e) => setFormData({ ...formData, adviceForCandidates: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 resize-none"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-400 hover:bg-slate-800 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-5 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-500 rounded-xl shadow-lg shadow-emerald-600/30 disabled:opacity-50"
                >
                  {submitting ? 'Publishing...' : 'Share Journey'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
