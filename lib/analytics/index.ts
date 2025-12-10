/**
 * Analytics Module
 * Export all analytics utilities
 */

// Types
export * from './types';

// Streak utilities
export {
  STREAK_MILESTONES,
  calculateStreak,
  getNextMilestone,
  getAchievedMilestones,
  getCurrentMilestone,
  checkNewMilestone,
  getStreakMessage,
  getStreakUrgencyMessage,
} from './streak';

// Aggregator utilities
export {
  aggregateDailyActivity,
  calculateWeeklyInsights,
  calculateMonthlyInsights,
  analyzeStressTrend,
  generateMissionsChartData,
  generateMinutesChartData,
  generateUserInsights,
} from './aggregator';

// Chart utilities
export {
  CHART_COLORS,
  TREND_CONFIG,
  formatNumber,
  formatMinutes,
  formatChartDate,
  getDayName,
  calculatePercentage,
  getPercentageChange,
  normalizeChartData,
  fillMissingDates,
  getStressColor,
  getStressLabel,
  getTrendConfig,
  getStaggerDelay,
  easings,
} from './charts';
