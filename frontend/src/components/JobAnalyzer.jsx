import { useState } from 'react';
import { 
  ShieldCheck, 
  CheckCircle2, 
  Building2, 
  Briefcase, 
  HelpCircle, 
  ShieldAlert,
  Sparkles,
  AlertTriangle,
  RotateCcw // Ek naya icon form reset karne ke liye
} from 'lucide-react';

export default function JobAnalyzer({
  onAnalyze,
  isLoading,
  error,
  onErrorDismiss,
}) {
  const [companyName, setCompanyName] = useState('');
  const [jobTitle, setJobTitle] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [submitterName, setSubmitterName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!jobDescription.trim()) return;

    onAnalyze({
      companyName: companyName || 'Unknown Company',
      jobTitle: jobTitle || 'Job Posting',
      jobDescription,
      submitterName: submitterName || 'Anonymous',
    });
  };

  // Form ko reset karne ka helper function
  const handleReset = () => {
    setCompanyName('');
    setJobTitle('');
    setJobDescription('');
    setSubmitterName('');
  };

  // Pre-fill button helper for convenient testing
  const handlePreFill = (type) => {
    if (type === 'scam') {
      setCompanyName('Global Tech Solutions');
      setJobTitle('Digital Marketing Intern');
      setJobDescription(`We are looking for a highly motivated Digital Marketing Intern to join our team!
Tasks include managing social media accounts, data entry, and promoting our brand online.
No experience is required. 100% selection rate guaranteed for applicants!

IMPORTANT REQUIREMENT: Legitimate certification is required. Candidates must pay an upfront fee of $150 to our certified vendor for training material before onboarding. We will reimburse you on your first paycheck.
Contact us via Telegram @GlobalTechSolsInterns.`);
    } else if (type === 'safe') {
      setCompanyName('Innovate Software Inc.');
      setJobTitle('Software Engineer L3');
      setJobDescription(`Innovate Software Inc. is seeking an experienced Software Engineer (L3) to join our core backend engineering team.
Requirements:
- 3+ years of professional software engineering experience with React, Node.js, or Go.
- Solid understanding of distributed systems, databases, and microservices.
- Strong problem-solving skills and communication.
Apply securely through our official website portal at innovate-software.com/careers.`);
    } else {
      setCompanyName('Apex Outsourcing Group');
      setJobTitle('Remote Data Entry Assistant');
      setJobDescription(`Urgent opening for virtual remote data entry operators.
Earn up to $45/hour working from home. Flex hours.
We operate via decentralized networks. No formal interview needed. Just register your basic info and we will set you up with data entry tasks.
Email us at apexoutsourcingservice@gmail.com for details.`);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in text-slate-800">
      {/* Hero Header */}
      <section className="text-center md:text-left">
        <h1 className="font-display text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-3">
          Job Scam Detector
        </h1>
        <p className="font-sans text-base md:text-lg text-slate-500 max-w-2xl leading-relaxed">
          Protect your career. AI-powered analysis to detect fraudulent job and internship postings using real-world risk indicators.
        </p>
      </section>

      {/* Main Grid: Form on Left, Guides on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Form Container - Bento Card */}
        <div className="lg:col-span-8 bg-white rounded-3xl shadow-xs border border-slate-200 p-6 md:p-8">
          <div className="flex items-center justify-between mb-6 border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 bg-teal-50 rounded-lg flex items-center justify-center text-teal-600">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h2 className="font-display text-lg md:text-xl font-bold text-slate-900">
                Analyze a Posting
              </h2>
            </div>
            <span className="px-3 py-1 bg-teal-50 text-teal-700 text-[10px] font-bold tracking-wider rounded-full uppercase">
              PASTE JOB DESCRIPTION
            </span>
          </div>

          {/* Preset Helper Panel */}
          <div className="mb-6 bg-slate-50 border border-slate-100 p-4 rounded-2xl">
            <div className="flex justify-between items-center mb-2.5">
              <span className="flex items-center gap-1.5 font-display text-xs font-bold text-teal-700 uppercase tracking-wider">
                <Sparkles className="w-4 h-4 text-teal-600 shrink-0 animate-pulse" />
                Quick Test Templates
              </span>
              {/* Form clear karne ka chota sleek button */}
              {(companyName || jobTitle || jobDescription || submitterName) && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="text-xs text-slate-400 hover:text-slate-600 transition-colors flex items-center gap-1 font-medium"
                >
                  <RotateCcw className="w-3 h-3" /> Clear Form
                </button>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => handlePreFill('scam')}
                className="px-3 py-2 bg-rose-50 hover:bg-rose-100 border border-rose-100 text-rose-700 text-xs font-bold rounded-xl transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
                Scam Pattern Example
              </button>
              <button
                type="button"
                onClick={() => handlePreFill('vague')}
                className="px-3 py-2 bg-amber-50 hover:bg-amber-100 border border-amber-100 text-amber-700 text-xs font-bold rounded-xl transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <HelpCircle className="w-3.5 h-3.5 text-amber-600" />
                Suspicious Posting Example
              </button>
              <button
                type="button"
                onClick={() => handlePreFill('safe')}
                className="px-3 py-2 bg-emerald-50 hover:bg-emerald-100 border border-emerald-100 text-emerald-700 text-xs font-bold rounded-xl transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                Verified Job Example
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Company Name */}
              <div className="space-y-1.5">
                <label className="block font-display text-sm font-bold text-slate-700 flex items-center gap-1.5">
                  <Building2 className="w-4 h-4 text-slate-400" />
                  Company Name
                </label>
                <input
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 text-slate-800 placeholder-slate-400 focus:bg-white focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 focus:outline-hidden transition-all text-sm font-sans"
                  placeholder="e.g. Global Tech Inc."
                />
              </div>

              {/* Job Title */}
              <div className="space-y-1.5">
                <label className="block font-display text-sm font-bold text-slate-700 flex items-center gap-1.5">
                  <Briefcase className="w-4 h-4 text-slate-400" />
                  Job Title
                </label>
                <input
                  type="text"
                  value={jobTitle}
                  onChange={(e) => setJobTitle(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 text-slate-800 placeholder-slate-400 focus:bg-white focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 focus:outline-hidden transition-all text-sm font-sans"
                  placeholder="e.g. Remote Junior Analyst"
                />
              </div>
            </div>

            {/* Job Description (Required) */}
            <div className="space-y-1.5">
              <label className="block font-display text-sm font-bold text-slate-700">
                Job Description <span className="text-rose-500">*</span>
              </label>
              <textarea
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                required
                rows={8}
                className="w-full p-4 rounded-2xl border border-slate-200 bg-slate-50/50 text-slate-800 placeholder-slate-400 focus:bg-white focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 focus:outline-hidden transition-all text-sm font-sans resize-y leading-relaxed"
                placeholder="Paste the job or internship posting here..."
              />
              <p className="text-xs font-sans text-slate-400">
                Include the full text including responsibilities and contact info for better results.
              </p>
            </div>

            {/* Your Name */}
            <div className="space-y-1.5">
              <label className="block font-display text-sm font-bold text-slate-700">
                Your Name
              </label>
              <input
                type="text"
                value={submitterName}
                onChange={(e) => setSubmitterName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 text-slate-800 placeholder-slate-400 focus:bg-white focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 focus:outline-hidden transition-all text-sm font-sans"
                placeholder="Optional"
              />
            </div>

            {/* Analyze Button */}
            <div className="pt-4 flex items-center gap-4">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full md:w-auto px-8 py-3.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl font-display font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-teal-100/40 hover:shadow-xl transition-all active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
              >
                <ShieldCheck className="w-5 h-5" />
                {isLoading ? 'Analyzing Posting...' : 'Analyze Posting'}
              </button>
            </div>
          </form>

          {/* Form-Level Error State */}
          {error && (
            <div className="mt-6 p-4 bg-rose-50 text-rose-900 rounded-2xl border border-rose-100 flex items-start gap-3 animate-fade-in">
              <ShieldAlert className="w-5 h-5 shrink-0 mt-0.5 text-rose-600" />
              <div className="flex-1">
                <div className="font-display font-bold text-sm">Diagnostic Scan Failed</div>
                <div className="font-sans text-xs mt-1 leading-relaxed">{error}</div>
              </div>
              <button
                onClick={onErrorDismiss}
                className="text-xs bg-rose-100 hover:bg-rose-200 text-rose-700 px-2 py-1 rounded-lg font-semibold cursor-pointer"
              >
                Close
              </button>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-4 space-y-6">
          {/* How it Works Card - Bento Card */}
          <div className="bg-slate-50 rounded-3xl p-6 border border-slate-200 shadow-xs">
            <h3 className="font-display text-sm font-bold uppercase tracking-widest text-slate-400 mb-4">
              How it Works
            </h3>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <CheckCircle2 className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                <p className="font-sans text-sm text-slate-600 leading-relaxed">
                  AI scans for linguistic red flags common in job and internship scams.
                </p>
              </li >
              <li className="flex gap-3">
                <CheckCircle2 className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                <p className="font-sans text-sm text-slate-600 leading-relaxed">
                  Detects requests for upfront payment, fake certificates, and unrealistic promises.
                </p>
              </li>
              <li className="flex gap-3">
                <CheckCircle2 className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                <p className="font-sans text-sm text-slate-600 leading-relaxed">
                  Flags generic or outdated tasks and suspicious selection patterns.
                </p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}