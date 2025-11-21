import React from 'react';
import { RedTeamData } from '../types';
import { ShieldCheck, ShieldAlert, Check, Target } from 'lucide-react';

interface CoachingCardProps {
  data: RedTeamData;
}

const CoachingCard: React.FC<CoachingCardProps> = ({ data }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Strengths */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 h-full relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-5">
            <ShieldCheck size={100} />
        </div>
        <div className="flex items-center gap-2 mb-4 relative z-10">
            <div className="p-2 bg-slate-100 rounded-lg">
                <ShieldCheck className="w-5 h-5 text-slate-700" />
            </div>
            <h3 className="font-semibold text-slate-800">Ironclad Arguments</h3>
        </div>
        <ul className="space-y-4 relative z-10">
          {data.strongPoints.map((point, idx) => (
            <li key={idx} className="flex items-start gap-3 group">
              <div className="mt-0.5 w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0 group-hover:bg-emerald-200 transition-colors">
                  <Check className="w-3 h-3 text-emerald-700" />
              </div>
              <span className="text-sm text-slate-600 leading-relaxed">{point}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Vulnerabilities */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-rose-200 h-full relative overflow-hidden">
         <div className="absolute top-0 right-0 p-4 opacity-5">
            <ShieldAlert size={100} />
        </div>
         <div className="flex items-center gap-2 mb-4 relative z-10">
            <div className="p-2 bg-rose-100 rounded-lg">
                <Target className="w-5 h-5 text-rose-600" />
            </div>
            <h3 className="font-semibold text-rose-900">Critical Vulnerabilities</h3>
        </div>
        <ul className="space-y-4 relative z-10">
          {data.vulnerabilities.map((point, idx) => (
            <li key={idx} className="flex items-start gap-3 group">
               <div className="mt-0.5 w-5 h-5 rounded-full bg-rose-100 flex items-center justify-center flex-shrink-0 group-hover:bg-rose-200 transition-colors">
                  <ShieldAlert className="w-3 h-3 text-rose-600" />
              </div>
              <span className="text-sm text-slate-700 leading-relaxed font-medium">{point}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default CoachingCard;