import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { SentimentPoint } from '../types';
import { LineChart as LineIcon } from 'lucide-react';

interface EngagementChartProps {
  data: SentimentPoint[];
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-900 p-3 border border-slate-700 shadow-xl rounded-lg text-white">
        <p className="text-xs font-mono text-slate-400 mb-1">{label}</p>
        <p className="text-lg font-bold text-rose-400">{payload[0].value}<span className="text-xs text-slate-500 font-normal ml-1">/100</span></p>
        <p className="text-xs text-slate-300 mt-1 border-t border-slate-700 pt-1">"{payload[0].payload.label}"</p>
      </div>
    );
  }
  return null;
};

const EngagementChart: React.FC<EngagementChartProps> = ({ data }) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
      <div className="flex items-center gap-2 mb-6">
        <div className="p-2 bg-rose-50 rounded-lg">
           <LineIcon className="w-5 h-5 text-rose-600" />
        </div>
        <div>
            <h3 className="font-semibold text-slate-800">Impact & Logic Flow</h3>
            <p className="text-xs text-slate-500">Credibility strength over time or per slide</p>
        </div>
      </div>
      
      <div className="h-[250px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#e11d48" stopOpacity={0.2}/>
                <stop offset="95%" stopColor="#e11d48" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis 
                dataKey="time" 
                tick={{fontSize: 10, fill: '#94a3b8'}} 
                axisLine={false}
                tickLine={false}
                minTickGap={20}
                interval="preserveStartEnd"
            />
            <YAxis 
                domain={[0, 100]} 
                hide={true} 
            />
            <ReferenceLine y={50} stroke="#cbd5e1" strokeDasharray="3 3" />
            <Tooltip content={<CustomTooltip />} />
            <Area 
                type="monotone" 
                dataKey="score" 
                stroke="#e11d48" 
                strokeWidth={2}
                fillOpacity={1} 
                fill="url(#colorScore)" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default EngagementChart;