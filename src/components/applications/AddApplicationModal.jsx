import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Modal from '../common/Modal';
import { calculateJobFit } from '../../utils/fitScoreCalculator';
import { useAuth } from '../../context/AuthContext';
import { resumeApi } from '../../services/api';
import { Sparkles, AlertCircle, FileText, Loader2 } from 'lucide-react';

export default function AddApplicationModal({
  isOpen,
  onClose,
  initialStatus = 'Applied',
  onAdd,
}) {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [resumes, setResumes] = useState([]);
  const [loadingResumes, setLoadingResumes] = useState(false);
  const [resumeError, setResumeError] = useState(null);

  const [formData, setFormData] = useState({
    company: '',
    jobTitle: '',
    jobUrl: '',
    location: 'Remote',
    salary: '',
    status: initialStatus,
    applicationDate: new Date().toISOString().split('T')[0],
    deadline: '',
    interviewDate: '',
    resumeId: '',
    resumeUsed: '',
    notes: '',
    jobDescription: '',
  });

  const [calculatedFit, setCalculatedFit] = useState(80);

  // Load user's real uploaded resumes from backend API when modal opens
  useEffect(() => {
    let isMounted = true;

    const fetchUserResumes = async () => {
      if (!isOpen || !isAuthenticated) return;
      try {
        setLoadingResumes(true);
        setResumeError(null);
        const res = await resumeApi.getResumes();
        if (isMounted) {
          const userResumes = Array.isArray(res?.resumes)
            ? res.resumes
            : Array.isArray(res?.data)
            ? res.data
            : Array.isArray(res)
            ? res
            : [];
          setResumes(userResumes);

          // If active resume exists, default to it; otherwise default to first resume if available
          const active = userResumes.find((r) => r.isActive) || userResumes[0];
          if (active) {
            const activeId = active.id || active._id;
            const activeName = active.fileName || active.title || 'Resume.pdf';
            setFormData((prev) => ({
              ...prev,
              resumeId: activeId,
              resumeUsed: activeName,
            }));
          } else {
            setFormData((prev) => ({
              ...prev,
              resumeId: '',
              resumeUsed: '',
            }));
          }
        }
      } catch (err) {
        console.error('Failed to load user resumes for application modal:', err);
        if (isMounted) {
          setResumeError('Could not load resumes');
          setResumes([]);
        }
      } finally {
        if (isMounted) {
          setLoadingResumes(false);
        }
      }
    };

    if (isOpen) {
      setFormData({
        company: '',
        jobTitle: '',
        jobUrl: '',
        location: 'Remote',
        salary: '',
        status: initialStatus || 'Applied',
        applicationDate: new Date().toISOString().split('T')[0],
        deadline: '',
        interviewDate: '',
        resumeId: '',
        resumeUsed: '',
        notes: '',
        jobDescription: '',
      });
      fetchUserResumes();
    }

    return () => {
      isMounted = false;
    };
  }, [isOpen, isAuthenticated, initialStatus]);

  useEffect(() => {
    if (initialStatus) {
      setFormData((prev) => ({ ...prev, status: initialStatus }));
    }
  }, [initialStatus]);

  const handleJdChange = (e) => {
    const text = e.target.value;
    setFormData((prev) => ({ ...prev, jobDescription: text }));
    if (text.length > 30) {
      const userSkills = Array.isArray(user?.skills) ? user.skills : [];
      const userProjects = Array.isArray(user?.projects) ? user.projects : [];
      if (userSkills.length > 0) {
        const fit = calculateJobFit(text, userSkills, userProjects);
        if (fit) {
          setCalculatedFit(fit.overallScore);
        }
      }
    }
  };

  const handleResumeChange = (e) => {
    const selectedId = e.target.value;
    if (!selectedId) {
      setFormData((prev) => ({
        ...prev,
        resumeId: '',
        resumeUsed: '',
      }));
    } else {
      const selected = resumes.find((r) => (r.id || r._id) === selectedId);
      setFormData((prev) => ({
        ...prev,
        resumeId: selectedId,
        resumeUsed: selected ? (selected.fileName || selected.title || 'Resume.pdf') : '',
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.company || !formData.jobTitle) return;

    onAdd({
      ...formData,
      resume: formData.resumeId || null,
      resumeId: formData.resumeId || null,
      fitScore: calculatedFit,
    });
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Track New Application"
      subtitle="Log a new job application and let CareerCompass AI calculate fit scores and track deadlines."
      maxWidth="max-w-2xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Company Name *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Google, Stripe, Linear"
              value={formData.company}
              onChange={(e) => setFormData({ ...formData, company: e.target.value })}
              className="w-full px-3.5 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:border-indigo-500 text-slate-900 dark:text-slate-100"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Job Title *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Software Engineer - Frontend"
              value={formData.jobTitle}
              onChange={(e) => setFormData({ ...formData, jobTitle: e.target.value })}
              className="w-full px-3.5 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:border-indigo-500 text-slate-900 dark:text-slate-100"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Status
            </label>
            <select
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              className="w-full px-3.5 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:border-indigo-500 text-slate-900 dark:text-slate-100"
            >
              <option value="Saved">Saved</option>
              <option value="Applied">Applied</option>
              <option value="Assessment">Assessment</option>
              <option value="Interview">Interview</option>
              <option value="Offer">Offer</option>
              <option value="Rejected">Rejected</option>
              <option value="Withdrawn">Withdrawn</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Location
            </label>
            <input
              type="text"
              placeholder="e.g. San Francisco (Hybrid)"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              className="w-full px-3.5 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:border-indigo-500 text-slate-900 dark:text-slate-100"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Salary Range
            </label>
            <input
              type="text"
              placeholder="e.g. $140,000 - $160,000"
              value={formData.salary}
              onChange={(e) => setFormData({ ...formData, salary: e.target.value })}
              className="w-full px-3.5 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:border-indigo-500 text-slate-900 dark:text-slate-100"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Application Date
            </label>
            <input
              type="date"
              value={formData.applicationDate}
              onChange={(e) => setFormData({ ...formData, applicationDate: e.target.value })}
              className="w-full px-3.5 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:border-indigo-500 text-slate-900 dark:text-slate-100"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Resume Used
              </label>
              {loadingResumes && (
                <span className="flex items-center gap-1 text-[11px] text-slate-400">
                  <Loader2 className="w-3 h-3 animate-spin" />
                  <span>Loading...</span>
                </span>
              )}
            </div>

            {loadingResumes ? (
              <div className="w-full px-3.5 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-400 flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin text-indigo-600 dark:text-indigo-400" />
                <span>Loading your uploaded resumes...</span>
              </div>
            ) : resumes.length === 0 ? (
              <div className="space-y-1.5">
                <select
                  disabled
                  value=""
                  className="w-full px-3.5 py-2 text-sm bg-slate-100 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-400 cursor-not-allowed"
                >
                  <option value="">No resumes uploaded yet</option>
                </select>
                <div className="flex items-start gap-1.5 p-2 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/40 rounded-xl text-[11px] text-amber-800 dark:text-amber-300">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                  <div>
                    <span>You haven't uploaded a resume yet. </span>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        navigate('/resume');
                      }}
                      className="font-semibold underline hover:text-amber-900 dark:hover:text-amber-100"
                    >
                      Upload one in Resume Intelligence
                    </button>
                    <span> to associate it with this application.</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-1">
                <select
                  value={formData.resumeId || ''}
                  onChange={handleResumeChange}
                  className="w-full px-3.5 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:border-indigo-500 text-slate-900 dark:text-slate-100"
                >
                  <option value="">None (No resume attached)</option>
                  {resumes.map((r) => {
                    const rId = r.id || r._id;
                    const displayName = r.title
                      ? `${r.title} ${r.fileName ? `(${r.fileName})` : ''}`
                      : r.fileName || 'Resume.pdf';
                    return (
                      <option key={rId} value={rId}>
                        {displayName} {r.isActive ? '— Active Primary' : ''}
                      </option>
                    );
                  })}
                </select>
                {formData.resumeUsed && (
                  <span className="flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400">
                    <FileText className="w-3 h-3 text-indigo-600 dark:text-indigo-400" />
                    <span>Selected: {formData.resumeUsed}</span>
                  </span>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Job Description Textarea with AI estimation */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Job Description (Optional for AI Match Analysis)
            </label>
            <span className="inline-flex items-center gap-1 text-[11px] text-indigo-600 dark:text-indigo-400 font-semibold">
              <Sparkles className="w-3 h-3" />
              Estimated Fit: {calculatedFit}%
            </span>
          </div>
          <textarea
            rows="3"
            placeholder="Paste snippet or full job description to trigger instant skill match calculation..."
            value={formData.jobDescription}
            onChange={handleJdChange}
            className="w-full px-3.5 py-2 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:border-indigo-500 text-slate-900 dark:text-slate-100 resize-none font-mono"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Personal Notes
          </label>
          <input
            type="text"
            placeholder="e.g. Referred by MIT alumni, need to follow up in 5 days"
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            className="w-full px-3.5 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:border-indigo-500 text-slate-900 dark:text-slate-100"
          />
        </div>

        {/* Submit Actions */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2 text-xs sm:text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-xs transition-all"
          >
            Save Application
          </button>
        </div>
      </form>
    </Modal>
  );
}
