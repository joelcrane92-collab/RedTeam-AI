import React from 'react';
import { Loader2, Target } from 'lucide-react';

const LoadingOverlay: React.FC = () => {
  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex flex-col items-center justify-center p-4">
      <div className="bg-white border border-slate-200 p-8 rounded-2xl shadow-2xl flex flex-col items-center max-w-md w-full text-center">
        <div className="relative mb-6">
          <div className="absolute inset-0 bg-rose-100 rounded-full animate-ping opacity-75"></div>
          <div className="relative bg-rose-600 p-4 rounded-full">
            <Target className="w-8 h-8 text-white animate-pulse" />
          </div>
        </div>
        <h3 className="text-xl font-bold text-slate-900 mb-2">Running Red Team Simulation</h3>
        <p className="text-slate-500 mb-6">
          Gemini is dissecting your content, stress-testing your logic, and identifying vulnerabilities...
        </p>
        <div className="flex items-center text-rose-600 font-medium">
          <Loader2 className="w-5 h-5 mr-2 animate-spin" />
          Analyzing Strengths & Weaknesses
        </div>
      </div>
    </div>
  );
};

export default LoadingOverlay;