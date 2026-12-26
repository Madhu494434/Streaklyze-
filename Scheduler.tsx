
import React, { useState } from 'react';
import { Task } from '../types';
import { generateSchedule } from '../services/geminiService';

interface SchedulerProps {
  tasks: Task[];
  addTask: (task: Task) => void;
}

const Scheduler: React.FC<SchedulerProps> = ({ tasks, addTask }) => {
  const [preferences, setPreferences] = useState("I prefer morning study blocks and need a 10-minute break every hour.");
  const [isGenerating, setIsGenerating] = useState(false);
  const [schedule, setSchedule] = useState<string | null>(null);

  const handleGenerate = async () => {
    setIsGenerating(true);
    const result = await generateSchedule(tasks, preferences);
    setSchedule(result || "Failed to generate schedule.");
    setIsGenerating(false);
  };

  return (
    <div className="space-y-6">
      <div className="glass-card p-8 rounded-2xl border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Smart Scheduler</h2>
        <p className="text-slate-500 mb-8">Gemini will organize your tasks into an achievable, well-being-first routine.</p>
        
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">My Learning Style & Preferences</label>
            <textarea 
              className="w-full h-32 p-4 rounded-xl border border-slate-200 bg-slate-50 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all text-slate-700 leading-relaxed"
              value={preferences}
              onChange={(e) => setPreferences(e.target.value)}
              placeholder="Tell Gemini how you study best..."
            />
          </div>

          <div className="flex flex-col md:flex-row items-center gap-4">
            <button 
              onClick={handleGenerate}
              disabled={isGenerating}
              className={`px-8 py-4 rounded-xl font-bold text-white shadow-lg transition-all flex items-center gap-2 ${
                isGenerating 
                  ? 'bg-slate-400 cursor-not-allowed' 
                  : 'bg-indigo-600 hover:bg-indigo-700 hover:shadow-indigo-500/30'
              }`}
            >
              {isGenerating ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Thinking...
                </>
              ) : (
                <>
                  <span>✨</span> Generate Daily Plan
                </>
              )}
            </button>
            <span className="text-sm text-slate-400 italic">Powered by Gemini 3 Pro</span>
          </div>
        </div>
      </div>

      {schedule && (
        <div className="glass-card p-8 rounded-2xl border-l-4 border-l-indigo-500 bg-white animate-in slide-in-from-bottom-4 duration-500">
          <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
            <span>📅</span> Your Intelligent Schedule
          </h3>
          <div className="prose prose-slate max-w-none">
            <div className="whitespace-pre-wrap text-slate-700 leading-loose">
              {schedule}
            </div>
          </div>
          <div className="mt-8 pt-6 border-t border-slate-100 flex gap-4">
            <button className="text-sm font-semibold text-indigo-600 px-4 py-2 hover:bg-indigo-50 rounded-lg">Apply to Calendar</button>
            <button className="text-sm font-semibold text-slate-400 px-4 py-2 hover:text-slate-600" onClick={() => setSchedule(null)}>Clear</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Scheduler;
