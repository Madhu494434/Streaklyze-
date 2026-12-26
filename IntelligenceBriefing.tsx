
import React, { useState, useEffect } from 'react';
import { Task, DailyLog, UserStats } from '../types';
import { getDailyBriefing } from '../services/geminiService';

interface IntelligenceBriefingProps {
  tasks: Task[];
  logs: DailyLog[];
  stats: UserStats;
}

const IntelligenceBriefing: React.FC<IntelligenceBriefingProps> = ({ tasks, logs, stats }) => {
  const [briefing, setBriefing] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDailyBriefing(tasks, logs, stats).then(data => {
      setBriefing(data);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <div className="glass-card p-8 rounded-2xl border border-indigo-100 flex items-center justify-center space-x-4 animate-pulse">
        <div className="w-10 h-10 bg-indigo-100 rounded-full"></div>
        <div className="text-indigo-600 font-semibold italic">Core Intelligence synchronizing student data...</div>
      </div>
    );
  }

  if (!briefing) return null;

  return (
    <div className="space-y-6 animate-in slide-in-from-top-4 duration-700">
      <div className="bg-white border-2 border-indigo-500 rounded-3xl overflow-hidden shadow-2xl">
        <div className="bg-indigo-600 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3 text-white">
            <span className="text-2xl">⚡</span>
            <h2 className="text-xl font-bold tracking-tight">Core Intelligence Briefing</h2>
          </div>
          <div className="px-3 py-1 bg-white/20 rounded-full text-xs font-bold text-white uppercase">
            Scenario: Recovery Protocol
          </div>
        </div>

        <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <section>
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                <span>🔥</span> Streak Status
              </h3>
              <p className="text-slate-700 leading-relaxed font-medium bg-orange-50 p-4 rounded-xl border border-orange-100">
                {briefing.streakStatus}
              </p>
            </section>

            <section>
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                <span>🧠</span> Burnout Assessment
              </h3>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-bold text-slate-600">Risk Score:</span>
                  <span className={`text-sm font-black ${briefing.burnoutRiskScore > 70 ? 'text-red-600' : 'text-amber-600'}`}>
                    {briefing.burnoutRiskScore}%
                  </span>
                </div>
                <div className="w-full bg-slate-200 h-2 rounded-full mb-3">
                  <div className="bg-indigo-500 h-full rounded-full" style={{ width: `${briefing.burnoutRiskScore}%` }}></div>
                </div>
                <p className="text-sm text-slate-600 italic">"{briefing.burnoutAssessment}"</p>
              </div>
            </section>
            
            <section className="bg-indigo-50 border border-indigo-100 p-6 rounded-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/5 rounded-full -mr-12 -mt-12"></div>
                <h3 className="text-indigo-900 font-bold mb-2 flex items-center gap-2">
                    <span>✨</span> Recovery Motivation
                </h3>
                <p className="text-indigo-800 text-sm leading-relaxed italic">
                    "{briefing.recoveryAlert}"
                </p>
            </section>
          </div>

          <div>
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-2">
              <span>📅</span> Today's Gentle Schedule
            </h3>
            <div className="bg-slate-900 text-slate-100 p-6 rounded-2xl font-mono text-sm leading-relaxed whitespace-pre-wrap border-t-4 border-indigo-500">
              {briefing.schedule}
            </div>
            <p className="mt-4 text-xs text-slate-400 text-center italic">
                Optimized for 3 hours of focus with mandatory cognitive resets.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IntelligenceBriefing;
