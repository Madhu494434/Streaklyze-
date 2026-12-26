
import React, { useState, useEffect } from 'react';
import { UserStats, DailyLog, Task } from '../types';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { getQuickMotivation } from '../services/geminiService';
import IntelligenceBriefing from './IntelligenceBriefing';

interface DashboardProps {
  stats: UserStats;
  logs: DailyLog[];
  tasks: Task[];
  toggleTask: (id: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ stats, logs, tasks, toggleTask }) => {
  const [motivation, setMotivation] = useState("Loading intelligence...");

  useEffect(() => {
    getQuickMotivation(stats).then(setMotivation);
  }, [stats]);

  const chartData = logs.map(log => ({
    name: log.date.split('-').slice(1).join('/'),
    hours: log.studyHours,
    burnout: log.burnoutLevel
  }));

  const pendingTasks = tasks.filter(t => !t.completed);

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      {/* Prime Intelligence Briefing for the specific scenario */}
      <IntelligenceBriefing tasks={tasks} logs={logs} stats={stats} />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6 rounded-2xl shadow-sm bg-gradient-to-br from-slate-800 to-slate-900 text-white border-b-4 border-indigo-500">
          <h3 className="text-slate-400 font-medium mb-1 flex justify-between items-center">
            Consistency Score
            <span className="text-[10px] bg-slate-700 px-2 py-0.5 rounded uppercase">Current Week</span>
          </h3>
          <p className="text-4xl font-bold mb-4">{stats.consistencyScore}%</p>
          <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden">
            <div 
              className="bg-indigo-400 h-full transition-all duration-1000" 
              style={{ width: `${stats.consistencyScore}%` }}
            ></div>
          </div>
        </div>

        <div className="glass-card p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-slate-500 font-medium mb-1">Lifetime Study</h3>
          <p className="text-4xl font-bold text-slate-800">{stats.totalStudyHours}h</p>
          <p className="text-sm text-indigo-500 font-medium mt-2 flex items-center gap-1">
            <span>📈</span> Rebuilding momentum
          </p>
        </div>

        <div className="glass-card p-6 rounded-2xl shadow-sm border border-slate-200 bg-indigo-50/50">
          <h3 className="text-indigo-700 font-medium mb-2 flex items-center gap-2">
            <span>✨</span> Quick Insight
          </h3>
          <p className="text-slate-700 text-sm leading-relaxed italic">
            "{motivation}"
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card p-6 rounded-2xl border border-slate-200 bg-white">
          <h3 className="text-lg font-bold mb-6 text-slate-800 flex items-center justify-between">
            Learning Rhythm
            <span className="text-xs font-normal text-slate-400 italic">Last 5 days</span>
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="hours" stroke="#6366f1" fillOpacity={1} fill="url(#colorHours)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card p-6 rounded-2xl border border-slate-200 bg-white flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-slate-800">Target Subjects</h3>
            <span className="text-sm text-indigo-600 font-semibold">{pendingTasks.length} pending focus</span>
          </div>
          <div className="space-y-4 flex-1">
            {tasks.map(task => (
              <div 
                key={task.id} 
                className={`flex items-center p-4 rounded-xl border transition-all ${
                  task.completed ? 'bg-slate-50 border-slate-100 opacity-60' : 'bg-white border-slate-200 shadow-sm'
                }`}
              >
                <input 
                  type="checkbox" 
                  checked={task.completed} 
                  onChange={() => toggleTask(task.id)}
                  className="w-5 h-5 rounded-full border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer" 
                />
                <div className="ml-4 flex-1">
                  <h4 className={`font-semibold ${task.completed ? 'line-through' : 'text-slate-800'}`}>{task.title}</h4>
                  <span className="text-xs text-slate-400 font-medium">{task.subject} • {task.estimatedHours}h target</span>
                </div>
                <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                  task.priority === 'high' ? 'bg-red-50 text-red-600' : 
                  task.priority === 'medium' ? 'bg-amber-50 text-amber-600' : 
                  'bg-slate-50 text-slate-600'
                }`}>
                  {task.priority}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
