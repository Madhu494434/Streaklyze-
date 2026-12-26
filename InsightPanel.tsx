
import React, { useState, useEffect } from 'react';
import { DailyLog, UserStats } from '../types';
import { analyzeBurnout } from '../services/geminiService';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer } from 'recharts';

interface InsightPanelProps {
  logs: DailyLog[];
  stats: UserStats;
}

const InsightPanel: React.FC<InsightPanelProps> = ({ logs, stats }) => {
  const [analysis, setAnalysis] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    analyzeBurnout(logs).then((data) => {
      setAnalysis(data);
      setIsLoading(false);
    });
  }, [logs]);

  const radarData = [
    { subject: 'Persistence', A: stats.consistencyScore, fullMark: 100 },
    { subject: 'Mental HP', A: analysis ? 100 - analysis.burnoutRisk : 80, fullMark: 100 },
    { subject: 'Workload', A: 70, fullMark: 100 },
    { subject: 'Focus', A: 85, fullMark: 100 },
    { subject: 'Recovery', A: 60, fullMark: 100 },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-card p-8 rounded-2xl border border-slate-200">
          <div className="flex justify-between items-start mb-8">
            <div>
              <h2 className="text-2xl font-bold text-slate-800">Burnout Detection</h2>
              <p className="text-slate-500">Intelligent workload monitoring</p>
            </div>
            {analysis && (
              <div className={`px-4 py-2 rounded-full font-bold text-sm ${
                analysis.burnoutRisk > 60 ? 'bg-red-100 text-red-600' : 
                analysis.burnoutRisk > 30 ? 'bg-amber-100 text-amber-600' : 
                'bg-green-100 text-green-600'
              }`}>
                {analysis.burnoutRisk}% Risk
              </div>
            )}
          </div>

          {isLoading ? (
            <div className="h-48 flex items-center justify-center space-x-2">
              <div className="w-3 h-3 bg-indigo-500 rounded-full animate-bounce"></div>
              <div className="w-3 h-3 bg-indigo-500 rounded-full animate-bounce delay-75"></div>
              <div className="w-3 h-3 bg-indigo-500 rounded-full animate-bounce delay-150"></div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                <h4 className="font-bold text-slate-800 mb-2">Gemini Assessment</h4>
                <p className="text-slate-600 leading-relaxed italic">"{analysis?.assessment}"</p>
              </div>
              
              <div className="bg-indigo-50 p-6 rounded-2xl border border-indigo-100">
                <h4 className="font-bold text-indigo-900 mb-2 flex items-center gap-2">
                  <span>💡</span> Recovery Recommendation
                </h4>
                <p className="text-indigo-800 leading-relaxed">{analysis?.suggestion}</p>
              </div>
            </div>
          )}
        </div>

        <div className="glass-card p-8 rounded-2xl border border-slate-200 flex flex-col items-center">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Student Profiling</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 10 }} />
                <Radar
                  name="Alex"
                  dataKey="A"
                  stroke="#6366f1"
                  fill="#6366f1"
                  fillOpacity={0.6}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <p className="text-xs text-slate-400 text-center mt-4 uppercase tracking-widest font-bold">Performance Breakdown</p>
        </div>
      </div>
    </div>
  );
};

export default InsightPanel;
