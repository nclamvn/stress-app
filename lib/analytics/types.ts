/**
 * Analytics Types
 * Types for user activity tracking, insights, and gamification analytics
 */

// ============ Activity Tracking ============

export type ActivityType =
  | 'mission_started'
  | 'mission_completed'
  | 'mission_skipped'
  | 'assessment_completed'
  | 'chat_session'
  | 'expert_request'
  | 'badge_earned'
  | 'streak_milestone';

export interface ActivityLog {
  id: string;
  userId: string;
  type: ActivityType;
  payload: Record<string, unknown>;
  createdAt: Date;
}

// ============ Streak ============

export interface StreakData {
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: string; // ISO date string YYYY-MM-DD
  isActiveToday: boolean;
  streakStartDate: string | null;
}

export interface StreakMilestone {
  days: number;
  label: string;
  emoji: string;
  message: string;
}

// ============ User Insights ============

export interface DailyActivity {
  date: string; // ISO date string YYYY-MM-DD
  missionsCompleted: number;
  minutesPracticed: number;
  stressLevel: number | null; // from assessment, 0-100
}

export interface WeeklyInsights {
  weekStart: string;
  weekEnd: string;
  totalMissions: number;
  totalMinutes: number;
  averageStress: number | null;
  streakDays: number;
  topTags: string[];
  missionsByLevel: Record<string, number>;
}

export interface MonthlyInsights {
  month: string; // YYYY-MM
  totalMissions: number;
  totalMinutes: number;
  averageStress: number | null;
  badgesEarned: string[];
  longestStreak: number;
  missionsByLevel: Record<string, number>;
}

export interface UserInsights {
  userId: string;
  // Current stats
  currentStreak: StreakData;
  totalMissionsCompleted: number;
  totalMinutesPracticed: number;
  totalBadgesEarned: number;

  // Time-based data
  dailyActivity: DailyActivity[];
  weeklyInsights: WeeklyInsights | null;
  monthlyInsights: MonthlyInsights | null;

  // Trends
  stressTrend: 'improving' | 'stable' | 'worsening' | 'insufficient_data';
  activityTrend: 'increasing' | 'stable' | 'decreasing' | 'insufficient_data';

  // Recommendations
  suggestedFocus: string[];
}

// ============ Charts Data ============

export interface ChartDataPoint {
  label: string;
  value: number;
  color?: string;
}

export interface StressChartData {
  points: {
    date: string;
    score: number;
    severity: string;
  }[];
  averageScore: number;
  trend: 'improving' | 'stable' | 'worsening' | 'insufficient_data';
  trendPercentage: number; // positive = improving
}

export interface MissionsChartData {
  byLevel: ChartDataPoint[];
  byTag: ChartDataPoint[];
  total: number;
  thisWeek: number;
  lastWeek: number;
}

export interface MinutesChartData {
  daily: {
    date: string;
    minutes: number;
  }[];
  totalThisWeek: number;
  totalLastWeek: number;
  averagePerDay: number;
}

// ============ Dashboard ============

export interface DashboardData {
  // Hero stats
  currentStreak: StreakData;
  minutesThisWeek: number;
  missionsThisWeek: number;

  // Charts
  stressChart: StressChartData;
  missionsChart: MissionsChartData;
  minutesChart: MinutesChartData;

  // Badges
  recentBadges: {
    id: string;
    earnedAt: string;
  }[];
  nearbyBadges: {
    id: string;
    progress: number;
    target: number;
  }[];

  // Quick actions
  todaysPlan: {
    missionId: string;
    missionTitle: string;
    levelId: string;
    isCompleted: boolean;
  }[];

  // Motivational
  motivationalMessage: string;
  nextMilestone: StreakMilestone | null;
}

// ============ Leaderboard (Future) ============

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  displayName: string;
  avatar?: string;
  score: number;
  streak: number;
  badgeCount: number;
}

// ============ Export Types ============

export interface ExportData {
  userId: string;
  exportedAt: string;
  insights: UserInsights;
  activityLog: ActivityLog[];
}
