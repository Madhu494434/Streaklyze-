
import React, { useState } from 'react';
import { UserStats } from '../types';
import { getRecoveryPlan } from '../services/geminiService';

interface RecoveryPanelProps {
  stats: UserStats;
}

const RecoveryPanel: React.FC<RecoveryPanelProps> = ({ stats }) => {
  const [reason, setReason] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [plan, setPlan] = useState<string | null>(null);

  const handleRecover = async () => {
    if (!reason.trim()) return;
    setIsGenerating(true);
    const result = await getRecoveryPlan(stats.bestStreak, reason);
    setPlan(result);
    setIsGenerating(false);
  };

  return (
    <div className="space-y-6">
      <div className="glass-card p-10 rounded-2xl border border-slate-200 text-center max-w-2xl mx-auto">
        <div className="w-20 h-20 bg-amber-100 text-4xl flex items-center justify-center rounded-3xl mx-auto mb-6">
          🩹
        </div>
        <h2 className="text-3xl font-bold text-slate-800 mb-3">Streak Recovery Hub</h2>
        <p className="text-slate-500 mb-8">
          Breaks happen. Life happens. What matters is the comeback. 
          Tell Gemini why you missed your rhythm, and we'll build a gentle path back.
        </p>

        <div className="space-y-6 text-left">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">What happened? (No judgment, we promise)</label>
            <textarea 
              className="w-full h-24 p-4 rounded-xl border border-slate-200 bg-slate-50 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              placeholder="e.g. I was overwhelmed with family events, or just needed a mental break."
              value={reason}
              onChange={(e) => setReason(e.target.value)}
            />
          </div>

          <button 
            onClick={handleRecover}
            disabled={isGenerating || !reason}
            className={`w-full py-4 rounded-xl font-bold text-white shadow-lg transition-all ${
              isGenerating || !reason 
                ? 'bg-slate-300' 
                : 'bg-indigo-600 hover:bg-indigo-700'
            }`}
          >
            {isGenerating ? "Gemini is building your bridge back..." : "Get My Recovery Plan"}
          </button>
        </div>
      </div>

      {plan && (
        <div className="glass-card p-8 rounded-2xl border border-indigo-200 bg-indigo-50/30 max-w-2xl mx-auto animate-in fade-in slide-in-from-top-4 duration-500">
          <h3 className="text-lg font-bold text-indigo-900 mb-4 flex items-center gap-2">
            <span>🌟</span> Your "Gentle Reset" Plan
          </h3>
          <div className="prose prose-indigo max-w-none">
            <div className="whitespace-pre-wrap text-indigo-900/80 leading-relaxed italic">
              {plan}
            </div>
          </div>
          <button 
            className="mt-6 w-full py-3 bg-white border border-indigo-200 text-indigo-600 font-bold rounded-xl hover:bg-indigo-50 transition-colors"
            onClick={() => { setPlan(null); setReason(""); }}
          >
            Got it, let's start fresh!
          </button>
        </div>
      )}
    </div>
  );
};

export default RecoveryPanel;
