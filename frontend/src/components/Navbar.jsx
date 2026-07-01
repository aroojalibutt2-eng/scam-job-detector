export default function Navbar({ currentTab, onTabChange = () => {} }) {
  return (
    <header className="bg-white border-b border-slate-200 shadow-sm z-50 sticky top-0">
      <div className="flex justify-between items-center w-full px-6 max-w-7xl mx-auto h-16">
        
        {/* Logo/Brand with Bento Style Icon Container */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-teal-600 rounded-xl flex items-center justify-center shadow-lg shadow-teal-100/40">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
            </svg>
          </div>
          <button 
            onClick={() => onTabChange('analyze')}
            className="font-display text-xl font-bold tracking-tight text-slate-800 hover:text-teal-600 transition-colors cursor-pointer border-none bg-transparent p-0"
          >
            Job Scam Detector
          </button>
        </div>

        {/* Navigation Items aligned to Right */}
        <nav className="flex items-center gap-8 h-full">
          <button
            onClick={() => onTabChange('analyze')}
            className={`font-sans text-sm font-medium h-full flex items-center border-b-2 px-1 transition-all cursor-pointer bg-transparent ${
              currentTab === 'analyze' || currentTab === 'results'
                ? 'text-teal-600 border-teal-600 font-bold'
                : 'text-slate-500 border-transparent hover:text-teal-600'
            }`}
          >
            Analyze
          </button>
          <button
            onClick={() => onTabChange('history')}
            className={`font-sans text-sm font-medium h-full flex items-center border-b-2 px-1 transition-all cursor-pointer bg-transparent ${
              currentTab === 'history'
                ? 'text-teal-600 border-teal-600 font-bold'
                : 'text-slate-500 border-transparent hover:text-teal-600'
            }`}
          >
            History
          </button>
        </nav>

      </div>
    </header>
  );
}