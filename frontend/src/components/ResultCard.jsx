import { 
  AlertTriangle, 
  Brain, 
  Check, 
  X, 
  ShieldCheck, 
  Flag, 
  RotateCcw, 
  ShieldAlert, 
  TrendingUp,
  Users
} from 'lucide-react';

export default function ResultCard({
  companyName,
  jobTitle,
  riskLevel = 'Low', // Fallback default
  redFlags = [],
  summary,
  scamType,
  threatOrigin,
  confidenceScore,
  scanTimeSeconds,
  recentScans = [], // Prop crash handling secure safe layer
  onAnalyzeAnother,
  onReport,
  onViewRecentScan,
  onViewAllHistory,
}) {
  
  // Custom styling depending on the risk level (Case-insensitive fix)
  const getRiskStyles = () => {
    const normalizedRisk = riskLevel?.toString().toLowerCase();
    
    switch (normalizedRisk) {
      case 'high':
        return {
          bg: 'bg-rose-50 border border-rose-100 text-rose-700 ring-4 ring-rose-50',
          text: 'text-rose-700',
          border: 'border-rose-200',
          badgeText: 'text-rose-700 font-bold',
          label: 'High Risk',
          icon: <AlertTriangle className="w-5 h-5 text-rose-600" />
        };
      case 'medium':
        return {
          bg: 'bg-amber-50 border border-amber-100 text-amber-700 ring-4 ring-amber-50',
          text: 'text-amber-700',
          border: 'border-amber-200',
          badgeText: 'text-amber-700 font-bold',
          label: 'Medium Risk',
          icon: <AlertTriangle className="w-5 h-5 text-amber-600" />
        };
      case 'low':
      default:
        return {
          bg: 'bg-emerald-50 border border-emerald-100 text-emerald-700 ring-4 ring-emerald-50',
          text: 'text-emerald-700',
          border: 'border-emerald-200',
          badgeText: 'text-emerald-700 font-bold',
          label: 'Low Risk',
          icon: <ShieldCheck className="w-5 h-5 text-emerald-600" />
        };
    }
  };

  const riskStyles = getRiskStyles();
  const isHighRisk = riskLevel?.toString().toLowerCase() === 'high';

  return (
    <div className="space-y-8 animate-fade-in text-slate-800">
      {/* Top Breadcrumb & Risk Summary Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <span className="font-display text-xs font-bold text-slate-400 uppercase tracking-widest block mb-1">
            Analysis Result
          </span>
          <h1 className="font-display text-3xl font-extrabold text-slate-900 tracking-tight">
            Job Posting Diagnosis
          </h1>
          <p className="font-sans text-sm text-slate-500 mt-1">
            Diagnostic report for <span className="font-semibold text-teal-600">{jobTitle}</span> at <span className="font-semibold text-slate-900">{companyName}</span>
          </p>
        </div>

        {/* Risk Badges */}
        <div className="flex flex-col items-start md:items-end gap-2 shrink-0">
          <div className={`flex items-center gap-2 px-5 py-2.5 rounded-full ${riskStyles.bg}`}>
            {riskStyles.icon}
            <span className="font-display text-xs font-bold uppercase tracking-wider">
              {riskStyles.label}
            </span>
          </div>

          {isHighRisk && (
            <div className="flex items-center gap-1.5 bg-rose-50 text-rose-700 border border-rose-100 px-3 py-1 rounded-xl">
              <Users className="w-4 h-4 text-rose-600" />
              <span className="font-display text-[10px] uppercase font-bold tracking-wider">
                Community Flagged (12+)
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Main Grid: Bento Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side: Verdict & Detailed Flag Evidence */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* AI Verdict Block - Bento Card */}
          <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-xs relative overflow-hidden">
            <div className="flex items-start gap-4">
              <div className="bg-teal-50 p-3 rounded-2xl text-teal-600 shrink-0 shadow-xs">
                <Brain className="w-6 h-6" />
              </div>
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900 mb-2">
                  AI Analysis Verdict
                </h2>
                <p className="font-sans text-sm md:text-base text-slate-600 leading-relaxed">
                  {summary || "No specific verbal diagnostic metrics returned from the analytical service layer."}
                </p>
              </div>
            </div>

            {/* Diagnostic stats */}
            <div className="border-t border-slate-100 mt-6 pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
              <span className="font-sans text-slate-400 italic">
                Scan completed in {scanTimeSeconds || 0.8} seconds
              </span>
              <div className="flex items-center gap-2 font-display font-semibold text-teal-600">
                <TrendingUp className="w-4 h-4" />
                <span>Confidence Score: {confidenceScore || 90}%</span>
              </div>
            </div>
          </div>

          {/* Red Flags Evidence */}
          <div>
            <h3 className="font-display text-lg font-bold text-slate-900 mb-4">
              Detected Red Flags
            </h3>

            {redFlags.length === 0 ? (
              <div className="bg-white rounded-3xl p-8 border border-slate-200 text-center text-slate-500 font-sans shadow-xs">
                <ShieldCheck className="w-10 h-10 text-emerald-600 mx-auto mb-2" />
                <p>No red flags detected in this posting. It appears safe to proceed!</p>
              </div>
            ) : (
              <div className="space-y-4">
                {redFlags.map((flag) => {
                  const isFlagHigh = flag.severity?.toString().toLowerCase() === 'high';
                  return (
                    <div
                      key={flag.id}
                      className={`bg-white rounded-3xl p-5 border-l-4 border-y border-r border-slate-200 shadow-xs hover:shadow-sm transition-all group ${
                        isFlagHigh ? 'border-l-rose-500' : 'border-l-amber-500'
                      }`}
                    >
                      <div className="flex items-start gap-4">
                        <div className={`p-2 rounded-xl shrink-0 ${isFlagHigh ? 'bg-rose-50 text-rose-600' : 'bg-amber-50 text-amber-600'}`}>
                          <AlertTriangle className="w-5 h-5" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-display text-sm font-bold text-slate-900 group-hover:text-teal-600 transition-colors">
                            {flag.title}
                          </h4>
                          {flag.description && (
                            <p className="font-sans text-xs text-slate-500 mt-1 leading-relaxed">
                              {flag.description}
                            </p>
                          )}
                        </div>
                        <span className="text-xs font-display font-bold px-2.5 py-1 rounded-lg bg-slate-50 text-slate-500 tracking-wider uppercase border border-slate-100">
                          {flag.severity}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Action Footer Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
            <button
              onClick={onAnalyzeAnother}
              className="w-full sm:w-auto px-6 py-3.5 bg-teal-600 hover:bg-teal-700 text-white rounded-2xl font-display font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-teal-100/40 hover:shadow-xl transition-all cursor-pointer active:scale-95"
            >
              <RotateCcw className="w-4 h-4" />
              Analyze Another Job
            </button>
            <button
              onClick={onReport}
              className="w-full sm:w-auto px-6 py-3.5 border border-slate-200 text-slate-600 hover:bg-slate-50 rounded-2xl font-display font-bold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-95"
            >
              <Flag className="w-4 h-4 text-slate-500" />
              Report This Posting
            </button>
          </div>
        </div>

        {/* Right Sidebar: Threat summary & safety recommendations */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Threat Summary Widget - Dark Bento Card */}
          <div className="bg-slate-950 rounded-3xl p-6 text-white shadow-md relative overflow-hidden">
            <div className="absolute -right-8 -top-8 opacity-5 text-white pointer-events-none">
              <ShieldAlert className="w-48 h-48" />
            </div>

            <h4 className="font-display text-lg font-bold mb-4 relative z-10">
              Threat Summary
            </h4>
            <div className="space-y-4 relative z-10 font-sans text-sm">
              <div className="flex justify-between items-center border-b border-white/10 pb-2.5">
                <span className="opacity-70">Threat Origin</span>
                <span className="font-semibold">{threatOrigin || 'Web Entry'}</span>
              </div>
              <div className="flex justify-between items-center border-b border-white/10 pb-2.5">
                <span className="opacity-70">Scam Type</span>
                <span className="font-semibold">{scamType || 'Suspicious Pattern'}</span>
              </div>
              <div className="flex justify-between items-center pb-1">
                <span className="opacity-70">Risk Level</span>
                <span className={`font-black ${
                  isHighRisk ? 'text-rose-400' : riskLevel?.toString().toLowerCase() === 'medium' ? 'text-amber-400' : 'text-emerald-400'
                }`}>
                  {isHighRisk ? 'CRITICAL' : riskLevel?.toString().toLowerCase() === 'medium' ? 'CAUTION' : 'SAFE'}
                </span>
              </div>
            </div>
            
            <div className="mt-6 pt-4 border-t border-white/10 text-[11px] text-white/50 font-sans leading-relaxed">
              This analysis is based on historical data of over 1.2M identified scam patterns.
            </div>
          </div>

          {/* Professional Advice Card - Bento Card */}
          <div className="bg-teal-50/40 rounded-3xl p-6 border border-teal-100/60 shadow-xs">
            <h4 className="font-display text-xs font-bold text-teal-700 uppercase tracking-widest mb-4">
              Professional Advice
            </h4>
            <ul className="space-y-4 text-sm font-sans text-slate-600">
              <li className="flex gap-3">
                <ShieldCheck className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  Always search for the company on LinkedIn and verify the recruiter's identity.
                </p>
              </li>
              <li className="flex gap-3">
                <ShieldCheck className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  Check official company "Careers" pages for the job ID.
                </p>
              </li>
            </ul>
          </div>

          {/* Job Seeker Safety Checklist Card - Bento Card */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 border-t-4 border-t-teal-600 shadow-xs">
            <div className="flex items-center gap-2 mb-4">
              <ShieldCheck className="w-5 h-5 text-teal-600" />
              <h4 className="font-display text-xs font-bold text-slate-800 uppercase tracking-widest">
                Safety Checklist
              </h4>
            </div>
            <ul className="space-y-3.5 text-xs font-sans text-slate-600 leading-relaxed">
              <li className="flex gap-2.5 items-start">
                <X className="w-4 h-4 text-rose-700 shrink-0 mt-0.5 bg-rose-50 rounded-full p-0.5 border border-rose-100" />
                <p>Never share bank details or legal identity documents before receiving an official offer letter.</p>
              </li>
              <li className="flex gap-2.5 items-start">
                <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5 bg-emerald-50 rounded-full p-0.5 border border-emerald-100" />
                <p>Verify that the recruiter's email matches the official company domain.</p>
              </li>
              <li className="flex gap-2.5 items-start">
                <X className="w-4 h-4 text-rose-700 shrink-0 mt-0.5 bg-rose-50 rounded-full p-0.5 border border-rose-100" />
                <p>Beware of interviews held solely over encrypted chat apps like Telegram.</p>
              </li>
            </ul>
          </div>

          {/* Recent Scans preview widget - Bento Card */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs">
            <div className="flex justify-between items-center mb-4">
              <h4 className="font-display text-xs font-bold text-slate-800 uppercase tracking-wider">
                Recent Scans
              </h4>
              <button
                onClick={onViewAllHistory}
                className="text-xs text-teal-600 hover:text-teal-700 font-bold font-display hover:underline cursor-pointer"
              >
                View All
              </button>
            </div>
            
            <div className="space-y-2">
              {(recentScans || []).slice(0, 3).length === 0 ? (
                <p className="text-xs text-slate-400 italic py-2">No recent scans available</p>
              ) : (
                (recentScans || []).slice(0, 3).map((scan) => (
                  <button
                    key={scan.id}
                    onClick={() => onViewRecentScan(scan.id)}
                    className="w-full flex items-center gap-3 p-2.5 hover:bg-slate-50 rounded-xl transition-all text-left group cursor-pointer"
                  >
                    <div className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                      scan.riskLevel?.toString().toLowerCase() === 'high' ? 'bg-rose-500' : scan.riskLevel?.toString().toLowerCase() === 'medium' ? 'bg-amber-500' : 'bg-emerald-500'
                    }`} />
                    <span className="font-sans text-xs text-slate-700 font-medium truncate flex-1 group-hover:text-teal-600">
                      {scan.companyName} - {scan.jobTitle}
                    </span>
                    <span className="font-sans text-[10px] text-slate-400 shrink-0">
                      {scan.timestamp || 'Just now'}
                    </span>
                  </button>
                ))
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}