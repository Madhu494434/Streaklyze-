
import React, { useState, useEffect } from 'react';
import { AppSection, Task, DailyLog, UserStats } from './types';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import Scheduler from './components/Scheduler';
import InsightPanel from './components/InsightPanel';
import RecoveryPanel from './components/RecoveryPanel';

const initialTasks: Task[] = [
  { id: '1', title: 'Calculus Assignment', subject: 'Mathematics', estimatedHours: 2, priority: 'high', completed: false, dueDate: '2023-12-05' },
  { id: '2', title: 'Quantum Mechanics Review', subject: 'Physics', estimatedHours: 1.5, priority: 'medium', completed: false, dueDate: '2023-12-05' },
  { id: '3', title: 'Neural Networks Basics', subject: 'AI', estimatedHours: 1.5, priority: 'low', completed: false, dueDate: '2023-12-05' },
];

const initialLogs: DailyLog[] = [
  { date: '2023-11-08', studyHours: 7, burnoutLevel: 60, mood: 'tired', tasksCompleted: 5 },
  { date: '2023-11-09', studyHours: 8, burnoutLevel: 70, mood: 'stressed', tasksCompleted: 6 },
  { date: '2023-11-10', studyHours: 7.5, burnoutLevel: 75, mood: 'tired', tasksCompleted: 4 },
  { date: '2023-11-11', studyHours: 6, burnoutLevel: 80, mood: 'stressed', tasksCompleted: 3 },
  { date: '2023-11-12', studyHours: 0, burnoutLevel: 90, mood: 'stressed', tasksCompleted: 0 }, // Missed Yesterday
];

const initialStats: UserStats = {
  currentStreak: 0,
  bestStreak: 5,
  totalStudyHours: 182,
  consistencyScore: 71,
};

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<AppSection>(AppSection.Dashboard);
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [logs, setLogs] = useState<DailyLog[]>(initialLogs);
  const [stats, setStats] = useState<UserStats>(initialStats);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const addTask = (task: Task) => setTasks([...tasks, task]);
  const toggleTask = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const renderSection = () => {
    switch (activeSection) {
      case AppSection.Dashboard:
        return <Dashboard stats={stats} logs={logs} tasks={tasks} toggleTask={toggleTask} />;
      case AppSection.Scheduler:
        return <Scheduler tasks={tasks} addTask={addTask} />;
      case AppSection.Insights:
        return <InsightPanel logs={logs} stats={stats} />;
      case AppSection.Recovery:
        return <RecoveryPanel stats={stats} />;
      default:
        return <Dashboard stats={stats} logs={logs} tasks={tasks} toggleTask={toggleTask} />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      <Sidebar 
        activeSection={activeSection} 
        setActiveSection={setActiveSection} 
        isOpen={isSidebarOpen} 
        setIsOpen={setIsSidebarOpen} 
      />
      
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header stats={stats} onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />
        
        <main className="flex-1 overflow-y-auto p-4 md:p-8 space-y-6">
          <div className="max-w-6xl mx-auto">
            {renderSection()}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
