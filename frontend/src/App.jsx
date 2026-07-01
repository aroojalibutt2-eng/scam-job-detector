import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import JobAnalyzer from './components/JobAnalyzer';
import ResultCard from './components/ResultCard';
import HistoryList from './components/HistoryList';
import { analyzeJob, getReports, deleteReportFromDb } from './api/scamApi';
import ChatWidget from './components/ChatWidget';

export default function App() {
  const [reports, setReports] = useState([]);
  const [currentTab, setCurrentTab] = useState('analyze');
  const [activeReportId, setActiveReportId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  // Page load hote hi MongoDB se saari reports fetch karo
  useEffect(() => {
    loadReportsFromDb();
  }, []);

  const loadReportsFromDb = async () => {
    try {
      const dbReports = await getReports();
      // MongoDB ka _id ko id mein map karna, taake baaki code bina change ke chale
      const formatted = dbReports.map((r) => ({
        ...r,
        id: r._id,
        date: r.date || new Date(r.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      }));
      setReports(formatted);
    } catch (err) {
      console.error('Failed to load reports from database:', err);
    }
  };

  const activeReport = reports.find((r) => r.id === activeReportId) || null;

  const handleAnalyzePosting = async (data) => {
    setIsLoading(true);
    setError(null);

    try {
      const result = await analyzeJob({
        companyName: data.companyName,
        jobTitle: data.jobTitle,
        jobDescription: data.jobDescription,
        reportedBy: data.submitterName,
      });

      const newId = result.savedReportId || result._id || `rep_${Date.now()}`;

      const createdReport = {
        id: newId,
        companyName: data.companyName,
        jobTitle: data.jobTitle,
        jobDescription: data.jobDescription,
        submitterName: data.submitterName,
        riskLevel: result.riskLevel || 'Unknown',
        summary: result.summary || 'No summary provided.',
        scamType: result.scamType || 'General Risk',
        threatOrigin: result.threatOrigin || 'Web Posting',
        confidenceScore: result.confidenceScore || 85,
        scanTimeSeconds: result.scanTimeSeconds || 1.2,
        redFlags: (result.redFlags || []).map((flag, index) => ({
          id: `${newId}_rf_${index}`,
          title: flag,
          description: '',
          severity: result.riskLevel || 'high',
        })),
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        timestamp: 'Just now',
      };

      setReports((prev) => [createdReport, ...prev]);
      setActiveReportId(newId);
      setCurrentTab('results');

      // Database se list ko sync kar lo (background mein)
      loadReportsFromDb();
    } catch (err) {
      console.error('Scam Detector API Error:', err);
      setError('Analysis failed. Please check your network connection and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteReport = async (id) => {
    try {
      await deleteReportFromDb(id);
      setReports((prev) => prev.filter((r) => r.id !== id));
      if (activeReportId === id) {
        setActiveReportId(null);
        setCurrentTab('analyze');
      }
    } catch (err) {
      console.error('Failed to delete report:', err);
      setError('Could not delete report. Please try again.');
    }
  };

  const handleSelectReport = (report) => {
    setActiveReportId(report.id);
    setCurrentTab('results');
  };

  return (
    <div className="bg-slate-50 text-slate-800 min-h-screen flex flex-col font-sans selection:bg-teal-600/20">

      <Navbar currentTab={currentTab} onTabChange={(tab) => setCurrentTab(tab)} />

      <main className="flex-grow w-full max-w-7xl mx-auto px-6 py-8 md:py-12 relative">
        {currentTab === 'analyze' && (
          <JobAnalyzer
            onAnalyze={handleAnalyzePosting}
            isLoading={isLoading}
            error={error}
            onErrorDismiss={() => setError(null)}
          />
        )}

        {currentTab === 'results' && activeReport && (
          <ResultCard
            companyName={activeReport.companyName}
            jobTitle={activeReport.jobTitle}
            riskLevel={activeReport.riskLevel}
            redFlags={activeReport.redFlags}
            summary={activeReport.summary}
            scamType={activeReport.scamType}
            threatOrigin={activeReport.threatOrigin}
            confidenceScore={activeReport.confidenceScore}
            scanTimeSeconds={activeReport.scanTimeSeconds}
            recentScans={reports}
            onAnalyzeAnother={() => setCurrentTab('analyze')}
            onReport={() => {
              setToastMessage(`Report successfully submitted for: ${activeReport.companyName} - ${activeReport.jobTitle}`);
              setTimeout(() => setToastMessage(null), 5000);
            }}
            onViewRecentScan={(id) => {
              setActiveReportId(id);
              setCurrentTab('results');
            }}
            onViewAllHistory={() => setCurrentTab('history')}
          />
        )}

        {currentTab === 'history' && (
          <HistoryList
            reports={reports}
            onSelectReport={handleSelectReport}
            onNavigateToForm={() => setCurrentTab('analyze')}
            onDeleteReport={handleDeleteReport}
          />
        )}
      </main>

      <footer className="bg-white border-t border-slate-200 py-8 mt-12">
        <div className="flex flex-col md:flex-row justify-between items-center w-full px-6 max-w-7xl mx-auto gap-4">
          <div className="font-display text-sm font-bold text-slate-900 flex items-center gap-2">
            <span className="w-5 h-5 bg-teal-600 rounded-md flex items-center justify-center text-white text-[10px]">✓</span>
            Job Scam Detector
          </div>

          <div className="flex gap-6">
            <a href="#privacy" className="font-sans text-xs text-slate-500 hover:text-teal-600 hover:underline transition-colors">
              Privacy Policy
            </a>
            <a href="#security" className="font-sans text-xs text-slate-500 hover:text-teal-600 hover:underline transition-colors">
              Security Standards
            </a>
            <a href="#terms" className="font-sans text-xs text-slate-500 hover:text-teal-600 hover:underline transition-colors">
              Terms of Service
            </a>
          </div>

          <div className="font-sans text-xs text-slate-400">
            © 2026 Job Scam Detector. All rights reserved.
          </div>
        </div>
      </footer>

      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-[200] max-w-sm bg-slate-900 text-white rounded-3xl p-5 border border-slate-800 shadow-2xl shadow-teal-900/10 flex items-start gap-3.5 animate-fade-in">
          <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
            ✓
          </div>
          <div className="flex-1">
            <h4 className="font-display text-sm font-bold text-white">Report Submitted</h4>
            <p className="font-sans text-xs text-slate-300 mt-1 leading-relaxed">
              {toastMessage}
            </p>
          </div>
          <button
            onClick={() => setToastMessage(null)}
            className="text-xs text-slate-400 hover:text-white font-bold cursor-pointer"
          >
            ✕
          </button>
        </div>
      )}

      {isLoading && (
        <div className="fixed inset-0 z-[100] bg-slate-950/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white p-8 rounded-3xl shadow-2xl shadow-teal-900/10 border border-slate-200 max-w-sm w-full text-center animate-fade-in-up">
            <div className="flex justify-center mb-6">
              <div className="w-12 h-12 border-4 border-slate-100 border-t-teal-600 rounded-full animate-spin"></div>
            </div>
            <h3 className="font-display text-xl font-bold text-slate-900 mb-2">
              Analyzing posting...
            </h3>
            <p className="font-sans text-sm text-slate-500 leading-relaxed">
              Our AI is scanning for linguistic red flags, domain authenticity, and offline registration databases.
            </p>
          </div>
        </div>
      )}

      <ChatWidget />

    </div>
  );
}