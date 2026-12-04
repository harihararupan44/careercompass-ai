import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
  BookOpen,
  Copy,
  Check,
  Sliders,
  ChevronRight,
  Clock,
  History
} from 'lucide-react';
import ProgressBar from '../components/common/ProgressBar';
import SkillBadge from '../components/common/SkillBadge';
import ErrorState from '../components/common/ErrorState';
import { useApplications } from '../context/ApplicationContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { aiApi, resumeApi } from '../services/api';
import { validateJobDescription, USER_FACING_ERROR_MESSAGE } from '../utils/jdValidator';

export default function JdAnalyzer() {
  const location = useLocation();
  const navigate = useNavigate();
  const { applications } = useApplications();
  const { user } = useAuth();
  const { addToast } = useToast();

  const preloadedApp = location.state?.application;

  const [selectedAppId, setSelectedAppId] = useState(preloadedApp?.id || '');
  const [jobTitle, setJobTitle] = useState(preloadedApp?.jobTitle || '');
  const [company, setCompany] = useState(preloadedApp?.company || '');
  const [jobDescription, setJobDescription] = useState(
    preloadedApp?.jobDescription ||
    preloadedApp?.notes ||
    ''
  );

  const [userResumes, setUserResumes] = useState([]);
  const [selectedResumeId, setSelectedResumeId] = useState('profile');
  const [activeResume, setActiveResume] = useState(null);

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [analysisError, setAnalysisError] = useState(null);
  const [jdValidationError, setJdValidationError] = useState(null);
  const [copiedKeyword, setCopiedKeyword] = useState(null);

  const [analysisHistory, setAnalysisHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);

  // Safe date formatting helper to avoid invalid date crashes
  const formatDate = (dateStr) => {
    if (!dateStr) return 'Recent';
    try {
      const d = new Date(dateStr);
      return isNaN(d.getTime()) ? 'Recent' : `${d.toLocaleDateString()} ${d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
    } catch {
      return 'Recent';
    }
  };

  // Load candidate resumes and past analysis history upon mount
  useEffect(() => {
    const fetchResumesAndHistory = async () => {
      try {
        const [resumesRes, historyRes] = await Promise.allSettled([
          resumeApi.getResumes(),
          aiApi.getJdHistory()
        ]);

        if (resumesRes.status === 'fulfilled' && resumesRes.value?.success && Array.isArray(resumesRes.value?.resumes)) {
          const list = resumesRes.value.resumes;
          setUserResumes(list);
          const active = list.find(r => r.isActive) || list[0];
          if (active) {
            setSelectedResumeId(active._id || active.id);
            setActiveResume(active);
          } else {
            setSelectedResumeId('profile');
          }
        }

        if (historyRes.status === 'fulfilled' && historyRes.value?.success && Array.isArray(historyRes.value?.data)) {
          setAnalysisHistory(historyRes.value.data);
        }
      } catch (err) {
        console.warn('Could not load user resumes or history for JD analyzer:', err);
      }
    };
    fetchResumesAndHistory();
  }, []);

  // Sync when application dropdown changes
  const handleSelectApplication = (appId) => {
    setSelectedAppId(appId);
    setAnalysisResult(null); // Clear stale results when application changes
    setAnalysisError(null);
    if (!appId) return;
    const found = (Array.isArray(applications) ? applications : []).find(a => (a.id === appId || a._id === appId));
    if (found) {
      setJobTitle(found.jobTitle || '');
      setCompany(found.company || '');
      const desc = found.jobDescription || found.notes || '';
      if (desc) {
        setJobDescription(desc);
        const v = validateJobDescription(desc);
        setJdValidationError(v.isValid ? null : USER_FACING_ERROR_MESSAGE);
      }
    }
  };

  // Sync when resume dropdown changes
  const handleSelectResume = (rId) => {
    setSelectedResumeId(rId);
    setAnalysisResult(null); // Clear stale results when resume context changes
    setAnalysisError(null);
    if (rId === 'profile') {
      setActiveResume(null);
    } else {
      const found = (Array.isArray(userResumes) ? userResumes : []).find(r => (r._id || r.id) === rId);
      setActiveResume(found || null);
    }
  };

  // Handle JD text changes
  const handleJdChange = (text) => {
    setJobDescription(text);
    setAnalysisError(null);
    if (analysisResult) {
      setAnalysisResult(null); // Invalidate previous analysis when input changes
    }
    if (text.trim().length > 0) {
      const v = validateJobDescription(text);
      if (!v.isValid) {
        setJdValidationError(USER_FACING_ERROR_MESSAGE);
      } else {
        setJdValidationError(null);
      }
    } else {
      setJdValidationError(null);
    }
  };

  // Load an existing analysis from history
  const handleLoadHistory = (item) => {
    setJobTitle(item.jobTitle || '');
    setCompany(item.company || '');
    setJobDescription(item.jobDescription || '');
    setJdValidationError(null);
    if (item.resumeId) {
      setSelectedResumeId(item.resumeId);
      const found = userResumes.find(r => (r._id || r.id) === item.resumeId);
      setActiveResume(found || null);
    } else {
      setSelectedResumeId('profile');
      setActiveResume(null);
    }

    setAnalysisResult({
      overallScore: item.matchScore,
      targetRole: item.targetRole || item.jobTitle || 'Software Engineer',
      roleDifficulty: item.roleDifficulty || 'Moderate',
      confidence: item.confidence || 'high',
      isResume: true,
      documentType: 'resume',
      skillsYouHave: item.matchedSkills || [],
      directMatches: item.directMatches || [],
      partialMatches: item.partialMatches || [],
      categoryBreakdown: item.categoryBreakdown || {},
      missingSkills: item.missingRequiredSkills || [],
      missingRequired: item.missingRequiredSkills || [],
      missingPreferred: item.missingPreferredSkills || [],
      softSkillsMatched: item.softSkillsMatched || [],
      softSkillsMissing: item.softSkillsMissing || [],
      keywordsToResume: (item.missingRequiredSkills && item.missingRequiredSkills.length > 0) ? item.missingRequiredSkills : ['System Design', 'Scalability'],
      relevantProjects: [],
      relevantExperience: [],
      breakdown: {
        technicalSkillCoverage: item.scoreBreakdown?.technicalSkillCoverage ?? 0,
        keywordMatchRatio: item.scoreBreakdown?.keywordMatchRatio ?? 0,
        experienceAlignment: item.scoreBreakdown?.experienceAlignment ?? 0,
        educationAlignment: item.scoreBreakdown?.educationAlignment ?? 0,
        softSkillCoverage: item.scoreBreakdown?.softSkillCoverage ?? 0,
        difficultyLevel: item.roleDifficulty || 'Moderate'
      },
      scoreBreakdown: item.scoreBreakdown || {},
      learningRoadmap: item.learningRoadmap || [],
      recommendations: item.recommendations || [],
      summary: item.summary || `Candidate match score: ${item.matchScore}%.`,
      analysisId: item.analysisId || item._id,
      createdAt: item.createdAt || new Date().toISOString(),
      dataSource: item.dataSource || item.resumeTitle || 'Active Profile'
    });
    setShowHistory(false);
  };

  const runAnalysis = async () => {
    const trimmedJd = jobDescription.trim();
    const validation = validateJobDescription(trimmedJd);
    if (!validation.isValid) {
      setAnalysisResult(null);
      setJdValidationError(USER_FACING_ERROR_MESSAGE);
      setAnalysisError(USER_FACING_ERROR_MESSAGE);
      addToast({
        title: 'Invalid Job Description',
        message: USER_FACING_ERROR_MESSAGE,
        type: 'error'
      });
      return;
    }

    if (!selectedResumeId) {
      setAnalysisError('Please select a resume or profile context before analyzing.');
      addToast({
        title: 'Resume Required',
        message: 'Please select a resume or profile context before analyzing.',
        type: 'error'
      });
      return;
    }

    setIsAnalyzing(true);
    setAnalysisError(null);
    setJdValidationError(null);
    setAnalysisResult(null); // Clear stale results while calculating fresh match
    try {
      const userSkills = selectedResumeId === 'profile'
        ? (Array.isArray(user?.skills) ? user.skills.map(s => typeof s === 'object' ? s.name : s) : [])
        : (activeResume?.skills || []);

      const payload = {
        resumeId: selectedResumeId !== 'profile' ? selectedResumeId : undefined,
        useProfile: selectedResumeId === 'profile',
        resumeData: selectedResumeId === 'profile' ? {
          title: user?.name ? `${user.name} Profile` : 'Candidate Profile',
          skills: userSkills,
          summary: user?.bio || ''
        } : (activeResume || undefined),
        jobData: {
          title: jobTitle,
          company: company || 'Target Company',
          description: trimmedJd,
          requirements: trimmedJd
        }
      };

      const aiRes = await aiApi.matchResumeJob(payload);
      if (!aiRes.success || !aiRes.data) {
        throw new Error(aiRes.message || 'Matching analysis could not be completed');
      }

      const d = aiRes.data;

      // Server-side invalidation guard
      if (d.isJdValid === false) {
        setAnalysisResult(null);
        setJdValidationError(USER_FACING_ERROR_MESSAGE);
        setAnalysisError(USER_FACING_ERROR_MESSAGE);
        return;
      }
      const calculatedScore = typeof d.matchScore === 'number' ? d.matchScore : 0;
      const inferredRole = d.targetRole || jobTitle || 'Software Engineer';
      const skillsYouHave = Array.isArray(d.matchedSkills) ? d.matchedSkills : [];
      const missingRequired = Array.isArray(d.missingRequiredSkills) ? d.missingRequiredSkills : [];
      const missingPreferred = Array.isArray(d.missingPreferredSkills) ? d.missingPreferredSkills : [];
      const softMatched = Array.isArray(d.softSkillsMatched) ? d.softSkillsMatched : [];
      const softMissing = Array.isArray(d.softSkillsMissing) ? d.softSkillsMissing : [];
      const allMissing = Array.from(new Set([...missingRequired, ...missingPreferred]));
      const keywordsToResume = allMissing.length > 0 ? allMissing : ['System Architecture', 'Performance Optimization'];

      const newResult = {
        overallScore: calculatedScore,
        targetRole: inferredRole,
        roleDifficulty: d.roleDifficulty || 'Moderate',
        confidence: d.confidence || 'high',
        isResume: d.isResume !== false,
        documentType: d.documentType || 'resume',
        skillsYouHave,
        directMatches: Array.isArray(d.directMatches) ? d.directMatches : [],
        partialMatches: Array.isArray(d.partialMatches) ? d.partialMatches : [],
        categoryBreakdown: d.categoryBreakdown || {},
        missingSkills: allMissing,
        missingRequired,
        missingPreferred,
        softSkillsMatched: softMatched,
        softSkillsMissing: softMissing,
        keywordsToResume,
        relevantProjects: d.relevantProjects || [],
        relevantExperience: d.relevantExperience || [],
        importantRequirementsNotDemonstrated: d.importantRequirementsNotDemonstrated || missingRequired,
        breakdown: {
          technicalSkillCoverage: d.scoreBreakdown?.technicalSkillCoverage ?? (d.scoreBreakdown?.requiredSkillsScore ? Math.round((d.scoreBreakdown.requiredSkillsScore / 45) * 100) : calculatedScore),
          projectEvidence: d.scoreBreakdown?.projectEvidenceScore ?? d.scoreBreakdown?.projectImplementationScore ?? 0,
          csFoundations: d.scoreBreakdown?.csFoundationsScore ?? 0,
          educationAlignment: d.scoreBreakdown?.educationAlignment ?? 0,
          preferredCoverage: d.scoreBreakdown?.preferredCoverage ?? 0,
          keywordMatchRatio: d.scoreBreakdown?.keywordMatchRatio ?? calculatedScore,
          difficultyLevel: d.roleDifficulty || 'Moderate'
        },
        scoreBreakdown: d.scoreBreakdown || {},
        learningRoadmap: Array.isArray(d.learningRoadmap) && d.learningRoadmap.length > 0 ? d.learningRoadmap : allMissing.slice(0, 3).map((skill, idx) => ({
          topic: skill,
          importance: idx === 0 ? 'High Priority' : 'Recommended',
          duration: idx === 0 ? '1-2 Weeks' : '2-3 Weeks',
          action: `Study core architecture and implement hands-on exercises in ${skill}.`
        })),
        recommendations: Array.isArray(d.recommendations) && d.recommendations.length > 0 ? d.recommendations : [
          'Highlight verified experience with required technologies in your project bullet points.',
          'Add quantifiable metrics (throughput, latency, user metrics) to demonstrate impact.'
        ],
        summary: d.summary || `Candidate match score: ${calculatedScore}%.`,
        analysisId: d.analysisId,
        createdAt: d.createdAt || new Date().toISOString(),
        dataSource: d.dataSource || (selectedResumeId === 'profile' ? 'Active Profile' : activeResume?.title || 'Selected Resume')
      };

      setAnalysisResult(newResult);

      // Prepend to history state
      setAnalysisHistory(prev => [
        {
          _id: d.id || d.analysisId,
          analysisId: d.analysisId,
          jobTitle: jobTitle || inferredRole,
          targetRole: inferredRole,
          company: company || 'Target Company',
          jobDescription: trimmedJd,
          matchScore: calculatedScore,
          roleDifficulty: d.roleDifficulty || 'Moderate',
          matchedSkills: skillsYouHave,
          missingRequiredSkills: missingRequired,
          missingPreferredSkills: missingPreferred,
          softSkillsMatched: softMatched,
          softSkillsMissing: softMissing,
          scoreBreakdown: d.scoreBreakdown,
          learningRoadmap: d.learningRoadmap,
          recommendations: d.recommendations,
          summary: d.summary,
          createdAt: d.createdAt || new Date().toISOString(),
          dataSource: d.dataSource || (selectedResumeId === 'profile' ? 'Active Profile' : activeResume?.title || 'Selected Resume')
        },
        ...prev
      ]);

      addToast({
        title: 'JD Analysis Complete',
        message: `Calculated ${calculatedScore}% compatibility for ${inferredRole}.`,
        type: 'success'
      });
    } catch (err) {
      console.error('JD analysis error:', err);
      setAnalysisError(err.message || 'Could not evaluate job description match');
      addToast({
        title: 'Analysis Error',
        message: err.message || 'Could not evaluate job description match',
        type: 'error'
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleCopyKeyword = (kw) => {
    navigator.clipboard.writeText(kw);
    setCopiedKeyword(kw);
    setTimeout(() => setCopiedKeyword(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* 1. Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
              JD Analyzer & Resume Matcher
            </h1>
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold bg-indigo-50 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
              AI Powered
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Compare target Job Descriptions against your profile or selected resume to uncover genuine skill coverage, keyword density, and readiness.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {analysisHistory.length > 0 && (
            <button
              onClick={() => setShowHistory(!showHistory)}
              className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 transition-colors"
            >
              <History className="w-3.5 h-3.5 text-indigo-500" />
              <span>History ({analysisHistory.length})</span>
            </button>
          )}

          <button
            onClick={() => navigate('/market-skills')}
            className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 transition-colors"
          >
            <TrendingUp className="w-3.5 h-3.5 text-indigo-500" />
            <span>Market Demand</span>
          </button>
        </div>
      </div>

      {/* History Drawer */}
      {showHistory && analysisHistory.length > 0 && (
        <div className="p-5 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <History className="w-4 h-4 text-indigo-600" />
              <span>Previous Analyses History (User Isolated)</span>
            </h3>
            <button
              onClick={() => setShowHistory(false)}
              className="text-xs text-slate-400 hover:text-slate-600"
            >
              Close
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {(Array.isArray(analysisHistory) ? analysisHistory : []).slice(0, 6).map((item, idx) => (
              <div
                key={item.analysisId || idx}
                onClick={() => handleLoadHistory(item)}
                className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700 hover:border-indigo-400 cursor-pointer transition-all space-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-slate-900 dark:text-slate-100 truncate max-w-[170px]">
                    {item.targetRole || item.jobTitle || 'Role'}
                  </span>
                  <span className={`text-xs font-black px-2 py-0.5 rounded-full ${
                    item.matchScore >= 75
                      ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                      : item.matchScore >= 50
                      ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
                      : 'bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300'
                  }`}>
                    {typeof item.matchScore === 'number' ? `${item.matchScore}%` : 'N/A'}
                  </span>
                </div>
                <div className="text-[11px] text-slate-500 truncate">
                  {item.company} • {item.dataSource || 'Profile'}
                </div>
                <div className="text-[10px] text-slate-400 flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  <span>{formatDate(item.createdAt)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 2. Input Section */}
      <div className="p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Quick Preload from Applications */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              Select From Applications
            </label>
            <select
              value={selectedAppId}
              onChange={(e) => handleSelectApplication(e.target.value)}
              className="w-full text-xs font-medium bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 outline-none focus:border-indigo-500"
            >
              <option value="">-- Custom JD Input --</option>
              {(Array.isArray(applications) ? applications : []).map(app => (
                <option key={app.id || app._id} value={app.id || app._id}>
                  {app.company} - {app.jobTitle}
                </option>
              ))}
            </select>
          </div>

          {/* Resume / Profile Context Dropdown */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              Resume / Profile Context
            </label>
            <select
              value={selectedResumeId}
              onChange={(e) => handleSelectResume(e.target.value)}
              className="w-full text-xs font-medium bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 outline-none focus:border-indigo-500"
            >
              <option value="profile">
                Active Profile Skills ({user?.skills?.length || 0} skills)
              </option>
              {(Array.isArray(userResumes) ? userResumes : []).map(r => (
                <option key={r._id || r.id} value={r._id || r.id}>
                  {r.title} ({r.fileName || 'Resume'}) {r.isActive ? '• Active' : ''}
                </option>
              ))}
            </select>
          </div>

          {/* Company */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              Company Name (Optional)
            </label>
            <input
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="e.g. Google, Amazon, Deloitte"
              className="w-full text-xs font-medium bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 outline-none focus:border-indigo-500"
            />
          </div>

          {/* Role Title Override */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              Role Title (Auto-inferred from JD)
            </label>
            <input
              type="text"
              value={jobTitle}
              onChange={(e) => setJobTitle(e.target.value)}
              placeholder="Auto-inferred from JD if blank"
              className="w-full text-xs font-medium bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        {/* Textarea JD */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
              Job Description & Technical Requirements
            </label>
            <span className="text-[11px] text-slate-400">
              {jobDescription.length} characters
            </span>
          </div>
          <textarea
            rows="7"
            value={jobDescription}
            onChange={(e) => handleJdChange(e.target.value)}
            placeholder="Paste complete Job Description requirements, qualifications, and role responsibilities here..."
            className={`w-full p-4 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800/60 border rounded-2xl outline-none focus:border-indigo-500 text-slate-900 dark:text-slate-100 resize-y leading-relaxed font-mono ${
              jdValidationError
                ? 'border-rose-400 dark:border-rose-600 focus:border-rose-500'
                : 'border-slate-200 dark:border-slate-700'
            }`}
          />
        </div>

        {/* Real-time Strict JD Validation Error Banner */}
        {jdValidationError && (
          <div className="flex items-start gap-3 p-3.5 bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-900/80 rounded-2xl text-rose-700 dark:text-rose-300 text-xs animate-in fade-in duration-200">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600 dark:text-rose-400" />
            <div>
              <p className="font-bold">Invalid Job Description</p>
              <p className="mt-0.5 leading-relaxed">{USER_FACING_ERROR_MESSAGE}</p>
            </div>
          </div>
        )}

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Comparing against: <strong className="text-slate-800 dark:text-slate-200">{selectedResumeId === 'profile' ? 'Active Profile Skills' : activeResume?.title || 'Selected Resume'}</strong>
          </p>

          <button
            type="button"
            onClick={runAnalysis}
            disabled={isAnalyzing || !jobDescription.trim() || !validateJobDescription(jobDescription).isValid}
            title={!validateJobDescription(jobDescription).isValid ? USER_FACING_ERROR_MESSAGE : ''}
            className="flex items-center justify-center gap-2 px-6 py-2.5 text-xs sm:text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 active:scale-98 rounded-xl shadow-md shadow-indigo-500/20 transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            <Sparkles className={`w-4 h-4 ${isAnalyzing ? 'animate-spin' : ''}`} />
            <span>{isAnalyzing ? 'Analyzing Match...' : 'Analyze JD & Match'}</span>
          </button>
        </div>
      </div>

      {/* Analysis Error Feedback */}
      {analysisError && !isAnalyzing && (
        <ErrorState
          title="Analysis Failed"
          message={analysisError}
          onRetry={runAnalysis}
        />
      )}

      {/* 3. Analysis Results View */}
      {analysisResult && (
        <div className="space-y-6 animate-in fade-in duration-300">
          {/* Freshness Timestamp & Request Identifier Banner */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 bg-indigo-50/80 dark:bg-indigo-950/40 rounded-2xl border border-indigo-100 dark:border-indigo-900/60 text-xs text-indigo-900 dark:text-indigo-200">
            <div className="flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-indigo-600" />
              <span>
                Fresh Analysis: <strong>{formatDate(analysisResult.createdAt)}</strong>
              </span>
              <span>•</span>
              <span>Request ID: <code className="font-mono font-bold">#{String(analysisResult.analysisId || analysisResult._id || 'LIVE').slice(-6)}</code></span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">Context:</span>
              <span className="px-2 py-0.5 rounded-md bg-white dark:bg-slate-800 font-bold text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                {analysisResult.dataSource || 'Selected Resume'}
              </span>
            </div>
          </div>

          {/* Top Score Banner */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Overall Score Dial (5 cols) */}
            <div className="lg:col-span-5 p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">
                  Overall Match Compatibility
                </span>
                <div className="flex items-center gap-4 mt-3">
                  <div className="relative flex items-center justify-center shrink-0">
                    <svg className="w-24 h-24 transform -rotate-90">
                      <circle
                        cx="48"
                        cy="48"
                        r="38"
                        stroke="currentColor"
                        strokeWidth="7"
                        className="text-slate-100 dark:text-slate-800"
                        fill="transparent"
                      />
                      <circle
                        cx="48"
                        cy="48"
                        r="38"
                        stroke="currentColor"
                        strokeWidth="7"
                        strokeDasharray={2 * Math.PI * 38}
                        strokeDashoffset={2 * Math.PI * 38 * (1 - analysisResult.overallScore / 100)}
                        strokeLinecap="round"
                        fill="transparent"
                        className={`transition-all duration-700 ${
                          analysisResult.overallScore >= 75
                            ? 'text-emerald-500'
                            : analysisResult.overallScore >= 50
                            ? 'text-indigo-600'
                            : analysisResult.overallScore > 0
                            ? 'text-amber-500'
                            : 'text-rose-500'
                        }`}
                      />
                    </svg>
                    <div className="absolute text-center">
                      <span className="text-2xl font-extrabold text-slate-900 dark:text-slate-100">
                        {analysisResult.overallScore}%
                      </span>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                      {analysisResult.overallScore >= 75
                        ? 'High Fit Candidate'
                        : analysisResult.overallScore >= 50
                        ? 'Moderate Alignment with Skill Gaps'
                        : analysisResult.overallScore > 0
                        ? 'Significant Technical Gaps'
                        : 'No Relevant Evidence Match (0%)'}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                      {analysisResult.overallScore === 0 ? (
                        <span className="text-rose-600 dark:text-rose-400 font-medium">
                          No matching technical skills, experience, or project evidence found for this role.
                        </span>
                      ) : (
                        <>
                          Target Role: <strong className="text-slate-800 dark:text-slate-200">{analysisResult.targetRole}</strong>
                          {company ? <> at <strong className="text-indigo-600 dark:text-indigo-400">{company}</strong></> : ''}
                        </>
                      )}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500">
                <span>Role Complexity: <strong className="text-slate-800 dark:text-slate-200">{analysisResult.breakdown?.difficultyLevel || analysisResult.roleDifficulty || 'Moderate'}</strong></span>
                <button
                  onClick={() => navigate('/mock-interview')}
                  className="font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
                >
                  <span>Practice Role Prep</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* 4-Pillar Weighted Scoring Breakdown */}
            <div className="lg:col-span-7 p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  4-Pillar Weighted Scoring Breakdown
                </h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                  45% Tech | 25% Exp | 20% Proj | 10% Edu
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {/* 1. Required Technical Skills (45%) */}
                <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span>Required Tech Skills (45%)</span>
                    <span className="font-bold text-indigo-600">
                      {analysisResult.categoryBreakdown?.requiredSkills?.score ?? analysisResult.scoreBreakdown?.requiredSkillsScore ?? 0} / 45
                      <span className="text-[10px] text-slate-400 font-normal ml-1">
                        ({Math.round(((analysisResult.categoryBreakdown?.requiredSkills?.score ?? analysisResult.scoreBreakdown?.requiredSkillsScore ?? 0) / 45) * 100)}%)
                      </span>
                    </span>
                  </div>
                  <ProgressBar value={Math.round(((analysisResult.categoryBreakdown?.requiredSkills?.score ?? analysisResult.scoreBreakdown?.requiredSkillsScore ?? 0) / 45) * 100)} color="indigo" size="sm" />
                </div>

                {/* 2. Relevant Experience & Responsibilities (25%) */}
                <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span>Relevant Experience (25%)</span>
                    <span className="font-bold text-purple-600">
                      {analysisResult.categoryBreakdown?.relevantExperience?.score ?? analysisResult.scoreBreakdown?.relevantExperienceScore ?? 0} / 25
                      <span className="text-[10px] text-slate-400 font-normal ml-1">
                        ({Math.round(((analysisResult.categoryBreakdown?.relevantExperience?.score ?? analysisResult.scoreBreakdown?.relevantExperienceScore ?? 0) / 25) * 100)}%)
                      </span>
                    </span>
                  </div>
                  <ProgressBar value={Math.round(((analysisResult.categoryBreakdown?.relevantExperience?.score ?? analysisResult.scoreBreakdown?.relevantExperienceScore ?? 0) / 25) * 100)} color="purple" size="sm" />
                </div>

                {/* 3. Project Evidence & Implementation (20%) */}
                <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span>Project Evidence (20%)</span>
                    <span className="font-bold text-blue-600">
                      {analysisResult.categoryBreakdown?.projectEvidence?.score ?? analysisResult.scoreBreakdown?.projectEvidenceScore ?? 0} / 20
                      <span className="text-[10px] text-slate-400 font-normal ml-1">
                        ({Math.round(((analysisResult.categoryBreakdown?.projectEvidence?.score ?? analysisResult.scoreBreakdown?.projectEvidenceScore ?? 0) / 20) * 100)}%)
                      </span>
                    </span>
                  </div>
                  <ProgressBar value={Math.round(((analysisResult.categoryBreakdown?.projectEvidence?.score ?? analysisResult.scoreBreakdown?.projectEvidenceScore ?? 0) / 20) * 100)} color="blue" size="sm" />
                </div>

                {/* 4. Education & Qualifications (10%) */}
                <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span>Education & Qualifications (10%)</span>
                    <span className="font-bold text-teal-600">
                      {analysisResult.categoryBreakdown?.educationQualifications?.score ?? analysisResult.scoreBreakdown?.educationQualificationsScore ?? 0} / 10
                      <span className="text-[10px] text-slate-400 font-normal ml-1">
                        ({Math.round(((analysisResult.categoryBreakdown?.educationQualifications?.score ?? analysisResult.scoreBreakdown?.educationQualificationsScore ?? 0) / 10) * 100)}%)
                      </span>
                    </span>
                  </div>
                  <ProgressBar value={Math.round(((analysisResult.categoryBreakdown?.educationQualifications?.score ?? analysisResult.scoreBreakdown?.educationQualificationsScore ?? 0) / 10) * 100)} color="teal" size="sm" />
                </div>
              </div>
            </div>
          </div>

          {/* Detailed Evidence & Skills Breakdown */}
          <div className="space-y-4">
            {/* Direct Matches with Evidence Snippets */}
            {analysisResult.directMatches && analysisResult.directMatches.length > 0 && (
              <div className="p-5 sm:p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                      Directly Matched Skills & Resume Evidence ({analysisResult.directMatches.length})
                    </h3>
                  </div>
                  <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-0.5 rounded-md">
                    100% Credit
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                  {analysisResult.directMatches.map((dm, idx) => (
                    <div key={idx} className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs text-slate-900 dark:text-slate-100">
                          {dm.skill}
                        </span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                          {dm.source || 'Verified'}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-600 dark:text-slate-400 italic line-clamp-2">
                        "{dm.evidence || dm.reason}"
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Partially Matched / Related Foundations */}
            {analysisResult.partialMatches && analysisResult.partialMatches.length > 0 && (
              <div className="p-5 sm:p-6 bg-white dark:bg-slate-900 rounded-3xl border border-indigo-100 dark:border-indigo-900/60 shadow-xs space-y-3 bg-gradient-to-br from-white via-indigo-50/20 to-white dark:from-slate-900 dark:via-indigo-950/10 dark:to-slate-900">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
                      <Sliders className="w-4 h-4" />
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                      Partially Matched Skills & Related Foundations ({analysisResult.partialMatches.length})
                    </h3>
                  </div>
                  <span className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 px-2.5 py-0.5 rounded-md">
                    25% - 50% Credit
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                  {analysisResult.partialMatches.map((pm, idx) => (
                    <div key={idx} className="p-3.5 rounded-2xl bg-white dark:bg-slate-800/80 border border-indigo-100 dark:border-indigo-900/40 space-y-1.5 shadow-2xs">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs text-indigo-950 dark:text-indigo-200">
                          {pm.skill}
                        </span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                          +{pm.creditPercentage}% Credit ({pm.foundationSkill})
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                        {pm.reason}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Skills You Have vs Missing Skills Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Missing Required Skills */}
              <div className="p-5 sm:p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-lg bg-rose-50 dark:bg-rose-950 text-rose-600 dark:text-rose-400">
                      <AlertTriangle className="w-4 h-4" />
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                      Missing Required Skills ({analysisResult.missingRequired?.length || 0})
                    </h3>
                  </div>
                  <span className="text-[11px] font-semibold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/60 px-2 py-0.5 rounded-md">
                    Priority Gap
                  </span>
                </div>

                {analysisResult.missingRequired && analysisResult.missingRequired.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5">
                    {analysisResult.missingRequired.map(skill => (
                      <SkillBadge key={skill} name={skill} type="missing" />
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>All mandatory technical requirements are directly or foundationally satisfied!</span>
                  </p>
                )}
              </div>

              {/* Missing Preferred Skills */}
              <div className="p-5 sm:p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-lg bg-amber-50 dark:bg-amber-950 text-amber-600 dark:text-amber-400">
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                      Missing Preferred Skills ({analysisResult.missingPreferred?.length || 0})
                    </h3>
                  </div>
                  <span className="text-[11px] font-semibold text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/60 px-2 py-0.5 rounded-md">
                    Bonus Skills
                  </span>
                </div>

                {analysisResult.missingPreferred && analysisResult.missingPreferred.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5">
                    {analysisResult.missingPreferred.map(skill => (
                      <SkillBadge key={skill} name={skill} type="secondary" />
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-slate-500 italic">
                    No preferred bonus qualifications missing.
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Keywords to Add & Learning Topics */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Keywords To Add (5 cols) */}
            <div className="lg:col-span-5 p-5 sm:p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-indigo-600" />
                  <span>Keywords to Add to Resume</span>
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Click to copy high-frequency ATS keyword tags.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {analysisResult.keywordsToResume.map((kw) => (
                  <button
                    key={kw}
                    onClick={() => handleCopyKeyword(kw)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 hover:text-indigo-600 transition-all border border-slate-200/80 dark:border-slate-700 cursor-pointer"
                  >
                    <span>{kw}</span>
                    {copiedKeyword === kw ? (
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 text-slate-400" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Recommended Learning Roadmap (7 cols) */}
            <div className="lg:col-span-7 p-5 sm:p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-indigo-600" />
                  <span>Recommended Study & Action Plan</span>
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Targeted learning steps to close candidate skill gaps before interviews.
                </p>
              </div>

              <div className="space-y-3">
                {analysisResult.learningRoadmap.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-1"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs text-slate-900 dark:text-slate-100">
                        {item.topic}
                      </span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800">
                        {item.importance} • {item.duration}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      {item.action}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
