
export interface Task {
  id: string;
  title: string;
  subject: string;
  estimatedHours: number;
  priority: 'low' | 'medium' | 'high';
  completed: boolean;
  dueDate: string;
}

export interface DailyLog {
  date: string;
  studyHours: number;
  burnoutLevel: number; // 0-100
  mood: 'great' | 'okay' | 'tired' | 'stressed';
  tasksCompleted: number;
}

export interface UserStats {
  currentStreak: number;
  bestStreak: number;
  totalStudyHours: number;
  consistencyScore: number;
}

export interface AIResponse {
  type: 'schedule' | 'burnout' | 'motivation' | 'recovery';
  content: string;
  data?: any;
}

export enum AppSection {
  Dashboard = 'dashboard',
  Scheduler = 'scheduler',
  Insights = 'insights',
  Recovery = 'recovery'
}
