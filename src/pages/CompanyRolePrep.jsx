import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Building2, 
  Search, 
  Briefcase, 
  GraduationCap, 
  Layers, 
  CheckCircle2, 
  ChevronRight, 
  ChevronDown,
  ChevronLeft,
  Sparkles, 
  ShieldCheck, 
  Clock, 
  Bot, 
  Award,
  AlertCircle,
  BarChart3,
  RefreshCw,
  BookOpen,
  Check,
  ArrowRight,
  HelpCircle,
  ListChecks,
  Lightbulb,
  ExternalLink,
  Code,
  FolderGit2,
  Cpu,
  Globe,
  Save,
  CheckSquare,
  Square,
  Filter,
  Flame,
  Zap,
  Target
} from 'lucide-react';
import { prepApi, profileApi, resumeApi } from '../services/api';
import { useToast } from '../context/ToastContext';

export default function CompanyRolePrep() {
  const navigate = useNavigate();
  const { addToast } = useToast();
  
  // Data states
  const [companies, setCompanies] = useState([]);
  const [roles, setRoles] = useState([]);
  const [availableJobFamilies, setAvailableJobFamilies] = useState([]);
  const [availableCategories, setAvailableCategories] = useState([]);
  const [availableIndustries, setAvailableIndustries] = useState([]);
  
  // Selection states
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [selectedRole, setSelectedRole] = useState(null);
  const [selectedDifficulty, setSelectedDifficulty] = useState('Beginner / Fresher'); // Default per requirement!
  const [activeJobFamily, setActiveJobFamily] = useState('Software Development');
  const [activeHiringCategory, setActiveHiringCategory] = useState('all');
  const [activeIndustry, setActiveIndustry] = useState('all');
  const [companySearch, setCompanySearch] = useState('');
  const [roleSearch, setRoleSearch] = useState('');

  // Pagination for companies list
  const [companyPage, setCompanyPage] = useState(1);
  const companiesPerPage = 10;
  
  // Workspace state
  const [workspace, setWorkspace] = useState(null);
  const [activeTab, setActiveTab] = useState('stages'); // stages, competencies, roadmap, questions, projects, notes
  const [activeQuestionCategory, setActiveQuestionCategory] = useState('technical');
  const [expandedQuestions, setExpandedQuestions] = useState({});
  const [loading, setLoading] = useState(true);
  const [workspaceLoading, setWorkspaceLoading] = useState(false);
  const [generatingQuestions, setGeneratingQuestions] = useState(false);
  const [savingProgress, setSavingProgress] = useState(false);
  const [userSkills, setUserSkills] = useState([]);
  
  // User progress states (synced with MongoDB PrepProgress)
  const [checkedSkills, setCheckedSkills] = useState([]);
  const [completedTopics, setCompletedTopics] = useState([]);
  const [completedQuestions, setCompletedQuestions] = useState([]);
  const [personalNotes, setPersonalNotes] = useState('');
  const [extraGeneratedQuestions, setExtraGeneratedQuestions] = useState([]);

  // Initial load
  useEffect(() => {
    fetchInitialData();
  }, []);

  // When selected company, role, or difficulty changes, load the tailored preparation workspace
  useEffect(() => {
    if (selectedCompany && selectedRole) {
      loadWorkspace(
        selectedCompany.slug || selectedCompany.name,
        selectedRole.slug || selectedRole.title,
        selectedDifficulty
      );
    }
  }, [
    selectedCompany?.slug,
    selectedCompany?.name,
    selectedRole?.slug,
    selectedRole?.title,
    selectedDifficulty
  ]);

  const fetchInitialData = async () => {
    try {
      setLoading(true);

      const [compRes, roleRes, profRes, resRes] = await Promise.allSettled([
        prepApi.getCompanies({ limit: 100 }),
        prepApi.getRoles({ limit: 100 }),
        profileApi.getProfile(),
        resumeApi.getResumes()
      ]);

      let compList = [];
      let catList = [];
      let indList = [];
      if (compRes.status === 'fulfilled' && compRes.value?.data) {
        compList = compRes.value.data;
        catList = compRes.value.filters?.hiringCategories || [];
        indList = compRes.value.filters?.industries || [];
        setCompanies(compList);
        setAvailableCategories(catList);
        setAvailableIndustries(indList);
      }

      let roleList = [];
      let famList = [];
      if (roleRes.status === 'fulfilled' && roleRes.value?.data) {
        roleList = roleRes.value.data;
        famList = roleRes.value.filters?.jobFamilies || [];
        setRoles(roleList);
        setAvailableJobFamilies(famList);
      }

      // Candidate skills
      let skills = [];
      if (profRes.status === 'fulfilled' && profRes.value) {
        const pVal = profRes.value;
        const profile = pVal?.profile || pVal?.data?.profile;
        if (profile?.skills && Array.isArray(profile.skills)) {
          skills = [...skills, ...profile.skills.map(s => typeof s === 'string' ? s : s.name)];
        }
      }

      if (resRes.status === 'fulfilled' && resRes.value) {
        const rVal = resRes.value;
        const resumes = rVal?.resumes || (rVal?.data?.resumes ? rVal.data.resumes : []);
        const activeResume = resumes.find(r => r.isActive) || resumes[0];
        if (activeResume?.skills && Array.isArray(activeResume.skills)) {
          skills = [...skills, ...activeResume.skills];
        }
      }
      const uniqueSkills = Array.from(new Set(skills.filter(Boolean)));
      setUserSkills(uniqueSkills);

      // Default company: Google or TCS or first in list
      if (compList.length > 0) {
        const defaultComp = compList.find(c => c.name.toLowerCase() === 'google') || compList[0];
        setSelectedCompany(defaultComp);
      }

      // Default role: Full Stack Developer or Software Engineer
      if (roleList.length > 0) {
        const defaultRole = roleList.find(r => r.title.toLowerCase().includes('full stack') || r.title.toLowerCase() === 'software engineer') || roleList[0];
        setSelectedRole(defaultRole);
        if (defaultRole.jobFamily) {
          setActiveJobFamily(defaultRole.jobFamily);
        }
      }
    } catch (err) {
      console.error('Error fetching initial prep data:', err);
      addToast('Unable to load companies and roles data', 'error');
    } finally {
      setLoading(false);
    }
  };

  const loadWorkspace = async (companyIdent, roleIdent, diff = selectedDifficulty) => {
    try {
      setWorkspaceLoading(true);
      const res = await prepApi.getPrepWorkspace(companyIdent, roleIdent, diff);
      if (res && res.data) {
        const ws = res.data;
        setWorkspace(ws);
        
        // Populate progress from workspace
        if (ws.userProgress) {
          setCheckedSkills(ws.userProgress.checkedSkills || []);
          setCompletedTopics(ws.userProgress.completedTopics || []);
          setCompletedQuestions(ws.userProgress.completedQuestions || []);
          setPersonalNotes(ws.userProgress.personalNotes || '');
        } else {
          setCheckedSkills(ws.skillGapAnalysis?.matchedSkills || []);
          setCompletedTopics([]);
          setCompletedQuestions([]);
          setPersonalNotes('');
        }
        setExtraGeneratedQuestions([]);
      }
    } catch (err) {
      console.error('Error loading prep workspace:', err);
      addToast('Failed to load tailored preparation workspace', 'error');
    } finally {
      setWorkspaceLoading(false);
    }
  };

  // Toggle skill check in checklist
  const handleToggleSkill = async (skill) => {
    const isChecked = checkedSkills.some(s => s.toLowerCase() === skill.toLowerCase());
    const newChecked = isChecked 
      ? checkedSkills.filter(s => s.toLowerCase() !== skill.toLowerCase())
      : [...checkedSkills, skill];

    setCheckedSkills(newChecked);

    try {
      await prepApi.savePrepProgress({
        company: selectedCompany?.name || workspace?.company?.name,
        role: selectedRole?.title || workspace?.role?.title,
        checkedSkills: newChecked,
        completedTopics,
        completedQuestions,
        personalNotes
      });
    } catch (err) {
      console.warn('Could not autosave skill toggle:', err.message);
    }
  };

  // Toggle completed topic
  const handleToggleTopic = async (topic) => {
    const isCompleted = completedTopics.includes(topic);
    const newTopics = isCompleted
      ? completedTopics.filter(t => t !== topic)
      : [...completedTopics, topic];

    setCompletedTopics(newTopics);

    try {
      await prepApi.savePrepProgress({
        company: selectedCompany?.name || workspace?.company?.name,
        role: selectedRole?.title || workspace?.role?.title,
        checkedSkills,
        completedTopics: newTopics,
        completedQuestions,
        personalNotes
      });
    } catch (err) {
      console.warn('Could not autosave topic toggle:', err.message);
    }
  };

  // Toggle question completed
  const handleToggleQuestion = async (qText) => {
    const isCompleted = completedQuestions.includes(qText);
    const newQuestions = isCompleted
      ? completedQuestions.filter(q => q !== qText)
      : [...completedQuestions, qText];

    setCompletedQuestions(newQuestions);

    try {
      await prepApi.savePrepProgress({
        company: selectedCompany?.name || workspace?.company?.name,
        role: selectedRole?.title || workspace?.role?.title,
        checkedSkills,
        completedTopics,
        completedQuestions: newQuestions,
        personalNotes
      });
    } catch (err) {
      console.warn('Could not autosave question toggle:', err.message);
    }
  };

  // Save personal notes
  const handleSaveNotes = async () => {
    try {
      setSavingProgress(true);
      await prepApi.savePrepProgress({
        company: selectedCompany?.name || workspace?.company?.name,
        role: selectedRole?.title || workspace?.role?.title,
        checkedSkills,
        completedTopics,
        completedQuestions,
        personalNotes
      });
      addToast('Preparation notes saved successfully', 'success');
    } catch (err) {
      console.error('Failed to save notes:', err);
      addToast('Failed to save notes', 'error');
    } finally {
      setSavingProgress(false);
    }
  };

  // Generate dynamic questions with AI respecting selected difficulty mode
  const handleGenerateQuestions = async () => {
    try {
      setGeneratingQuestions(true);
      const companyName = selectedCompany?.name || workspace?.company?.name || 'Target Company';
      const roleTitle = selectedRole?.title || workspace?.role?.title || 'Software Engineer';
      
      const existingQs = [
        ...(workspace?.questionBank?.technical || []),
        ...(workspace?.questionBank?.codingAndAlgorithms || []),
        ...(workspace?.questionBank?.systemArchitecture || []),
        ...(workspace?.questionBank?.behavioralAndCulture || []),
        ...extraGeneratedQuestions
      ].map(q => q.question);

      const res = await prepApi.generatePrepQuestions({
        companyName,
        roleTitle,
        category: activeQuestionCategory === 'behavioralAndCulture' ? 'Behavioral & Leadership Fit' : 'Technical & Problem Solving',
        difficulty: selectedDifficulty,
        count: 2,
        existingQuestions: existingQs
      });

      if (res?.data && Array.isArray(res.data) && res.data.length > 0) {
        setExtraGeneratedQuestions(prev => [...prev, ...res.data]);
        addToast(`Generated ${res.data.length} fresh ${selectedDifficulty} questions!`, 'success');
      } else {
        addToast('No new questions generated. Try again shortly.', 'info');
      }
    } catch (err) {
      console.error('Error generating questions:', err);
      addToast('Failed to generate dynamic questions', 'error');
    } finally {
      setGeneratingQuestions(false);
    }
  };

  // Launch mock interview with company, role & difficulty parameters
  const handleLaunchMock = () => {
    const comp = selectedCompany?.name || workspace?.company?.name || 'Google';
    const rle = selectedRole?.title || workspace?.role?.title || 'Software Engineer';
    const diffParam = selectedDifficulty === 'Beginner / Fresher' ? 'Beginner' : selectedDifficulty;
    navigate(`/mock-interview?company=${encodeURIComponent(comp)}&role=${encodeURIComponent(rle)}&difficulty=${encodeURIComponent(diffParam)}`);
  };

  // Filter companies
  const filteredCompanies = useMemo(() => {
    return companies.filter(c => {
      const q = companySearch.toLowerCase().trim();
      const matchesSearch = !q || 
        c.name.toLowerCase().includes(q) ||
        (c.industry && c.industry.toLowerCase().includes(q)) ||
        (c.techAreas && c.techAreas.some(t => t.toLowerCase().includes(q))) ||
        (c.headquarters && c.headquarters.toLowerCase().includes(q));
      
      const matchesCategory = activeHiringCategory === 'all' || c.hiringCategory === activeHiringCategory;
      const matchesIndustry = activeIndustry === 'all' || (c.industry && c.industry.toLowerCase() === activeIndustry.toLowerCase());
      return matchesSearch && matchesCategory && matchesIndustry;
    });
  }, [companies, companySearch, activeHiringCategory, activeIndustry]);

  // Paginated companies
  const paginatedCompanies = useMemo(() => {
    const startIdx = (companyPage - 1) * companiesPerPage;
    return filteredCompanies.slice(startIdx, startIdx + companiesPerPage);
  }, [filteredCompanies, companyPage]);

  const totalCompanyPages = Math.ceil(filteredCompanies.length / companiesPerPage) || 1;

  // Filter roles
  const filteredRoles = useMemo(() => {
    return roles.filter(r => {
      const matchesFamily = !activeJobFamily || r.jobFamily === activeJobFamily;
      const q = roleSearch.toLowerCase().trim();
      const matchesSearch = !q ||
        r.title.toLowerCase().includes(q) ||
        (r.requiredSkills && r.requiredSkills.some(s => s.toLowerCase().includes(q)));
      return matchesFamily && matchesSearch;
    });
  }, [roles, activeJobFamily, roleSearch]);

  // Calculate dynamic readiness score based on user checks
  const totalSkillsCount = (workspace?.role?.requiredSkills?.length || 0) + (workspace?.role?.toolsAndTechnologies?.length || 0);
  const checkedSet = new Set(checkedSkills.map(s => s.toLowerCase()));
  const checkedCount = [...(workspace?.role?.requiredSkills || []), ...(workspace?.role?.toolsAndTechnologies || [])]
    .filter(s => checkedSet.has(s.toLowerCase())).length;
  const progressRatio = totalSkillsCount > 0 ? (checkedCount / totalSkillsCount) : 0.5;
  const baseScore = workspace?.skillGapAnalysis?.readinessScore || 65;
  const currentReadinessScore = Math.min(98, Math.max(baseScore, Math.round(20 + progressRatio * 75)));

  const isFresherFriendly = selectedDifficulty === 'Beginner / Fresher' || selectedDifficulty === 'Easy';

  return (
    <div className="space-y-8 animate-fadeIn pb-16">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-indigo-950/80 via-purple-950/60 to-blue-950/80 border border-indigo-500/20 rounded-3xl p-6 lg:p-8 backdrop-blur-md relative overflow-hidden shadow-2xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-500/40 text-indigo-300 text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                Company-Specific Intelligence
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold">
                <Check className="w-3 h-3" />
                {companies.length}+ Verified Companies
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-purple-500/20 border border-purple-500/40 text-purple-300 text-xs font-bold">
                <Target className="w-3 h-3" />
                4 Preparation Modes
              </span>
            </div>
            <h1 className="text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
              Role & Company Prep Platform
            </h1>
            <p className="text-slate-300 text-sm md:text-base max-w-3xl mt-2 leading-relaxed">
              Prepare for 50+ major product companies, Indian IT services, and startups. Select from <strong>Beginner / Fresher</strong>, <strong>Easy</strong>, <strong>Intermediate</strong>, and <strong>Advanced</strong> preparation modes tailored to your skill level.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={handleLaunchMock}
              className="flex items-center gap-2 px-5 py-3.5 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold rounded-xl shadow-lg shadow-indigo-600/30 transition-all text-sm cursor-pointer active:scale-98"
            >
              <Bot className="w-4 h-4" />
              <span>Launch AI Mock ({selectedDifficulty})</span>
            </button>
          </div>
        </div>
      </div>

      {/* 4-MODE DIFFICULTY SELECTOR (Beginner / Fresher is Default!) */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <h3 className="font-bold text-white text-base">Select Preparation Mode</h3>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Choose your target complexity level. Questions, rubrics, and roadmaps adapt automatically.
            </p>
          </div>
          {isFresherFriendly && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-bold">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              Fresher & Campus Friendly Active
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            {
              id: 'Beginner / Fresher',
              label: 'Beginner / Fresher',
              badge: 'Default',
              tagline: 'Simple definitions, OOP, basic SQL & strings',
              color: 'emerald'
            },
            {
              id: 'Easy',
              label: 'Easy',
              badge: 'Practical',
              tagline: 'Basic coding exercises, debugging & fundamentals',
              color: 'blue'
            },
            {
              id: 'Intermediate',
              label: 'Intermediate',
              badge: 'Standard',
              tagline: 'Moderate algorithms, API design & DB queries',
              color: 'indigo'
            },
            {
              id: 'Advanced',
              label: 'Advanced',
              badge: 'High Bar',
              tagline: 'Complex DSA, system design & high-scale tradeoffs',
              color: 'purple'
            }
          ].map((mode) => {
            const isSelected = selectedDifficulty === mode.id;
            return (
              <button
                key={mode.id}
                onClick={() => setSelectedDifficulty(mode.id)}
                className={`p-4 rounded-2xl border text-left transition-all cursor-pointer relative ${
                  isSelected
                    ? 'bg-indigo-950/70 border-indigo-500 ring-2 ring-indigo-500/30 shadow-lg'
                    : 'bg-slate-800/40 border-slate-700/60 hover:bg-slate-800/80 text-slate-300'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className={`font-extrabold text-sm ${isSelected ? 'text-white' : 'text-slate-200'}`}>
                    {mode.label}
                  </span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                    isSelected
                      ? 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40'
                      : 'bg-slate-800 text-slate-400 border-slate-700'
                  }`}>
                    {mode.badge}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  {mode.tagline}
                </p>
                {isSelected && (
                  <div className="mt-2 flex items-center gap-1 text-[11px] font-bold text-indigo-400">
                    <Check className="w-3 h-3" />
                    <span>Active Preparation Mode</span>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Target Selectors: Company & Role */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Company Selector Box */}
        <div className="lg:col-span-6 bg-slate-900/80 border border-slate-800 rounded-3xl p-5 shadow-lg space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-white font-bold text-sm">
              <Building2 className="w-4 h-4 text-indigo-400" />
              <span>Select Target Company ({companies.length} Verified)</span>
            </div>
            {selectedCompany && (
              <span className="text-xs bg-indigo-500/20 text-indigo-300 px-2.5 py-0.5 rounded-full border border-indigo-500/30 font-semibold truncate max-w-[180px]">
                {selectedCompany.name}
              </span>
            )}
          </div>

          {/* Hiring Category filter chips */}
          <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs">
            {['all', ...availableCategories].map((cat) => (
              <button
                key={cat}
                onClick={() => { setActiveHiringCategory(cat); setCompanyPage(1); }}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  activeHiringCategory === cat
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'bg-slate-800/80 text-slate-400 hover:text-slate-200'
                }`}
              >
                {cat === 'all' ? 'All Categories' : cat}
              </button>
            ))}
          </div>

          {/* Search bar & Industry dropdown */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
            <div className="sm:col-span-8 relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search TCS, Google, Zoho, Microsoft, etc..."
                value={companySearch}
                onChange={(e) => { setCompanySearch(e.target.value); setCompanyPage(1); }}
                className="w-full bg-slate-800/90 border border-slate-700/80 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500"
              />
            </div>
            <div className="sm:col-span-4">
              <select
                value={activeIndustry}
                onChange={(e) => { setActiveIndustry(e.target.value); setCompanyPage(1); }}
                className="w-full bg-slate-800/90 border border-slate-700/80 rounded-xl px-2.5 py-2 text-xs text-slate-300 focus:outline-none focus:border-indigo-500"
              >
                <option value="all">All Industries</option>
                {availableIndustries.map(ind => (
                  <option key={ind} value={ind}>{ind}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Company Mini Grid / List */}
          {filteredCompanies.length === 0 ? (
            <div className="p-8 text-center text-slate-400 text-xs bg-slate-800/30 rounded-2xl border border-slate-700/50 space-y-2">
              <p>No companies found matching "{companySearch}".</p>
              <button
                onClick={() => { setCompanySearch(''); setActiveHiringCategory('all'); setActiveIndustry('all'); }}
                className="px-3 py-1 bg-indigo-600 text-white rounded-lg text-xs font-semibold hover:bg-indigo-500 cursor-pointer"
              >
                Reset Search & Filters
              </button>
            </div>
          ) : (
            <div className="space-y-2">
              <div className="max-h-60 overflow-y-auto space-y-2 pr-1 scrollbar-thin">
                {paginatedCompanies.map((c) => {
                  const isSelected = selectedCompany?.slug === c.slug || selectedCompany?.name === c.name;
                  return (
                    <div
                      key={c.slug || c.name}
                      onClick={() => setSelectedCompany(c)}
                      className={`p-3 rounded-xl border cursor-pointer transition-all flex items-center justify-between gap-3 ${
                        isSelected
                          ? 'bg-indigo-950/70 border-indigo-500 text-white shadow-md'
                          : 'bg-slate-800/40 border-slate-700/60 text-slate-300 hover:bg-slate-800/80'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-600 to-blue-600 text-white font-bold text-xs flex items-center justify-center shrink-0">
                          {c.name.substring(0, 2).toUpperCase()}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="font-bold text-xs text-white truncate">{c.name}</span>
                            {c.verificationStatus === 'Verified' && (
                              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" title="Verified Information" />
                            )}
                          </div>
                          <span className="text-[10px] text-slate-400 truncate block">
                            {c.industry} • {c.headquarters}
                          </span>
                        </div>
                      </div>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-indigo-300 shrink-0 font-medium border border-slate-700">
                        {c.hiringCategory}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Company Pagination Controls */}
              <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                <span>
                  Showing {Math.min(filteredCompanies.length, (companyPage - 1) * companiesPerPage + 1)}-{Math.min(filteredCompanies.length, companyPage * companiesPerPage)} of {filteredCompanies.length}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setCompanyPage(prev => Math.max(1, prev - 1))}
                    disabled={companyPage === 1}
                    className="p-1 rounded bg-slate-800 text-slate-300 hover:bg-slate-700 disabled:opacity-40 cursor-pointer"
                    title="Previous page"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="px-2 text-[11px] font-semibold text-slate-300">
                    {companyPage} / {totalCompanyPages}
                  </span>
                  <button
                    onClick={() => setCompanyPage(prev => Math.min(totalCompanyPages, prev + 1))}
                    disabled={companyPage >= totalCompanyPages}
                    className="p-1 rounded bg-slate-800 text-slate-300 hover:bg-slate-700 disabled:opacity-40 cursor-pointer"
                    title="Next page"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Role Selector Box */}
        <div className="lg:col-span-6 bg-slate-900/80 border border-slate-800 rounded-3xl p-5 shadow-lg space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-white font-bold text-sm">
              <Briefcase className="w-4 h-4 text-emerald-400" />
              <span>Select Job Role ({roles.length} Available across 5 Families)</span>
            </div>
            {selectedRole && (
              <span className="text-xs bg-emerald-500/20 text-emerald-300 px-2.5 py-0.5 rounded-full border border-emerald-500/30 font-semibold truncate max-w-[180px]">
                {selectedRole.title}
              </span>
            )}
          </div>

          {/* Job Family Selector */}
          <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs">
            {['all', ...availableJobFamilies].map((fam) => (
              <button
                key={fam}
                onClick={() => setActiveJobFamily(fam === 'all' ? '' : fam)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  (activeJobFamily === fam || (fam === 'all' && !activeJobFamily))
                    ? 'bg-emerald-600 text-white shadow-md'
                    : 'bg-slate-800/80 text-slate-400 hover:text-slate-200'
                }`}
              >
                {fam === 'all' ? 'All Roles' : fam}
              </button>
            ))}
          </div>

          {/* Role Search */}
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search Software Engineer, Java, Python, QA, Cloud, SDE..."
              value={roleSearch}
              onChange={(e) => setRoleSearch(e.target.value)}
              className="w-full bg-slate-800/90 border border-slate-700/80 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500"
            />
          </div>

          {/* Role Mini Grid */}
          {filteredRoles.length === 0 ? (
            <div className="p-8 text-center text-slate-400 text-xs bg-slate-800/30 rounded-2xl border border-slate-700/50 space-y-2">
              <p>No job roles found matching "{roleSearch}".</p>
              <button
                onClick={() => { setRoleSearch(''); setActiveJobFamily(''); }}
                className="px-3 py-1 bg-emerald-600 text-white rounded-lg text-xs font-semibold hover:bg-emerald-500 cursor-pointer"
              >
                Reset Role Search
              </button>
            </div>
          ) : (
            <div className="max-h-68 overflow-y-auto space-y-2 pr-1 scrollbar-thin">
              {filteredRoles.map((r) => {
                const isSelected = selectedRole?.slug === r.slug || selectedRole?.title === r.title;
                return (
                  <div
                    key={r.slug || r.title}
                    onClick={() => setSelectedRole(r)}
                    className={`p-3 rounded-xl border cursor-pointer transition-all flex items-center justify-between gap-3 ${
                      isSelected
                        ? 'bg-emerald-950/70 border-emerald-500 text-white shadow-md'
                        : 'bg-slate-800/40 border-slate-700/60 text-slate-300 hover:bg-slate-800/80'
                    }`}
                  >
                    <div className="min-w-0">
                      <span className="font-bold text-xs text-white block truncate">{r.title}</span>
                      <span className="text-[10px] text-slate-400 truncate block">
                        {(r.requiredSkills || []).slice(0, 3).join(', ')}
                      </span>
                    </div>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-emerald-300 shrink-0 font-medium border border-slate-700">
                      {r.jobFamily}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Loading state indicator */}
      {workspaceLoading && (
        <div className="py-12 text-center text-slate-400 text-sm">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-indigo-500 mb-2"></div>
          <p>
            Generating <strong>{selectedDifficulty}</strong> preparation content for <strong>{selectedCompany?.name}</strong> + <strong>{selectedRole?.title}</strong>...
          </p>
        </div>
      )}

      {/* Preparation Overview & Workspace Display */}
      {workspace && !workspaceLoading && (
        <div className="space-y-6">
          {/* Preparation Overview Box */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 lg:p-8 shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-8 space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs bg-indigo-500/20 text-indigo-300 px-3 py-1 rounded-full font-bold border border-indigo-500/30">
                    {workspace.company.industry}
                  </span>
                  <span className={`text-xs px-3 py-1 rounded-full font-extrabold border ${
                    selectedDifficulty === 'Beginner / Fresher'
                      ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                      : selectedDifficulty === 'Easy'
                        ? 'bg-blue-500/20 text-blue-300 border-blue-500/40'
                        : selectedDifficulty === 'Intermediate'
                          ? 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40'
                          : 'bg-purple-500/20 text-purple-300 border-purple-500/40'
                  }`}>
                    {selectedDifficulty} Mode
                  </span>
                  {isFresherFriendly && (
                    <span className="text-xs bg-emerald-500/10 text-emerald-300 px-2.5 py-0.5 rounded-full border border-emerald-500/30 font-semibold flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                      Fresher-Friendly
                    </span>
                  )}
                  {workspace.company.careersUrl && (
                    <a
                      href={workspace.company.careersUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1 font-semibold transition-colors"
                    >
                      <span>Official Careers Portal</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>

                <h2 className="text-2xl lg:text-3xl font-extrabold text-white">
                  {workspace.company.name} • {workspace.role.title}
                </h2>
                <p className="text-xs lg:text-sm text-slate-300 leading-relaxed max-w-3xl">
                  {workspace.overview?.difficultyDescription || workspace.role.overview}
                </p>

                {/* Quick Info bar */}
                <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-slate-400">
                  <span>Headquarters: <strong className="text-slate-200">{workspace.company.headquarters}</strong></span>
                  <span>•</span>
                  <span>Hiring Stages: <strong className="text-indigo-300">{(workspace.company.interviewStages || []).length} Rounds</strong></span>
                  <span>•</span>
                  <span>Verification: <strong className="text-emerald-400">{workspace.company.verificationStatus}</strong></span>
                </div>
              </div>

              {/* Dynamic Readiness Score Gauge */}
              <div className="lg:col-span-4 bg-gradient-to-br from-slate-800/90 to-slate-900/90 border border-slate-700/70 rounded-2xl p-5 text-center shadow-lg">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1">
                  Your Preparation Readiness
                </span>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-4xl lg:text-5xl font-black text-indigo-400">
                    {currentReadinessScore}%
                  </span>
                </div>
                <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-indigo-500/10 text-indigo-300 border border-indigo-500/30">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>{workspace.skillGapAnalysis.readinessLevel}</span>
                </div>
                <p className="text-[11px] text-slate-400 mt-2 leading-relaxed">
                  {workspace.skillGapAnalysis.readinessAdvisory}
                </p>
              </div>
            </div>

            {/* Interactive Candidate Skill Gap Checklist */}
            <div className="mt-6 pt-6 border-t border-slate-800">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <ListChecks className="w-4 h-4 text-indigo-400" />
                  <h4 className="font-bold text-white text-sm">Interactive Skill Gap Checklist</h4>
                </div>
                <span className="text-xs text-slate-400">
                  Check off skills as you review them to raise your readiness score
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Required Skills */}
                <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-4">
                  <span className="text-xs font-bold text-slate-300 block mb-2">
                    Core Required Skills ({workspace.role.requiredSkills.length})
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {workspace.role.requiredSkills.map((skill) => {
                      const isChecked = checkedSkills.some(s => s.toLowerCase() === skill.toLowerCase());
                      const isProfileMatched = workspace.skillGapAnalysis.matchedSkills.some(s => s.toLowerCase() === skill.toLowerCase());
                      return (
                        <button
                          key={skill}
                          onClick={() => handleToggleSkill(skill)}
                          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all cursor-pointer ${
                            isChecked
                              ? 'bg-emerald-950/60 border-emerald-500/80 text-emerald-300'
                              : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          {isChecked ? <CheckSquare className="w-3.5 h-3.5 text-emerald-400" /> : <Square className="w-3.5 h-3.5 text-slate-500" />}
                          <span>{skill}</span>
                          {isProfileMatched && (
                            <span className="text-[9px] bg-emerald-500/20 text-emerald-400 px-1 py-0.2 rounded font-bold">
                              Profile
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Tools & Frameworks */}
                <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-4">
                  <span className="text-xs font-bold text-slate-300 block mb-2">
                    Tools & Technologies ({workspace.role.toolsAndTechnologies.length})
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {workspace.role.toolsAndTechnologies.map((tool) => {
                      const isChecked = checkedSkills.some(s => s.toLowerCase() === tool.toLowerCase());
                      return (
                        <button
                          key={tool}
                          onClick={() => handleToggleSkill(tool)}
                          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all cursor-pointer ${
                            isChecked
                              ? 'bg-indigo-950/60 border-indigo-500/80 text-indigo-300'
                              : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          {isChecked ? <CheckSquare className="w-3.5 h-3.5 text-indigo-400" /> : <Square className="w-3.5 h-3.5 text-slate-500" />}
                          <span>{tool}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex border-b border-slate-800 gap-2 overflow-x-auto scrollbar-none pb-1">
            {[
              { id: 'stages', label: '1. Hiring Stages & Rubric', icon: Layers },
              { id: 'competencies', label: '2. Role Competencies', icon: Award },
              { id: 'roadmap', label: '3. Tailored Roadmap', icon: BookOpen },
              { id: 'questions', label: `4. Question Bank (${selectedDifficulty})`, icon: HelpCircle },
              { id: 'projects', label: '5. Projects & Scenarios', icon: Code },
              { id: 'notes', label: '6. Personal Notes', icon: Save }
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-3 text-xs lg:text-sm font-bold rounded-t-xl transition-all cursor-pointer whitespace-nowrap border-b-2 ${
                    isActive
                      ? 'border-indigo-500 text-white bg-slate-900/80 shadow'
                      : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-indigo-400' : 'text-slate-500'}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* TAB 1: Interview Stages & Hiring Rubric */}
          {activeTab === 'stages' && (
            <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 lg:p-8 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-white">Interview Stages at {workspace.company.name}</h3>
                  <p className="text-xs text-slate-400 mt-1">Verified round progression and evaluation criteria</p>
                </div>
                <span className="text-xs bg-indigo-500/20 text-indigo-300 px-3 py-1 rounded-full border border-indigo-500/30 font-semibold">
                  {workspace.company.interviewStages.length} Verified Stages
                </span>
              </div>

              <div className="space-y-4">
                {workspace.company.interviewStages.map((stage, idx) => (
                  <div key={idx} className="bg-slate-800/40 border border-slate-700/60 rounded-xl p-5 hover:border-slate-600 transition-all">
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div className="flex items-center gap-3">
                        <span className="w-8 h-8 rounded-xl bg-indigo-600/30 border border-indigo-500/40 text-indigo-300 flex items-center justify-center text-xs font-extrabold shrink-0">
                          {idx + 1}
                        </span>
                        <div>
                          <h4 className="font-bold text-white text-sm">{stage.stageName}</h4>
                          <span className="text-[11px] text-indigo-400 font-medium">{workspace.company.name} Hiring Process</span>
                        </div>
                      </div>
                      {stage.duration && (
                        <span className="text-xs text-slate-400 flex items-center gap-1 bg-slate-800 px-2.5 py-1 rounded-lg">
                          <Clock className="w-3.5 h-3.5 text-slate-400" />
                          {stage.duration}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-300 ml-11 leading-relaxed">{stage.description}</p>
                  </div>
                ))}
              </div>

              {/* Reported Topics & Tech Stacks */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-slate-800">
                <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-4">
                  <h4 className="font-bold text-white text-xs mb-2">Frequently Reported Interview Themes:</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {(workspace.company.reportedTopics || []).map((t, idx) => (
                      <span key={idx} className="text-xs bg-slate-800 text-indigo-300 px-2.5 py-1 rounded-md border border-slate-700">
                        • {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-4">
                  <h4 className="font-bold text-white text-xs mb-2">Core Tech Stacks & Platforms:</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {(workspace.company.techAreas || []).map((t, idx) => (
                      <span key={idx} className="text-xs bg-slate-800 text-emerald-300 px-2.5 py-1 rounded-md border border-slate-700">
                        • {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Role Knowledge Base & Competencies */}
          {activeTab === 'competencies' && (
            <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 lg:p-8 space-y-6">
              <div>
                <h3 className="text-xl font-bold text-white">{workspace.role.title} Competency Matrix</h3>
                <p className="text-xs text-slate-400 mt-1">Expectations by seniority level for technical assessments</p>
              </div>

              {/* Competency Levels Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {['beginner', 'intermediate', 'advanced'].map((lvl) => {
                  const comp = workspace.role.competencyLevels?.[lvl];
                  if (!comp) return null;
                  const label = lvl === 'beginner' ? 'Foundational / Junior' : lvl === 'intermediate' ? 'Mid-Level / Autonomous' : 'Senior / Staff';
                  const badgeColor = lvl === 'beginner' ? 'bg-blue-500/20 text-blue-300 border-blue-500/30' : lvl === 'intermediate' ? 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30' : 'bg-purple-500/20 text-purple-300 border-purple-500/30';

                  return (
                    <div key={lvl} className="bg-slate-800/40 border border-slate-700/60 rounded-xl p-5 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${badgeColor}`}>
                          {label}
                        </span>
                        <span className="text-xs text-slate-400 font-semibold">{comp.targetYOE}</span>
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed">{comp.description}</p>
                      
                      <div className="pt-2 border-t border-slate-700/50">
                        <span className="text-[11px] font-bold text-slate-400 block mb-1.5">Key Expectations:</span>
                        <ul className="space-y-1.5 text-xs text-slate-300">
                          {(comp.expectations || []).map((exp, eIdx) => (
                            <li key={eIdx} className="flex items-start gap-1.5">
                              <span className="text-indigo-400 mt-0.5">•</span>
                              <span>{exp}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Responsibilities & Core Fundamentals */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-slate-800">
                <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-4">
                  <h4 className="font-bold text-white text-xs mb-2">Core Fundamentals:</h4>
                  <ul className="space-y-1.5 text-xs text-slate-300">
                    {(workspace.role.coreFundamentals || []).map((f, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <span className="text-indigo-400">•</span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-4">
                  <h4 className="font-bold text-white text-xs mb-2">Primary Engineering Responsibilities:</h4>
                  <ul className="space-y-1.5 text-xs text-slate-300">
                    {(workspace.role.responsibilities || []).map((r, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <span className="text-emerald-400">•</span>
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: 3-Phase Roadmap (Adapted to Selected Difficulty!) */}
          {activeTab === 'roadmap' && (
            <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 lg:p-8 space-y-6">
              <div>
                <h3 className="text-xl font-bold text-white">
                  3-Phase Preparation Roadmap ({selectedDifficulty})
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Tailored milestone schedule for {workspace.company.name} + {workspace.role.title} at {selectedDifficulty} level
                </p>
              </div>

              <div className="space-y-6">
                {(workspace.roadmap || []).map((phase, pIdx) => (
                  <div key={pIdx} className="bg-slate-800/40 border border-slate-700/60 rounded-2xl p-6 relative">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                      <div className="flex items-center gap-3">
                        <span className="w-8 h-8 rounded-xl bg-indigo-600/30 border border-indigo-500/40 text-indigo-300 flex items-center justify-center font-bold text-xs shrink-0">
                          {pIdx + 1}
                        </span>
                        <div>
                          <h4 className="font-bold text-white text-base">{phase.phase}</h4>
                          <span className="text-xs text-indigo-400 font-medium">{phase.duration}</span>
                        </div>
                      </div>
                    </div>

                    {/* Topics Checklist */}
                    <div className="mb-4">
                      <span className="text-xs font-bold text-slate-400 block mb-2">Milestone Topics:</span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {(phase.topics || []).map((topic, tIdx) => {
                          const isDone = completedTopics.includes(topic);
                          return (
                            <div
                              key={tIdx}
                              onClick={() => handleToggleTopic(topic)}
                              className={`p-2.5 rounded-xl border text-xs flex items-center gap-2 cursor-pointer transition-all ${
                                isDone
                                  ? 'bg-emerald-950/40 border-emerald-500/60 text-emerald-300'
                                  : 'bg-slate-800/60 border-slate-700/60 text-slate-300 hover:bg-slate-800'
                              }`}
                            >
                              {isDone ? <CheckSquare className="w-4 h-4 text-emerald-400 shrink-0" /> : <Square className="w-4 h-4 text-slate-500 shrink-0" />}
                              <span className="leading-snug">{topic}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Company Rounds in Phase 3 */}
                    {phase.companyRounds && phase.companyRounds.length > 0 && (
                      <div className="p-4 rounded-xl bg-indigo-950/30 border border-indigo-500/30 mb-3">
                        <span className="text-xs font-bold text-indigo-300 block mb-1">
                          Tailored {workspace.company.name} Round Focus:
                        </span>
                        <ul className="space-y-1 text-xs text-slate-300">
                          {phase.companyRounds.map((cr, cIdx) => (
                            <li key={cIdx} className="flex items-start gap-1.5">
                              <span className="text-indigo-400">•</span>
                              <span>{cr}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Milestones */}
                    {(phase.milestones || []).length > 0 && (
                      <div className="pt-3 border-t border-slate-700/50 flex flex-wrap gap-2 items-center text-xs text-slate-400">
                        <span className="font-semibold text-slate-300">Deliverable:</span>
                        {phase.milestones.map((ms, mIdx) => (
                          <span key={mIdx} className="bg-slate-800 px-2.5 py-1 rounded-md text-slate-300 border border-slate-700">
                            ✓ {ms}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: Categorized Interview Question Bank (Respecting Selected Difficulty) */}
          {activeTab === 'questions' && (
            <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 lg:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-xl font-bold text-white">Interview Question Bank</h3>
                    <span className="text-xs bg-indigo-500/20 text-indigo-300 font-bold px-2.5 py-0.5 rounded-full border border-indigo-500/30">
                      {selectedDifficulty}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">
                    Questions, model answer strategies, and evaluation rubrics tailored to {selectedDifficulty} level
                  </p>
                </div>
                <button
                  onClick={handleGenerateQuestions}
                  disabled={generatingQuestions}
                  className="flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white rounded-xl text-xs font-bold shadow-md transition-all cursor-pointer disabled:opacity-50"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{generatingQuestions ? 'Synthesizing with AI...' : `Generate More ${selectedDifficulty} Questions`}</span>
                </button>
              </div>

              {/* Sub-Category Filter Tabs */}
              <div className="flex gap-2 border-b border-slate-800 pb-2 overflow-x-auto text-xs">
                {[
                  { id: 'technical', label: 'Technical Core', list: workspace.questionBank.technical },
                  { id: 'codingAndAlgorithms', label: 'Algorithms & Problem Solving', list: workspace.questionBank.codingAndAlgorithms },
                  { id: 'systemArchitecture', label: 'System Design & Architecture', list: workspace.questionBank.systemArchitecture },
                  { id: 'behavioralAndCulture', label: 'Behavioral & Leadership Fit', list: workspace.questionBank.behavioralAndCulture },
                  { id: 'practicalScenarios', label: 'Production Scenarios', list: workspace.questionBank.practicalScenarios }
                ].map((cat) => {
                  const count = (cat.list?.length || 0) + (activeQuestionCategory === cat.id ? extraGeneratedQuestions.length : 0);
                  const isCatActive = activeQuestionCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => setActiveQuestionCategory(cat.id)}
                      className={`px-3 py-1.5 rounded-lg font-semibold transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                        isCatActive
                          ? 'bg-indigo-600 text-white shadow-md'
                          : 'bg-slate-800/80 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <span>{cat.label}</span>
                      <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-slate-900/60 font-bold">
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Question Cards List */}
              {(() => {
                const baseList = workspace.questionBank[activeQuestionCategory] || [];
                const currentQuestions = [...baseList, ...extraGeneratedQuestions];

                if (currentQuestions.length === 0) {
                  return (
                    <div className="p-8 text-center text-slate-400 text-xs bg-slate-800/30 rounded-xl border border-slate-700/50 space-y-2">
                      <p>No sample questions loaded for this specific category.</p>
                      <button
                        onClick={handleGenerateQuestions}
                        className="px-3 py-1.5 bg-indigo-600 text-white rounded-lg text-xs font-semibold cursor-pointer"
                      >
                        Generate Dynamic {selectedDifficulty} Questions
                      </button>
                    </div>
                  );
                }

                return (
                  <div className="space-y-4">
                    {currentQuestions.map((q, qIdx) => {
                      const isExpanded = expandedQuestions[qIdx];
                      const isPracticed = completedQuestions.includes(q.question);

                      return (
                        <div
                          key={qIdx}
                          className={`rounded-2xl border transition-all ${
                            isPracticed
                              ? 'bg-slate-900/60 border-emerald-500/40'
                              : 'bg-slate-800/40 border-slate-700/60'
                          }`}
                        >
                          <div className="p-5">
                            <div className="flex items-start justify-between gap-3 mb-2">
                              <div className="flex items-center gap-2">
                                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                                  q.difficulty === 'Advanced'
                                    ? 'bg-rose-500/20 text-rose-300 border-rose-500/30'
                                    : q.difficulty === 'Intermediate'
                                      ? 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30'
                                      : q.difficulty === 'Easy'
                                        ? 'bg-blue-500/20 text-blue-300 border-blue-500/30'
                                        : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                                }`}>
                                  {q.difficulty || selectedDifficulty}
                                </span>
                                <span className="text-[11px] text-slate-400 font-medium">
                                  {q.topic || 'Core Concept'}
                                </span>
                              </div>

                              <button
                                onClick={() => handleToggleQuestion(q.question)}
                                className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                                  isPracticed
                                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                                    : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-slate-200'
                                }`}
                              >
                                {isPracticed ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Square className="w-3.5 h-3.5" />}
                                <span>{isPracticed ? 'Practiced' : 'Mark Practiced'}</span>
                              </button>
                            </div>

                            <p className="font-bold text-white text-sm leading-relaxed mb-3">
                              {q.question}
                            </p>

                            <button
                              onClick={() => setExpandedQuestions(prev => ({ ...prev, [qIdx]: !prev[qIdx] }))}
                              className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1 font-semibold cursor-pointer"
                            >
                              <span>{isExpanded ? 'Hide Answer Strategy' : 'View Model Answer & Evaluation Rubric'}</span>
                              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                            </button>
                          </div>

                          {/* Expandable Evaluation Rubric */}
                          {isExpanded && (
                            <div className="p-5 pt-0 border-t border-slate-700/50 space-y-3 bg-slate-900/40 rounded-b-2xl">
                              {q.explanation && (
                                <div className="pt-3">
                                  <span className="text-xs font-bold text-slate-300 block mb-1">What Distinguishes a Great Answer:</span>
                                  <p className="text-xs text-slate-300 leading-relaxed bg-slate-800/80 p-3 rounded-xl border border-slate-700/50">
                                    {q.explanation}
                                  </p>
                                </div>
                              )}

                              {q.expectedPoints && q.expectedPoints.length > 0 && (
                                <div>
                                  <span className="text-xs font-bold text-slate-300 block mb-1">Key Expected Technical Points:</span>
                                  <ul className="space-y-1 text-xs text-slate-300">
                                    {q.expectedPoints.map((pt, pIdx) => (
                                      <li key={pIdx} className="flex items-start gap-1.5">
                                        <span className="text-emerald-400 font-bold">•</span>
                                        <span>{pt}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              )}

                              {q.followUp && (
                                <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200">
                                  <strong className="text-amber-400">Interviewer Follow-up: </strong>
                                  <span>{q.followUp}</span>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                );
              })()}
            </div>
          )}

          {/* TAB 5: Projects & Scenarios */}
          {activeTab === 'projects' && (
            <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 lg:p-8 space-y-6">
              <div>
                <h3 className="text-xl font-bold text-white">Suggested Portfolio Projects & Scenarios</h3>
                <p className="text-xs text-slate-400 mt-1">
                  Capstone project ideas and production problem-solving scenarios for {workspace.role.title}
                </p>
              </div>

              {/* Projects Grid */}
              <div className="space-y-4">
                <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider block">Suggested Portfolio Projects</span>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {(workspace.role.practicalProjects || []).map((proj, pIdx) => (
                    <div key={pIdx} className="bg-slate-800/40 border border-slate-700/60 rounded-xl p-5 space-y-3">
                      <div className="flex items-center gap-2">
                        <FolderGit2 className="w-4 h-4 text-indigo-400" />
                        <h4 className="font-bold text-white text-sm">{proj.title}</h4>
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed">{proj.description}</p>
                      
                      <div className="pt-2">
                        <span className="text-[11px] font-semibold text-slate-400 block mb-1">Suggested Tech:</span>
                        <div className="flex flex-wrap gap-1">
                          {(proj.suggestedTech || []).map((tech, tIdx) => (
                            <span key={tIdx} className="text-[10px] bg-slate-900 text-indigo-300 px-2 py-0.5 rounded border border-slate-700">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="pt-2 border-t border-slate-700/50">
                        <span className="text-[11px] font-semibold text-slate-400 block mb-1">Key Deliverables:</span>
                        <ul className="space-y-1 text-xs text-slate-300">
                          {(proj.keyFeatures || []).map((feat, fIdx) => (
                            <li key={fIdx} className="flex items-start gap-1.5">
                              <span className="text-emerald-400">•</span>
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: Personal Notes */}
          {activeTab === 'notes' && (
            <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 lg:p-8 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-white">Your Preparation Notes</h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Private workspace for {workspace.company.name} + {workspace.role.title} ({selectedDifficulty}). Draft your STAR stories, architecture diagrams, and talking points.
                  </p>
                </div>
                <button
                  onClick={handleSaveNotes}
                  disabled={savingProgress}
                  className="flex items-center gap-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold shadow-md transition-all cursor-pointer disabled:opacity-50"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>{savingProgress ? 'Saving...' : 'Save Notes'}</span>
                </button>
              </div>

              <textarea
                value={personalNotes}
                onChange={(e) => setPersonalNotes(e.target.value)}
                placeholder="Write your STAR stories, notes on company products, system design architectures, and interview questions to ask the panel..."
                rows={12}
                className="w-full bg-slate-800/80 border border-slate-700 rounded-xl p-4 text-xs lg:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 font-mono leading-relaxed"
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
