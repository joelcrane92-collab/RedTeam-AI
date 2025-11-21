import React from 'react';
import { TranscriptSegment } from '../types';
import { User, Mic2, FileText } from 'lucide-react';

interface TranscriptViewProps {
  transcript: TranscriptSegment[];
}

const TranscriptView: React.FC<TranscriptViewProps> = ({ transcript }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 flex flex-col h-[600px]">
      <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50 rounded-t-xl">
        <h3 className="font-semibold text-slate-800">Analysis Log</h3>
        <span className="text-xs font-medium px-2 py-1 bg-white border border-slate-200 rounded text-slate-500">
          AI Generated
        </span>
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-6 custom-scrollbar">
        {transcript.map((segment, index) => {
          // Determine if this is a slide deck analysis or audio analysis
          const isSlide = segment.timestamp.toLowerCase().includes('slide');
          const isPresenter = segment.speaker.toLowerCase().includes('presenter') || segment.speaker.toLowerCase().includes('speaker') || isSlide;
          
          return (
            <div key={index} className={`flex gap-4 ${isPresenter ? 'flex-row' : 'flex-row-reverse'}`}>
              <div className={`flex-shrink-0 flex flex-col items-center ${isPresenter ? '' : 'items-end'}`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  isSlide 
                    ? 'bg-indigo-100 text-indigo-600' 
                    : isPresenter 
                        ? 'bg-slate-800 text-white' 
                        : 'bg-slate-200 text-slate-600'
                }`}>
                  {isSlide ? <FileText size={20} /> : isPresenter ? <Mic2 size={20} /> : <User size={20} />}
                </div>
              </div>
              <div className={`flex flex-col max-w-[80%] ${isPresenter ? 'items-start' : 'items-end'}`}>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-bold text-slate-700">{segment.speaker}</span>
                  <span className="text-[10px] text-slate-400 font-mono bg-slate-100 px-1.5 py-0.5 rounded">{segment.timestamp}</span>
                </div>
                <div className={`p-3 rounded-2xl text-sm leading-relaxed ${
                  isPresenter 
                    ? 'bg-slate-100 text-slate-800 rounded-tl-none border border-slate-200' 
                    : 'bg-white text-slate-700 rounded-tr-none border border-slate-200 shadow-sm'
                }`}>
                  {segment.text}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TranscriptView;