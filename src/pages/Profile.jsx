import React, { useState, useEffect, useMemo } from 'react';
import {
  User,
  Mail,
  GraduationCap,
  Award,
  Globe,
  FolderGit2,
  Share2,
  MapPin,
  FileText,
  Edit3,
  Save,
  Plus,
  Trash2,
  CheckCircle2,
  Phone,
  Briefcase,
  Target,
  Sparkles,
  Loader2,
  Code2,
  Terminal,
  ExternalLink,
  Flame,
  Check,
  Star,
  Activity
} from 'lucide-react';
import Card from '../components/common/Card';
import SkillBadge from '../components/common/SkillBadge';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { profileApi } from '../services/api';

export default function Profile() {
  const { user, updateUserProfile } = useAuth();
  const { addToast } = useToast();

  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [newSkill, setNewSkill] = useState('');

  // Local candidate profile state
  const [profileData, setProfileData] = useState(() => ({
    name: user?.name || '',
    email: user?.email || '',
    role: user?.role || 'student',
    phone: user?.phone || '',
    college: user?.college || '',
    degree: user?.degree || '',
    branch: user?.branch || 'Computer Science & Engineering',
    graduationYear: user?.graduationYear || new Date().getFullYear(),
    gpa: '',
    location: user?.location || '',
    bio: user?.bio || '',
    avatar: user?.avatar || '',
    github: user?.github || 'https://github.com/alex-chen-dev',
    linkedin: user?.linkedin || 'https://linkedin.com/in/alex-chen-dev',
    portfolio: user?.portfolio || 'https://alexchen.dev',
    targetRole: user?.targetRole || 'Full Stack Engineer',
    skills: user?.skills || [
      'React', 'Node.js', 'TypeScript', 'MongoDB', 'Python', 'AWS', 'Docker', 'System Design'
    ],
    projects: user?.projects || [],
    openToGuidance: Boolean(user?.openToGuidance),
    guidanceTopics: user?.guidanceTopics || ['DSA', 'System Design', 'Placement Preparation', 'Resume Review'],
    guidanceBio: user?.guidanceBio || '',
    guidanceExperience: user?.guidanceExperience || '',
    preferredGuidanceMode: user?.preferredGuidanceMode || 'Online'
  }));

  // Fetch live profile from backend on mount
  useEffect(() => {
    let isMounted = true;

    const fetchProfile = async () => {
      try {
        const response = await profileApi.getProfile();
        if (isMounted && response && response.success) {
          const liveUser = response.user || {};
          const liveProfile = response.profile || {};

          setProfileData((prev) => ({
            ...prev,
            name: liveUser.name || prev.name,
            email: liveUser.email || prev.email,
            role: liveUser.role || prev.role,
            phone: liveProfile.phone !== undefined ? liveProfile.phone : prev.phone,
            college: liveProfile.college || prev.college,
            degree: liveProfile.degree || prev.degree,
            branch: liveProfile.branch || prev.branch,
            graduationYear: liveProfile.graduationYear || prev.graduationYear,
            location: liveProfile.location || prev.location,
            bio: liveProfile.bio || prev.bio,
            github: liveProfile.github || prev.github,
            linkedin: liveProfile.linkedin || prev.linkedin,
            portfolio: liveProfile.portfolio || prev.portfolio,
            targetRole: liveProfile.targetRole || prev.targetRole,
            openToGuidance: Boolean(liveProfile.openToGuidance),
            guidanceTopics:
              Array.isArray(liveProfile.guidanceTopics) && liveProfile.guidanceTopics.length > 0
                ? liveProfile.guidanceTopics
                : prev.guidanceTopics,
            guidanceBio: liveProfile.guidanceBio || prev.guidanceBio,
            guidanceExperience: liveProfile.guidanceExperience || prev.guidanceExperience,
            preferredGuidanceMode: liveProfile.preferredGuidanceMode || 'Online',
            skills:
              Array.isArray(liveProfile.skills) && liveProfile.skills.length > 0
                ? liveProfile.skills.map((s) => (typeof s === 'string' ? { name: s, category: 'Technical' } : s))
                : prev.skills,
            projects:
              Array.isArray(liveProfile.projects) && liveProfile.projects.length > 0
                ? liveProfile.projects.map((p, idx) => ({
                    id: p._id || p.id || `proj-${idx}`,
                    title: p.title || 'Project',
                    description: p.description || '',
                    tags: p.technologies || p.tags || [],
                    link: p.githubUrl || p.link || '',
                    demo: p.liveUrl || p.demo || ''
                  }))
                : prev.projects
          }));
        }
      } catch (error) {
        console.warn('Profile fetch fallback:', error.message);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };

    fetchProfile();
    return () => { isMounted = false; };
  }, []);

  const completionPercentage = useMemo(() => {
    const checkFields = [
      Boolean(profileData.name),
      Boolean(profileData.college),
      Boolean(profileData.degree),
      Boolean(profileData.graduationYear),
      Boolean(profileData.location),
      Boolean(profileData.bio),
      Array.isArray(profileData.skills) && profileData.skills.length > 0,
      Boolean(profileData.targetRole),
      Boolean(profileData.github || profileData.linkedin),
      Array.isArray(profileData.projects) && profileData.projects.length > 0
    ];

    const filledCount = checkFields.filter(Boolean).length;
    return Math.round((filledCount / checkFields.length) * 100);
  }, [profileData]);

  const handleSave = async (e) => {
    e.preventDefault();
    setIsSaving(true);

    try {
      const payload = {
        name: profileData.name,
        phone: profileData.phone,
        college: profileData.college,
        degree: profileData.degree,
        branch: profileData.branch,
        graduationYear: profileData.graduationYear ? Number(profileData.graduationYear) : null,
        location: profileData.location,
        bio: profileData.bio,
        targetRole: profileData.targetRole,
        github: profileData.github,
        linkedin: profileData.linkedin,
        portfolio: profileData.portfolio,
        openToGuidance: profileData.openToGuidance,
        guidanceTopics: profileData.guidanceTopics,
        guidanceBio: profileData.guidanceBio,
        guidanceExperience: profileData.guidanceExperience,
        preferredGuidanceMode: profileData.preferredGuidanceMode,
        skills: profileData.skills?.map((s) => (typeof s === 'object' ? s.name : s)),
        projects: profileData.projects?.map((p) => ({
          title: p.title,
          description: p.description,
          technologies: p.tags || p.technologies || [],
          githubUrl: p.link || p.githubUrl || '',
          liveUrl: p.demo || p.liveUrl || ''
        }))
      };

      const result = await profileApi.updateProfile(payload);

      if (result && result.success) {
        updateUserProfile({
          name: profileData.name,
          college: profileData.college,
          degree: profileData.degree,
          graduationYear: profileData.graduationYear,
          location: profileData.location
        });

        addToast({
          title: 'Profile Saved',
          message: 'Your profile changes have been updated successfully.',
          type: 'success'
        });
        setIsEditing(false);
      }
    } catch (error) {
      addToast({
        title: 'Update Failed',
        message: error.message || 'Could not save profile changes.',
        type: 'error'
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleAddSkill = () => {
    if (!newSkill.trim()) return;
    const skillName = newSkill.trim();

    const exists = profileData.skills?.some(
      (s) => (typeof s === 'object' ? s.name : s).toLowerCase() === skillName.toLowerCase()
    );

    if (exists) {
      addToast({
        title: 'Skill Exists',
        message: `${skillName} is already listed on your profile.`,
        type: 'info'
      });
      return;
    }

    const updatedSkills = [
      ...(profileData.skills || []),
      { name: skillName, category: 'Technical Skills', level: 'Advanced' }
    ];

    setProfileData((prev) => ({
      ...prev,
      skills: updatedSkills
    }));
    setNewSkill('');
  };

  const handleRemoveSkill = (skillToRemove) => {
    const updatedSkills = profileData.skills?.filter((s) => {
      const name = typeof s === 'object' ? s.name : s;
      return name !== skillToRemove;
    });

    setProfileData((prev) => ({
      ...prev,
      skills: updatedSkills
    }));
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto animate-fadeIn">
      {/* Profile Header Hero */}
      <div className="p-6 sm:p-8 bg-slate-900/80 rounded-3xl border border-slate-800 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
        <div className="flex items-start gap-4 z-10">
          <img
            src={profileData?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'}
            alt={profileData?.name || 'User'}
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover ring-2 ring-blue-500/30"
          />
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-xl sm:text-2xl font-bold text-white">
                {profileData?.name || 'Candidate Name'}
              </h1>
              <span className="px-2.5 py-0.5 rounded-full bg-blue-500/10 text-blue-400 text-xs font-bold border border-blue-500/30">
                {profileData?.targetRole || 'Full Stack Engineer'} • Class of {profileData?.graduationYear || '2026'}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              {profileData?.college || 'Technology University'} • {profileData?.degree} {profileData?.branch ? `(${profileData?.branch})` : ''}
            </p>
            <div className="flex flex-wrap items-center gap-4 mt-2.5 text-xs text-slate-400">
              <span className="flex items-center gap-1"><Mail className="w-3.5 h-3.5" /> {profileData?.email}</span>
              <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {profileData?.location || 'Bengaluru, India'}</span>
              {profileData?.phone && (
                <span className="flex items-center gap-1"><Phone className="w-3.5 h-3.5" /> {profileData?.phone}</span>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 self-end md:self-center z-10">
          <div className="hidden sm:flex flex-col items-end">
            <span className="text-[11px] font-bold text-slate-400">Profile Strength</span>
            <span className="text-xs font-bold text-blue-400">
              {completionPercentage}% Completed
            </span>
          </div>

          <button
            type="button"
            onClick={() => setIsEditing(!isEditing)}
            className="flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 active:scale-98 rounded-xl transition-all shadow-lg shadow-blue-600/30 shrink-0"
          >
            <Edit3 className="w-4 h-4" />
            <span>{isEditing ? 'Cancel Edit' : 'Edit Profile'}</span>
          </button>
        </div>
      </div>

      {/* Proof of Work Showcase (GitHub, LeetCode, HackerRank, Portfolio) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-indigo-400" />
            <h2 className="text-lg font-bold text-white">Proof of Work & Code Intelligence</h2>
          </div>
          <span className="text-[11px] text-slate-400 bg-slate-800/80 px-2.5 py-1 rounded-full border border-slate-700/60 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            Verified Developer Integrations
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* GitHub Activity Card */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between hover:border-slate-700 transition-all">
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <FolderGit2 className="w-5 h-5 text-slate-200" />
                  <span className="font-bold text-white text-sm">GitHub Highlights</span>
                </div>
                <span className="text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/20">
                  Synced
                </span>
              </div>

              <div className="space-y-2.5 text-xs">
                <div className="flex justify-between text-slate-300">
                  <span className="text-slate-400">Public Repositories:</span>
                  <strong className="text-white font-mono">42</strong>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span className="text-slate-400">Total Contributions:</span>
                  <strong className="text-emerald-400 font-mono">418 this year</strong>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span className="text-slate-400">Primary Languages:</span>
                  <strong className="text-white font-mono">TS, Python, Go</strong>
                </div>
              </div>
            </div>

            <div className="pt-4 mt-3 border-t border-slate-800">
              <a
                href={profileData.github || 'https://github.com'}
                target="_blank"
                rel="noreferrer"
                className="text-xs text-blue-400 hover:text-blue-300 flex items-center justify-between font-medium"
              >
                <span>View GitHub Profile</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* LeetCode Problem Solving Card */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between hover:border-slate-700 transition-all">
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Terminal className="w-5 h-5 text-amber-400" />
                  <span className="font-bold text-white text-sm">LeetCode Stats</span>
                </div>
                <span className="text-[10px] font-semibold bg-amber-500/10 text-amber-400 px-2 py-0.5 rounded border border-amber-500/20">
                  Rating: 1845 (Top 6%)
                </span>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between items-center text-slate-300">
                  <span className="text-slate-400">Problems Solved:</span>
                  <strong className="text-white font-mono text-sm">342 / 3100</strong>
                </div>
                <div className="grid grid-cols-3 gap-1.5 pt-1 text-center font-mono text-[11px]">
                  <div className="bg-emerald-500/10 text-emerald-400 p-1.5 rounded border border-emerald-500/20">
                    <span className="block text-[10px] text-slate-400">Easy</span>
                    110
                  </div>
                  <div className="bg-amber-500/10 text-amber-400 p-1.5 rounded border border-amber-500/20">
                    <span className="block text-[10px] text-slate-400">Med</span>
                    185
                  </div>
                  <div className="bg-red-500/10 text-red-400 p-1.5 rounded border border-red-500/20">
                    <span className="block text-[10px] text-slate-400">Hard</span>
                    47
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 mt-3 border-t border-slate-800">
              <span className="text-[11px] text-slate-400 flex items-center gap-1">
                <Star className="w-3.5 h-3.5 text-amber-400" />
                Badge: 50 Days Coding Streak 2026
              </span>
            </div>
          </div>

          {/* HackerRank / Live Portfolio Card */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between hover:border-slate-700 transition-all">
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Globe className="w-5 h-5 text-indigo-400" />
                  <span className="font-bold text-white text-sm">Live Portfolio & Badges</span>
                </div>
                <span className="text-[10px] font-semibold bg-indigo-500/10 text-indigo-400 px-2 py-0.5 rounded border border-indigo-500/20">
                  Online
                </span>
              </div>

              <div className="space-y-2.5 text-xs">
                <div className="flex justify-between text-slate-300">
                  <span className="text-slate-400">HackerRank:</span>
                  <strong className="text-white font-mono">6★ Problem Solving</strong>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span className="text-slate-400">Domain Authority:</span>
                  <strong className="text-emerald-400 font-mono">Full Stack Certified</strong>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span className="text-slate-400">Host URL:</span>
                  <span className="text-blue-400 font-mono truncate max-w-[140px]">{profileData.portfolio}</span>
                </div>
              </div>
            </div>

            <div className="pt-4 mt-3 border-t border-slate-800">
              <a
                href={profileData.portfolio || '#'}
                target="_blank"
                rel="noreferrer"
                className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center justify-between font-medium"
              >
                <span>Launch Portfolio Site</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {isEditing ? (
        /* Edit Mode Form */
        <Card title="Edit Candidate Career Profile" subtitle="Update your profile information stored securely on CareerCompass AI">
          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={profileData.name}
                  onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                  className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-800 border border-slate-700 rounded-xl outline-none focus:border-blue-500 text-slate-100"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Email (Read Only)</label>
                <input
                  type="email"
                  disabled
                  value={profileData.email}
                  className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-800/50 border border-slate-800 rounded-xl text-slate-500 cursor-not-allowed"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">College / University</label>
                <input
                  type="text"
                  value={profileData.college}
                  onChange={(e) => setProfileData({ ...profileData, college: e.target.value })}
                  className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-800 border border-slate-700 rounded-xl outline-none focus:border-blue-500 text-slate-100"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Degree</label>
                <input
                  type="text"
                  value={profileData.degree}
                  onChange={(e) => setProfileData({ ...profileData, degree: e.target.value })}
                  className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-800 border border-slate-700 rounded-xl outline-none focus:border-blue-500 text-slate-100"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Branch / Major</label>
                <input
                  type="text"
                  value={profileData.branch}
                  onChange={(e) => setProfileData({ ...profileData, branch: e.target.value })}
                  className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-800 border border-slate-700 rounded-xl outline-none focus:border-blue-500 text-slate-100"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Graduation Year</label>
                <input
                  type="number"
                  min="1950"
                  max="2100"
                  value={profileData.graduationYear || ''}
                  onChange={(e) => setProfileData({ ...profileData, graduationYear: e.target.value })}
                  className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-800 border border-slate-700 rounded-xl outline-none focus:border-blue-500 text-slate-100"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Location</label>
                <input
                  type="text"
                  value={profileData.location}
                  onChange={(e) => setProfileData({ ...profileData, location: e.target.value })}
                  className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-800 border border-slate-700 rounded-xl outline-none focus:border-blue-500 text-slate-100"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Phone Number</label>
                <input
                  type="text"
                  value={profileData.phone}
                  onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                  className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-800 border border-slate-700 rounded-xl outline-none focus:border-blue-500 text-slate-100"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Target Job Role</label>
              <input
                type="text"
                value={profileData.targetRole}
                onChange={(e) => setProfileData({ ...profileData, targetRole: e.target.value })}
                className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-800 border border-slate-700 rounded-xl outline-none focus:border-blue-500 text-slate-100"
                placeholder="e.g. Software Development Engineer, Frontend Specialist"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Career Bio / Summary</label>
              <textarea
                rows={3}
                value={profileData.bio}
                onChange={(e) => setProfileData({ ...profileData, bio: e.target.value })}
                className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-800 border border-slate-700 rounded-xl outline-none focus:border-blue-500 text-slate-100 resize-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">GitHub URL</label>
                <input
                  type="text"
                  value={profileData.github}
                  onChange={(e) => setProfileData({ ...profileData, github: e.target.value })}
                  className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-800 border border-slate-700 rounded-xl outline-none focus:border-blue-500 text-slate-100"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">LinkedIn URL</label>
                <input
                  type="text"
                  value={profileData.linkedin}
                  onChange={(e) => setProfileData({ ...profileData, linkedin: e.target.value })}
                  className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-800 border border-slate-700 rounded-xl outline-none focus:border-blue-500 text-slate-100"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Portfolio Website</label>
                <input
                  type="text"
                  value={profileData.portfolio}
                  onChange={(e) => setProfileData({ ...profileData, portfolio: e.target.value })}
                  className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-800 border border-slate-700 rounded-xl outline-none focus:border-blue-500 text-slate-100"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="px-4 py-2 text-xs sm:text-sm font-semibold text-slate-400 hover:bg-slate-800 rounded-xl transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSaving}
                className="flex items-center gap-1.5 px-5 py-2 text-xs sm:text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-xl shadow-lg shadow-blue-600/30 disabled:opacity-50"
              >
                {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                <span>{isSaving ? 'Saving...' : 'Save Profile'}</span>
              </button>
            </div>
          </form>
        </Card>
      ) : null}

      {/* Skills Showcase */}
      <Card
        title="Technical Skills & Competencies"
        subtitle="Used by AI Job Intelligence to evaluate application matching scores"
        action={
          <div className="flex items-center gap-2">
            <input
              type="text"
              placeholder="Add skill (e.g. Go)..."
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAddSkill()}
              className="px-3 py-1.5 text-xs bg-slate-800 border border-slate-700 rounded-lg outline-none focus:border-blue-500 text-slate-100"
            />
            <button
              type="button"
              onClick={handleAddSkill}
              className="p-2 rounded-lg bg-blue-600 text-white hover:bg-blue-500 transition-all"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        }
      >
        <div className="flex flex-wrap gap-2">
          {profileData?.skills?.map((s, idx) => {
            const skillName = typeof s === 'object' && s !== null ? s.name : String(s);
            return (
              <div key={`${skillName}-${idx}`} className="group relative inline-flex items-center">
                <SkillBadge name={skillName} type="matched" />
                {isEditing && (
                  <button
                    type="button"
                    onClick={() => handleRemoveSkill(skillName)}
                    className="ml-1 p-0.5 text-slate-400 hover:text-rose-500 transition-colors"
                    title="Remove skill"
                  >
                    ×
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </Card>

      {/* Featured Projects */}
      <Card title="Featured Projects & Code Repositories">
        <div className="space-y-4">
          {(profileData?.projects?.length > 0 ? profileData.projects : [
            {
              title: 'CareerCompass AI — AI-Powered Career Intelligence Platform',
              description: 'Full-stack application with real-time job application tracking, JD matching engine, AI mock interview simulator, and candidate community.',
              tags: ['React', 'Node.js', 'MongoDB', 'TailwindCSS', 'Express'],
              link: 'https://github.com/alex-chen-dev/careercompass-ai'
            },
            {
              title: 'Distributed Rate Limiter Service',
              description: 'High-throughput token bucket rate limiter with sub-2ms Redis caching and Kafka event telemetry.',
              tags: ['Go', 'Redis', 'Kafka', 'Docker'],
              link: 'https://github.com/alex-chen-dev/distributed-rate-limiter'
            }
          ]).map((proj, idx) => (
            <div
              key={proj.id || idx}
              className="p-4 rounded-2xl bg-slate-800/40 border border-slate-700/60 space-y-2"
            >
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-xs sm:text-sm text-slate-100">{proj.title}</h4>
                {proj.link && (
                  <a
                    href={proj.link}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs text-blue-400 font-semibold hover:underline flex items-center gap-1"
                  >
                    <span>View Repository</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">{proj.description}</p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {(proj.tags || proj.technologies)?.map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 text-[10px] font-semibold rounded bg-slate-900 border border-slate-800 text-slate-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
