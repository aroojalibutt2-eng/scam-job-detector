import { useState } from 'react';
import {  
  ChevronRight, 
  Briefcase, 
  AlertTriangle, 
  ShieldCheck, 
  Search, 
  Plus, 
  Trash2,
  SlidersHorizontal,
  History,
  // 💻 Professional Dash Icons
  Activity,
  AlertCircle,
  Percent
} from 'lucide-react';

export default function HistoryList({
  reports = [],
  onSelectReport,
  onNavigateToForm,
  onDeleteReport,
}) {
  const [riskFilter, setRiskFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  // 📊 Live Analytics Calculations
  const totalReports = reports.length;
  const highRiskCount = reports.filter(r => r.riskLevel?.toString().toLowerCase() === 'high').length;
  const mediumRiskCount = reports.filter(r => r.riskLevel?.toString().toLowerCase() === 'medium').length;
  const lowRiskCount = reports.filter(r => r.riskLevel?.toString().toLowerCase() === 'low').length;

  // Real-time scam ratio percentage calculation
  const scamRatio = totalReports > 0 ? Math.round(((highRiskCount + mediumRiskCount) / totalReports) * 100) : 0;

  // Filter reports according to query and selected filter
  const filteredReports = reports.filter((report) => {
    const matchesFilter = riskFilter === 'All' || report.riskLevel === riskFilter;
    const matchesSearch = 
      report.companyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      report.jobTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      report.jobDescription.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getBadgeStyles = (level) => {
    switch (level) {
      case 'High':
        return 'bg-rose-50 text-rose-700 border border-rose-100';
      case 'Medium':
        return 'bg-amber-50 text-amber-700 border border-amber-100';
      case 'Low':
      default:
        return 'bg-emerald-50 text-emerald-700 border border-emerald-100';
    }
  };

  const getBadgeIcon = (level) => {
    switch (level) {
      case 'High':
        return <AlertTriangle className="w-3.5 h-3.5 shrink-0 text-rose-600" />;
      case 'Medium':
        return <AlertTriangle className="w-3.5 h-3.5 shrink-0 text-amber-600" />;
      case 'Low':
      default:
        return <ShieldCheck className="w-3.5 h-3.5 shrink-0 text-emerald-600" />;
    }
  };

  return (
    <div className="space-y-6 animate-fade-in text-slate-800">
      
      {/* Header and Action Panel */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <h1 className="font-display text-3xl font-extrabold text-slate-900 tracking-tight">
            Past Reports
          </h1>
          <p className="font-sans text-sm text-slate-500 mt-1">
            View and manage your previous job analysis history.
          </p>
        </div>

        {/* Top actions */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={onNavigateToForm}
            className="flex items-center gap-2 px-5 py-3 bg-teal-600 hover:bg-teal-700 text-white rounded-2xl font-display text-xs font-bold shadow-lg shadow-teal-100/40 hover:shadow-xl transition-all cursor-pointer active:scale-95"
          >
            <Plus className="w-4 h-4" />
            New Analysis
          </button>
        </div>
      </div>

      {/* 📊 Analytics Bento Grid Row */}
      {reports.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          
          {/* Card 1: Total Scanned */}
          <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs flex items-center gap-4">
            <div className="w-12 h-12 bg-teal-50 rounded-2xl flex items-center justify-center text-teal-600 shrink-0">
              <Activity className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div>
              <p className="text-xs font-sans font-bold text-slate-400 uppercase tracking-wider">Total Scanned</p>
              <h3 className="text-2xl font-display font-extrabold text-slate-900 mt-0.5">{totalReports} Jobs</h3>
            </div>
          </div>

          {/* Card 2: Threats Detected */}
          <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs flex items-center gap-4">
            <div className="w-12 h-12 bg-rose-50 rounded-2xl flex items-center justify-center text-rose-600 shrink-0">
              <AlertCircle className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div>
              <p className="text-xs font-sans font-bold text-slate-400 uppercase tracking-wider">Threats Detected</p>
              <h3 className="text-2xl font-display font-extrabold text-slate-900 mt-0.5">
                {highRiskCount + mediumRiskCount} <span className="text-xs font-sans font-medium text-slate-400">({highRiskCount} High / {mediumRiskCount} Med)</span>
              </h3>
            </div>
          </div>

          {/* Card 3: Risk Ratio */}
          <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs flex items-center gap-4">
            <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 shrink-0">
              <Percent className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div>
              <p className="text-xs font-sans font-bold text-slate-400 uppercase tracking-wider">Risk Ratio</p>
              <h3 className="text-2xl font-display font-extrabold text-slate-900 mt-0.5">{scamRatio}% Flagged</h3>
            </div>
          </div>

        </div>
      )}

      {/* Filter and Search Bar Row */}
      {reports.length > 0 && (
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-white p-4 rounded-3xl border border-slate-200 shadow-xs">
          
          {/* Search box */}
          <div className="relative flex-1 max-w-md">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none">
              <Search className="h-4 w-4 text-slate-400" />
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by company or title..."
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-slate-200 bg-slate-50/50 text-sm text-slate-800 placeholder-slate-400 focus:bg-white focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 focus:outline-hidden transition-all font-sans"
            />
          </div>

          {/* Filtering buttons */}
          <div className="flex items-center gap-1.5 overflow-x-auto py-0.5">
            <SlidersHorizontal className="w-4 h-4 text-slate-400 mr-1 hidden sm:block shrink-0" />
            {['All', 'High', 'Medium', 'Low'].map((filter) => (
              <button
                key={filter}
                onClick={() => setRiskFilter(filter)}
                className={`px-4 py-2 text-xs font-bold font-display rounded-xl border transition-all cursor-pointer ${
                  riskFilter === filter
                    ? 'bg-teal-600 text-white border-teal-600 shadow-md shadow-teal-100/40'
                    : 'bg-white text-slate-500 border-slate-200 hover:text-teal-600 hover:bg-slate-50'
                }`}
              >
                {filter === 'All' ? 'All Risks' : `${filter} Risk`}
              </button>
            ))}
          </div>

        </div>
      )}

      {/* Main List Box */}
      {reports.length === 0 ? (
        /* Empty State */
        <div className="flex flex-col items-center justify-center py-20 text-center max-w-md mx-auto animate-fade-in bg-white p-8 rounded-3xl border border-slate-200 shadow-xs">
          <div className="w-20 h-20 mb-6 rounded-full bg-teal-50 flex items-center justify-center text-teal-600 shadow-inner">
            <History className="w-10 h-10" />
          </div>
          <h2 className="font-display text-xl font-bold text-slate-900 mb-2">No reports yet</h2>
          <p className="text-slate-500 font-sans text-sm mb-6 leading-relaxed">
            Analyze your first job posting to get started with building your diagnostic safety history.
          </p>
          <button
            onClick={onNavigateToForm}
            className="px-6 py-3.5 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white font-display text-sm font-bold shadow-lg shadow-teal-100/40 hover:shadow-xl transition-all flex items-center gap-2 cursor-pointer active:scale-95"
          >
            <Plus className="w-4 h-4" />
            Start First Analysis
          </button>
        </div>
      ) : filteredReports.length === 0 ? (
        /* No Search Matches */
        <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center text-slate-500 font-sans shadow-xs">
          <p className="text-base font-semibold text-slate-800">No reports match your current search or filter query.</p>
          <button
            onClick={() => { setRiskFilter('All'); setSearchQuery(''); }}
            className="text-teal-600 hover:text-teal-700 hover:underline font-bold text-sm mt-2 font-display cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        /* Reports Grid-List */
        <div className="space-y-3">
          
          {/* Table Header row (Desktop only) */}
          <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-2 text-[11px] font-display font-bold text-slate-400 uppercase tracking-wider">
            <div className="col-span-5">Job Details</div>
            <div className="col-span-3">Risk Level</div>
            <div className="col-span-2">Date Analyzed</div>
            <div className="col-span-2 text-right">Actions</div>
          </div>

          {/* Map through matching reports */}
          {filteredReports.map((report) => (
            <div
              key={report.id}
              className="bg-white rounded-3xl border border-slate-200 p-4 md:px-6 md:py-4 transition-all duration-200 group hover:shadow-md hover:shadow-slate-100 hover:border-teal-500/30 cursor-pointer"
              onClick={() => onSelectReport(report)}
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                
                {/* Job details (Company & Title) */}
                <div className="col-span-5 flex items-center gap-4">
                  <div className="w-11 h-11 rounded-2xl bg-teal-50/50 flex items-center justify-center text-teal-600 shrink-0">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-sm font-bold text-slate-900 group-hover:text-teal-600 transition-colors truncate">
                      {report.jobTitle}
                    </h3>
                    <p className="text-xs font-sans text-slate-400 font-semibold truncate mt-0.5">
                      {report.companyName}
                    </p>
                  </div>
                </div>

                {/* Risk Level tag */}
                <div className="col-span-3 flex items-center">
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-display font-bold uppercase tracking-wider ${getBadgeStyles(report.riskLevel)}`}>
                    {getBadgeIcon(report.riskLevel)}
                    {report.riskLevel} Risk
                  </span>
                </div>

                {/* Date analyzed */}
                <div className="col-span-2">
                  <span className="text-xs font-sans text-slate-400 font-semibold">
                    {report.date}
                  </span>
                </div>

                {/* Action buttons (View or Delete) */}
                <div className="col-span-2 flex justify-end items-center gap-2" onClick={(e) => e.stopPropagation()}>
                  {onDeleteReport && (
                    <button
                      onClick={() => onDeleteReport(report.id)}
                      className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all border border-transparent hover:border-rose-100 cursor-pointer"
                      title="Delete Report"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                  <button
                    onClick={() => onSelectReport(report)}
                    className="p-2 text-teal-600 hover:text-teal-700 hover:bg-teal-50/50 rounded-xl transition-all cursor-pointer flex items-center gap-1 font-display text-xs font-bold"
                  >
                    <span className="hidden sm:inline">View Diagnosis</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}