import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ExternalLink,
  ChevronRight,
  Sparkles,
  Calendar,
  MapPin,
  Clock,
  Zap,
  MoreHorizontal,
  Trash2,
  CheckSquare,
  Square
} from 'lucide-react';
import StatusBadge from '../common/StatusBadge';
import FitScore from '../common/FitScore';
import { formatDate } from '../../utils/formatters';

export default function ApplicationTable({
  applications,
  selectedIds = [],
  onToggleSelect,
  onSelectAll,
  onStatusChange,
  onDelete,
}) {
  const navigate = useNavigate();
  const [activeMenuId, setActiveMenuId] = useState(null);

  if (!applications.length) {
    return null;
  }

  const allSelected = applications.length > 0 && selectedIds.length === applications.length;
  const stages = ['Saved', 'Applied', 'Screening', 'Interview', 'Offer', 'Rejected'];

  return (
    <div className="overflow-x-auto rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
      <table className="w-full text-left text-xs sm:text-sm">
        <thead className="bg-slate-50 dark:bg-slate-800/60 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800">
          <tr>
            <th className="py-3.5 px-3 sm:px-4 w-10">
              <button
                type="button"
                onClick={onSelectAll}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                {allSelected ? (
                  <CheckSquare className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                ) : (
                  <Square className="w-4 h-4" />
                )}
              </button>
            </th>
            <th className="py-3.5 px-4 sm:px-6">Company & Role</th>
            <th className="py-3.5 px-4">Match %</th>
            <th className="py-3.5 px-4">Stage</th>
            <th className="py-3.5 px-4 hidden md:table-cell">Location & Salary</th>
            <th className="py-3.5 px-4 hidden sm:table-cell">Timeline / Attention</th>
            <th className="py-3.5 px-4 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-medium text-slate-700 dark:text-slate-300">
          {applications.map((app) => {
            const isSelected = selectedIds.includes(app.id);
            const hasInterview = app.status === 'Interview' && (app.interviewDate || (app.interviewRounds && app.interviewRounds.length > 0));

            return (
              <tr
                key={app.id}
                onClick={() => navigate(`/applications/${app.id}`)}
                className={`hover:bg-slate-50/80 dark:hover:bg-slate-800/40 cursor-pointer transition-colors group ${
                  isSelected ? 'bg-indigo-50/40 dark:bg-indigo-950/20' : ''
                }`}
              >
                {/* Select Checkbox */}
                <td className="py-3.5 px-3 sm:px-4" onClick={(e) => e.stopPropagation()}>
                  <button
                    type="button"
                    onClick={() => onToggleSelect?.(app.id)}
                    className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                  >
                    {isSelected ? (
                      <CheckSquare className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                    ) : (
                      <Square className="w-4 h-4" />
                    )}
                  </button>
                </td>

                {/* Company & Role */}
                <td className="py-3.5 px-4 sm:px-6">
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={app.logo || 'https://images.unsplash.com/photo-1549923746-c502d488b3ea?w=100&auto=format&fit=crop&q=80'}
                      alt={app.company}
                      className="w-9 h-9 rounded-xl object-cover ring-1 ring-slate-200 dark:ring-slate-700 shrink-0"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = 'https://images.unsplash.com/photo-1549923746-c502d488b3ea?w=100&auto=format&fit=crop&q=80';
                      }}
                    />
                    <div className="min-w-0">
                      <span className="font-bold text-slate-900 dark:text-slate-100 block truncate group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                        {app.company}
                      </span>
                      <span className="text-xs text-slate-500 dark:text-slate-400 block truncate font-normal">
                        {app.jobTitle}
                      </span>
                    </div>
                  </div>
                </td>

                {/* Match Score */}
                <td className="py-3.5 px-4 whitespace-nowrap">
                  <FitScore score={app.matchScore || app.fitScore || 75} size="compact" />
                </td>

                {/* Stage Dropdown */}
                <td className="py-3.5 px-4 whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                  <select
                    value={app.status}
                    onChange={(e) => onStatusChange?.(app.id, e.target.value)}
                    className="text-xs font-semibold rounded-lg px-2.5 py-1 bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 outline-none cursor-pointer focus:ring-1 focus:ring-indigo-500"
                  >
                    {stages.map((st) => (
                      <option key={st} value={st}>
                        {st === 'Interview' ? 'Technical Interview' : st}
                      </option>
                    ))}
                  </select>
                </td>

                {/* Location & Salary */}
                <td className="py-3.5 px-4 hidden md:table-cell">
                  <div className="text-xs">
                    <div className="text-slate-700 dark:text-slate-200 truncate">{app.location || 'Remote / Hybrid'}</div>
                    <div className="text-slate-400 text-[11px] truncate">
                      {app.salaryMin ? `₹${(app.salaryMin/100000).toFixed(1)}L - ₹${(app.salaryMax/100000).toFixed(1)}L` : (app.salary || 'Competitive')}
                    </div>
                  </div>
                </td>

                {/* Timeline / Attention */}
                <td className="py-3.5 px-4 hidden sm:table-cell text-xs">
                  {hasInterview ? (
                    <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800 font-semibold">
                      <Zap className="w-3 h-3 text-amber-600" />
                      <span>Round in Progress</span>
                    </div>
                  ) : app.status === 'Offer' ? (
                    <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 font-semibold">
                      <span>🎉 Offer in Hand</span>
                    </div>
                  ) : app.status === 'Rejected' ? (
                    <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800">
                      <Sparkles className="w-3 h-3 text-rose-500" />
                      <span>Feedback Ready</span>
                    </div>
                  ) : (
                    <span className="text-slate-500 dark:text-slate-400">
                      {formatDate(app.applicationDate || app.appliedDate || app.deadline)}
                    </span>
                  )}
                </td>

                {/* Actions */}
                <td className="py-3.5 px-4 text-right whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                  <div className="flex items-center justify-end gap-1.5">
                    {/* CareerCompass AI Analyze JD CTA */}
                    <button
                      type="button"
                      onClick={() => navigate('/jd-analyzer', { state: { application: app } })}
                      className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 border border-indigo-200/60 dark:border-indigo-800/60 transition-colors"
                      title="Analyze Job Description"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                      <span className="hidden lg:inline">Analyze JD</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => navigate(`/applications/${app.id}`)}
                      className="p-1.5 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                      title="View Details"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onDelete?.(app.id)}
                      className="p-1.5 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
                      title="Delete application"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
