import React, { useState } from 'react';
import { useOutletContext, useNavigate } from 'react-router-dom';
import {
  LayoutGrid,
  List,
  Search,
  Filter,
  Plus,
  SlidersHorizontal,
  Layers,
  ArrowUpDown,
  X,
  Sparkles,
  ChevronDown,
  Trash2,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';
import ApplicationKanban from '../components/applications/ApplicationKanban';
import ApplicationTable from '../components/applications/ApplicationTable';
import EmptyState from '../components/common/EmptyState';
import { useApplications } from '../context/ApplicationContext';
import { getStatusConfig } from '../utils/formatters';

export default function ApplicationTracker() {
  const [viewMode, setViewMode] = useState('kanban'); // 'kanban' | 'table'
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [selectedIds, setSelectedIds] = useState([]);
  const [minMatchFilter, setMinMatchFilter] = useState(0); // 0, 70, 80, 90
  const navigate = useNavigate();

  const {
    applications,
    filteredApplications,
    stats,
    searchTerm,
    setSearchTerm,
    statusFilter,
    setStatusFilter,
    sortBy,
    setSortBy,
    changeStatus,
    deleteApplication,
    batchChangeStatus,
    batchDeleteApplications
  } = useApplications();

  const { onOpenAddModal } = useOutletContext() || {};

  const statuses = ['All', 'Saved', 'Applied', 'Screening', 'Interview', 'Offer', 'Rejected'];

  // Summary strip status counts
  const summaryStages = [
    { id: 'Saved', label: 'Saved', count: stats.saved || applications.filter(a => a.status === 'Saved').length, color: 'bg-slate-400' },
    { id: 'Applied', label: 'Applied', count: stats.applied || applications.filter(a => a.status === 'Applied').length, color: 'bg-blue-500' },
    { id: 'Screening', label: 'Screening', count: stats.assessments || applications.filter(a => a.status === 'Screening').length, color: 'bg-purple-500' },
    { id: 'Interview', label: 'Technical Interview', count: stats.interviews || applications.filter(a => a.status === 'Interview').length, color: 'bg-amber-500' },
    { id: 'Offer', label: 'Offer', count: stats.offers || applications.filter(a => a.status === 'Offer').length, color: 'bg-emerald-500' },
    { id: 'Rejected', label: 'Rejected', count: stats.rejections || applications.filter(a => a.status === 'Rejected').length, color: 'bg-rose-500' },
  ];

  const handleStageClick = (stageId) => {
    if (statusFilter.toLowerCase() === stageId.toLowerCase()) {
      setStatusFilter('All');
    } else {
      setStatusFilter(stageId);
    }
  };

  // Filter with match score threshold
  const displayedApps = filteredApplications.filter(app => {
    const score = app.matchScore || app.fitScore || 75;
    return score >= minMatchFilter;
  });

  const handleToggleSelect = (id) => {
    setSelectedIds(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    if (selectedIds.length === displayedApps.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(displayedApps.map(a => a.id));
    }
  };

  const handleBatchStatus = async (status) => {
    if (!selectedIds.length) return;
    await batchChangeStatus(selectedIds, status);
    setSelectedIds([]);
  };

  const handleBatchDelete = async () => {
    if (!selectedIds.length) return;
    if (window.confirm(`Are you sure you want to delete ${selectedIds.length} selected applications?`)) {
      await batchDeleteApplications(selectedIds);
      setSelectedIds([]);
    }
  };

  return (
    <div className="space-y-5">
      {/* 1. Header & Primary CTA */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
              Smart Job Application Tracker
            </h1>
            <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold bg-indigo-50 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
              {applications.length} Active
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Organize, track match compatibility, and accelerate every application stage.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto flex-wrap">
          {/* Quick JD Matcher Shortcut */}
          <button
            onClick={() => navigate('/jd-analyzer')}
            className="flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-semibold text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 rounded-xl transition-all shadow-2xs"
          >
            <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <span>JD Matcher</span>
          </button>

          {/* View Toggle (Kanban / Table) */}
          <div className="flex items-center p-1 bg-slate-200/80 dark:bg-slate-800 rounded-xl border border-slate-200/80 dark:border-slate-700/80">
            <button
              onClick={() => setViewMode('kanban')}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                viewMode === 'kanban'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-2xs'
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
              title="Kanban Board View"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Kanban</span>
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                viewMode === 'table'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-2xs'
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
              title="Table List View"
            >
              <List className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Table</span>
            </button>
          </div>

          {/* Primary Action */}
          <button
            onClick={() => onOpenAddModal?.('Applied')}
            className="flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-xs transition-all active:scale-98 shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Add Application</span>
          </button>
        </div>
      </div>

      {/* 2. Compact Summary Strip */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-3 shadow-xs">
        <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto scrollbar-none py-0.5">
          <div className="flex items-center gap-1.5 pr-3 border-r border-slate-200 dark:border-slate-800 shrink-0">
            <span className="text-xs font-bold text-slate-900 dark:text-slate-100">
              {applications.length} Total
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {summaryStages.map((stage) => {
              const isActive = statusFilter.toLowerCase() === stage.id.toLowerCase();
              return (
                <button
                  key={stage.id}
                  onClick={() => handleStageClick(stage.id)}
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-bold ring-1 ring-indigo-300 dark:ring-indigo-700'
                      : 'bg-slate-100/80 dark:bg-slate-800/80 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                  title={`Filter by ${stage.label}`}
                >
                  <span className={`w-2 h-2 rounded-full ${stage.color}`} />
                  <span>{stage.label}</span>
                  <span className="font-bold text-[11px] opacity-90">({stage.count})</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Batch Actions Bar (when items selected) */}
      {selectedIds.length > 0 && (
        <div className="p-3 bg-indigo-900 text-white rounded-2xl flex flex-wrap items-center justify-between gap-3 shadow-md animate-in fade-in">
          <div className="flex items-center gap-2 text-xs font-bold">
            <span className="px-2 py-0.5 rounded-md bg-white/20 text-white">{selectedIds.length}</span>
            <span>applications selected</span>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs text-indigo-200">Batch Move:</span>
            {['Applied', 'Screening', 'Interview', 'Offer', 'Rejected'].map((st) => (
              <button
                key={st}
                onClick={() => handleBatchStatus(st)}
                className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
              >
                {st}
              </button>
            ))}

            <button
              onClick={handleBatchDelete}
              className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-rose-600 hover:bg-rose-700 text-white transition-colors flex items-center gap-1 ml-2"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Delete</span>
            </button>

            <button
              onClick={() => setSelectedIds([])}
              className="px-2 py-1 text-xs text-indigo-300 hover:text-white"
            >
              Clear
            </button>
          </div>
        </div>
      )}

      {/* 3. Search, Match Score Filter & Sorting Controls */}
      <div className="space-y-2.5">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 p-3 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search companies, roles, or locations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-9 py-1.5 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700/80 rounded-xl outline-none focus:border-indigo-500 transition-colors text-slate-900 dark:text-slate-100"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Match Score Filter */}
          <div className="flex items-center gap-1.5 text-xs">
            <span className="text-slate-400 font-medium hidden sm:inline">Match:</span>
            {[
              { label: 'All', min: 0 },
              { label: '75%+', min: 75 },
              { label: '85%+', min: 85 }
            ].map(m => (
              <button
                key={m.label}
                onClick={() => setMinMatchFilter(m.min)}
                className={`px-2 py-1 rounded-lg font-semibold transition-colors ${
                  minMatchFilter === m.min
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-1.5 self-end md:self-auto shrink-0">
            <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="text-xs font-semibold bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-1 text-slate-700 dark:text-slate-200 outline-none cursor-pointer focus:border-indigo-500"
            >
              <option value="date-desc">Newest Applied</option>
              <option value="date-asc">Oldest Applied</option>
              <option value="score-desc">Highest Match %</option>
              <option value="score-asc">Lowest Match %</option>
              <option value="company">Company (A-Z)</option>
            </select>
          </div>
        </div>
      </div>

      {/* 4. Active Application Views */}
      {displayedApps.length > 0 ? (
        viewMode === 'kanban' ? (
          <ApplicationKanban
            applications={displayedApps}
            onStatusChange={changeStatus}
            onDelete={deleteApplication}
            onOpenAddModal={onOpenAddModal}
          />
        ) : (
          <ApplicationTable
            applications={displayedApps}
            selectedIds={selectedIds}
            onToggleSelect={handleToggleSelect}
            onSelectAll={handleSelectAll}
            onStatusChange={changeStatus}
            onDelete={deleteApplication}
          />
        )
      ) : (
        <EmptyState
          icon={Layers}
          title="No applications found"
          description={
            searchTerm || statusFilter !== 'All' || minMatchFilter > 0
              ? 'Try adjusting your search criteria or stage filters.'
              : 'Add your first target application to start tracking your pipeline.'
          }
          actionText={
            searchTerm || statusFilter !== 'All' || minMatchFilter > 0
              ? 'Clear Filters'
              : 'Add Application'
          }
          onAction={() => {
            if (searchTerm || statusFilter !== 'All' || minMatchFilter > 0) {
              setSearchTerm('');
              setStatusFilter('All');
              setMinMatchFilter(0);
            } else {
              onOpenAddModal?.('Applied');
            }
          }}
        />
      )}
    </div>
  );
}
