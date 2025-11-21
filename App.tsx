import React, { useState } from 'react';
import { AppState, AnalysisResult } from './types';
import { analyzeSalesCall } from './services/geminiService';
import FileUpload from './components/FileUpload';
import LoadingOverlay from './components/LoadingOverlay';
import TranscriptView from './components/TranscriptView';
import EngagementChart from './components/EngagementChart';
import CoachingCard from './components/CoachingCard';
import { Target, ChevronLeft, Download, FileText } from 'lucide-react';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(AppState.IDLE);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [currentFile, setCurrentFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Reset state when switching back to upload
  const handleReset = () => {
    setState(AppState.IDLE);
    setAnalysisResult(null);
    setCurrentFile(null);
    setError(null);
  };

  const handleFileSelect = async (file: File) => {
    setCurrentFile(file);
    setState(AppState.ANALYZING);
    setError(null);

    try {
      const result = await analyzeSalesCall(file);
      setAnalysisResult(result);
      setState(AppState.COMPLETE);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An error occurred during analysis.");
      setState(AppState.ERROR);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Header */}
      <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-rose-600 p-1.5 rounded-md shadow-lg shadow-rose-900/50">
              <Target className="text-white w-5 h-5" />
            </div>
            <span className="text-xl font-bold text-white tracking-tight">RedTeam <span className="text-slate-500">AI</span></span>
          </div>
          {state === AppState.COMPLETE && (
             <button 
                onClick={handleReset}
                className="text-sm font-medium text-slate-300 hover:text-white flex items-center gap-1 transition-colors"
             >
                <ChevronLeft className="w-4 h-4" />
                New Session
             </button>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {state === AppState.ANALYZING && <LoadingOverlay />}

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          
          {/* Upload View */}
          {state === AppState.IDLE && (
            <div className="flex flex-col items-center justify-center min-h-[60vh] animate-fade-in">
               <div className="text-center mb-10 max-w-2xl">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-200/50 text-slate-600 text-xs font-bold uppercase tracking-wide mb-6">
                    <span className="w-2 h-2 rounded-full bg-rose-500"></span>
                    Critical Feedback Engine
                  </div>
                  <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">
                    Stress-test your <br/>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-600 to-indigo-600">Pitch & Presentation</span>
                  </h1>
                  <p className="text-lg text-slate-600 leading-relaxed">
                    Don't walk into the boardroom unprepared. Upload your practice audio or slide deck (PDF). 
                    Gemini will act as your fiercest critic—finding logical gaps, weak arguments, and impact drops.
                  </p>
               </div>
               <FileUpload onFileSelect={handleFileSelect} />
            </div>
          )}

          {/* Error View */}
          {state === AppState.ERROR && (
            <div className="flex flex-col items-center justify-center min-h-[50vh]">
              <div className="bg-white border border-red-100 shadow-xl p-8 rounded-2xl max-w-md text-center">
                <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4">
                   <Target className="w-6 h-6 text-red-500" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">Simulation Failed</h3>
                <p className="text-slate-500 mb-6">{error || "Unable to process the file."}</p>
                <button 
                  onClick={handleReset}
                  className="px-6 py-2 bg-slate-900 text-white rounded-lg font-medium hover:bg-slate-800 transition-colors shadow-lg shadow-slate-200"
                >
                  Try Again
                </button>
              </div>
            </div>
          )}

          {/* Dashboard View */}
          {state === AppState.COMPLETE && analysisResult && (
            <div className="space-y-6 animate-fade-in-up">
              {/* Dashboard Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                    Red Team Report
                  </h2>
                  <p className="text-slate-500 text-sm mt-1">
                    Analyzed: <span className="font-medium text-slate-700">{currentFile?.name}</span>
                  </p>
                </div>
                <button className="flex items-center justify-center gap-2 px-4 py-2 bg-white border border-slate-300 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors shadow-sm">
                  <Download className="w-4 h-4" />
                  Export PDF
                </button>
              </div>

              {/* Top Row: Chart & Coaching */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Left Column: Engagement & Coaching (2/3 width) */}
                <div className="lg:col-span-2 space-y-6">
                  <EngagementChart data={analysisResult.sentiment} />
                  <CoachingCard data={analysisResult.redTeam} />
                </div>

                {/* Right Column: Transcript (1/3 width) */}
                <div className="lg:col-span-1">
                  <TranscriptView transcript={analysisResult.transcript} />
                </div>

              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;