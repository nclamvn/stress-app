/**
 * Analytics Aggregator
 * Aggregates user activity data into insights
 */

import type {
  ActivityLog,
  DailyActivity,
  WeeklyInsights,
  MonthlyInsights,
  UserInsights,
  StressChartData,
  MissionsChartData,
  MinutesChartData,
} from './types';
import { calculateStreak } from './streak';

// ============ Daily Activity Aggregation ============

/**
 * Aggregate activity logs into daily summaries
 */
export function aggregateDailyActivity(
  logs: ActivityLog[],
  days: number = 30
): DailyActivity[] {
  const dailyMap = new Map<string, DailyActivity>();

  // Initialize last N days
  for (let i = 0; i < days; i++) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split('T')[0];
    dailyMap.set(dateStr, {
      date: dateStr,
      missionsCompleted: 0,
      minutesPracticed: 0,
      stressLevel: null,
    });
  }

  // Aggregate logs
  for (const log of logs) {
    const dateStr = new Date(log.createdAt).toISOString().split('T')[0];
    const daily = dailyMap.get(dateStr);

    if (!daily) continue;

    switch (log.type) {
      case 'mission_completed':
        daily.missionsCompleted++;
        daily.minutesPracticed += (log.payload.durationMin as number) || 0;
        break;
      case 'assessment_completed':
        daily.stressLevel = (log.payload.stressScore as number) || null;
        break;
    }
  }

  // Sort by date descending and return
  return Array.from(dailyMap.values()).sort((a, b) =>
    b.date.localeCompare(a.date)
  );
}

// ============ Weekly Insights ============

/**
 * Calculate weekly insights from daily activity
 */
export function calculateWeeklyInsights(
  dailyActivity: DailyActivity[],
  missionLogs: ActivityLog[]
): WeeklyInsights {
  const now = new Date();
  const weekStart = new Date(now);
  weekStart.setDate(now.getDate() - now.getDay()); // Sunday
  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekStart.getDate() + 6);

  const weekStartStr = weekStart.toISOString().split('T')[0];
  const weekEndStr = weekEnd.toISOString().split('T')[0];

  // Filter this week's data
  const thisWeekActivity = dailyActivity.filter(
    d => d.date >= weekStartStr && d.date <= weekEndStr
  );

  // Calculate totals
  const totalMissions = thisWeekActivity.reduce(
    (sum, d) => sum + d.missionsCompleted, 0
  );
  const totalMinutes = thisWeekActivity.reduce(
    (sum, d) => sum + d.minutesPracticed, 0
  );

  // Calculate average stress
  const stressValues = thisWeekActivity
    .map(d => d.stressLevel)
    .filter((s): s is number => s !== null);
  const averageStress = stressValues.length > 0
    ? stressValues.reduce((a, b) => a + b, 0) / stressValues.length
    : null;

  // Count streak days this week
  const activeDates = thisWeekActivity
    .filter(d => d.missionsCompleted > 0)
    .map(d => d.date);
  const streakDays = activeDates.length;

  // Top tags from missions
  const tagCounts = new Map<string, number>();
  const thisWeekMissions = missionLogs.filter(l => {
    const date = new Date(l.createdAt).toISOString().split('T')[0];
    return date >= weekStartStr && date <= weekEndStr && l.type === 'mission_completed';
  });

  for (const log of thisWeekMissions) {
    const tags = (log.payload.tags as string[]) || [];
    for (const tag of tags) {
      tagCounts.set(tag, (tagCounts.get(tag) || 0) + 1);
    }
  }
  const topTags = Array.from(tagCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([tag]) => tag);

  // Missions by level
  const missionsByLevel: Record<string, number> = {};
  for (const log of thisWeekMissions) {
    const level = (log.payload.levelId as string) || 'unknown';
    missionsByLevel[level] = (missionsByLevel[level] || 0) + 1;
  }

  return {
    weekStart: weekStartStr,
    weekEnd: weekEndStr,
    totalMissions,
    totalMinutes,
    averageStress,
    streakDays,
    topTags,
    missionsByLevel,
  };
}

// ============ Monthly Insights ============

/**
 * Calculate monthly insights
 */
export function calculateMonthlyInsights(
  dailyActivity: DailyActivity[],
  missionLogs: ActivityLog[],
  badgeLogs: ActivityLog[]
): MonthlyInsights {
  const now = new Date();
  const monthStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  const monthStart = `${monthStr}-01`;
  const monthEnd = new Date(now.getFullYear(), now.getMonth() + 1, 0)
    .toISOString().split('T')[0];

  // Filter this month's data
  const thisMonthActivity = dailyActivity.filter(
    d => d.date >= monthStart && d.date <= monthEnd
  );

  // Calculate totals
  const totalMissions = thisMonthActivity.reduce(
    (sum, d) => sum + d.missionsCompleted, 0
  );
  const totalMinutes = thisMonthActivity.reduce(
    (sum, d) => sum + d.minutesPracticed, 0
  );

  // Calculate average stress
  const stressValues = thisMonthActivity
    .map(d => d.stressLevel)
    .filter((s): s is number => s !== null);
  const averageStress = stressValues.length > 0
    ? stressValues.reduce((a, b) => a + b, 0) / stressValues.length
    : null;

  // Badges earned this month
  const badgesEarned = badgeLogs
    .filter(l => {
      const date = new Date(l.createdAt).toISOString().split('T')[0];
      return date >= monthStart && date <= monthEnd && l.type === 'badge_earned';
    })
    .map(l => l.payload.badgeId as string);

  // Longest streak this month
  const activeDates = thisMonthActivity
    .filter(d => d.missionsCompleted > 0)
    .map(d => d.date);
  const streak = calculateStreak(activeDates);
  const longestStreak = streak.longestStreak;

  // Missions by level
  const thisMonthMissions = missionLogs.filter(l => {
    const date = new Date(l.createdAt).toISOString().split('T')[0];
    return date >= monthStart && date <= monthEnd && l.type === 'mission_completed';
  });
  const missionsByLevel: Record<string, number> = {};
  for (const log of thisMonthMissions) {
    const level = (log.payload.levelId as string) || 'unknown';
    missionsByLevel[level] = (missionsByLevel[level] || 0) + 1;
  }

  return {
    month: monthStr,
    totalMissions,
    totalMinutes,
    averageStress,
    badgesEarned,
    longestStreak,
    missionsByLevel,
  };
}

// ============ Stress Trend Analysis ============

/**
 * Analyze stress trend from assessment data
 */
export function analyzeStressTrend(
  assessmentLogs: ActivityLog[]
): StressChartData {
  const sortedLogs = assessmentLogs
    .filter(l => l.type === 'assessment_completed')
    .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())
    .slice(-10); // Last 10 assessments

  if (sortedLogs.length < 2) {
    return {
      points: sortedLogs.map(l => ({
        date: new Date(l.createdAt).toISOString().split('T')[0],
        score: (l.payload.stressScore as number) || 0,
        severity: (l.payload.severity as string) || 'unknown',
      })),
      averageScore: sortedLogs.length === 1
        ? (sortedLogs[0].payload.stressScore as number) || 0
        : 0,
      trend: 'insufficient_data',
      trendPercentage: 0,
    };
  }

  const points = sortedLogs.map(l => ({
    date: new Date(l.createdAt).toISOString().split('T')[0],
    score: (l.payload.stressScore as number) || 0,
    severity: (l.payload.severity as string) || 'unknown',
  }));

  const scores = points.map(p => p.score);
  const averageScore = scores.reduce((a, b) => a + b, 0) / scores.length;

  // Compare first half vs second half average
  const midpoint = Math.floor(scores.length / 2);
  const firstHalf = scores.slice(0, midpoint);
  const secondHalf = scores.slice(midpoint);

  const firstAvg = firstHalf.reduce((a, b) => a + b, 0) / firstHalf.length;
  const secondAvg = secondHalf.reduce((a, b) => a + b, 0) / secondHalf.length;

  const trendPercentage = firstAvg > 0
    ? ((firstAvg - secondAvg) / firstAvg) * 100
    : 0;

  let trend: StressChartData['trend'];
  if (Math.abs(trendPercentage) < 10) {
    trend = 'stable';
  } else if (trendPercentage > 0) {
    trend = 'improving'; // Score decreasing = stress improving
  } else {
    trend = 'worsening';
  }

  return {
    points,
    averageScore,
    trend,
    trendPercentage,
  };
}

// ============ Missions Chart Data ============

/**
 * Generate missions chart data
 */
export function generateMissionsChartData(
  missionLogs: ActivityLog[]
): MissionsChartData {
  const completedLogs = missionLogs.filter(l => l.type === 'mission_completed');

  // By level
  const levelCounts = new Map<string, number>();
  const tagCounts = new Map<string, number>();

  const now = new Date();
  const thisWeekStart = new Date(now);
  thisWeekStart.setDate(now.getDate() - now.getDay());
  const lastWeekStart = new Date(thisWeekStart);
  lastWeekStart.setDate(lastWeekStart.getDate() - 7);

  let thisWeek = 0;
  let lastWeek = 0;

  for (const log of completedLogs) {
    const level = (log.payload.levelId as string) || 'unknown';
    const tags = (log.payload.tags as string[]) || [];
    const logDate = new Date(log.createdAt);

    levelCounts.set(level, (levelCounts.get(level) || 0) + 1);

    for (const tag of tags) {
      tagCounts.set(tag, (tagCounts.get(tag) || 0) + 1);
    }

    if (logDate >= thisWeekStart) {
      thisWeek++;
    } else if (logDate >= lastWeekStart) {
      lastWeek++;
    }
  }

  const levelColors: Record<string, string> = {
    SOS: '#EF4444',
    EASY: '#22C55E',
    MEDIUM: '#F59E0B',
    HARD: '#8B5CF6',
    COMMUNITY: '#06B6D4',
  };

  return {
    byLevel: Array.from(levelCounts.entries()).map(([label, value]) => ({
      label,
      value,
      color: levelColors[label] || '#6B7280',
    })),
    byTag: Array.from(tagCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([label, value]) => ({ label, value })),
    total: completedLogs.length,
    thisWeek,
    lastWeek,
  };
}

// ============ Minutes Chart Data ============

/**
 * Generate minutes practiced chart data
 */
export function generateMinutesChartData(
  dailyActivity: DailyActivity[]
): MinutesChartData {
  const last7Days = dailyActivity.slice(0, 7).reverse();
  const previous7Days = dailyActivity.slice(7, 14);

  const totalThisWeek = last7Days.reduce((sum, d) => sum + d.minutesPracticed, 0);
  const totalLastWeek = previous7Days.reduce((sum, d) => sum + d.minutesPracticed, 0);
  const activeDays = last7Days.filter(d => d.minutesPracticed > 0).length;

  return {
    daily: last7Days.map(d => ({
      date: d.date,
      minutes: d.minutesPracticed,
    })),
    totalThisWeek,
    totalLastWeek,
    averagePerDay: activeDays > 0 ? Math.round(totalThisWeek / activeDays) : 0,
  };
}

// ============ Full User Insights ============

/**
 * Generate complete user insights from activity logs
 */
export function generateUserInsights(
  userId: string,
  logs: ActivityLog[]
): UserInsights {
  // Separate logs by type
  const missionLogs = logs.filter(l =>
    l.type === 'mission_completed' || l.type === 'mission_started' || l.type === 'mission_skipped'
  );
  const assessmentLogs = logs.filter(l => l.type === 'assessment_completed');
  const badgeLogs = logs.filter(l => l.type === 'badge_earned');

  // Daily activity
  const dailyActivity = aggregateDailyActivity(logs, 30);

  // Streak calculation
  const activeDates = dailyActivity
    .filter(d => d.missionsCompleted > 0)
    .map(d => d.date);
  const currentStreak = calculateStreak(activeDates);

  // Totals
  const totalMissionsCompleted = missionLogs.filter(
    l => l.type === 'mission_completed'
  ).length;
  const totalMinutesPracticed = missionLogs
    .filter(l => l.type === 'mission_completed')
    .reduce((sum, l) => sum + ((l.payload.durationMin as number) || 0), 0);
  const totalBadgesEarned = badgeLogs.length;

  // Weekly & Monthly
  const weeklyInsights = calculateWeeklyInsights(dailyActivity, missionLogs);
  const monthlyInsights = calculateMonthlyInsights(dailyActivity, missionLogs, badgeLogs);

  // Trends
  const stressData = analyzeStressTrend(assessmentLogs);
  const stressTrend = stressData.trend;

  // Activity trend (compare this week vs last week)
  const missionsData = generateMissionsChartData(missionLogs);
  let activityTrend: UserInsights['activityTrend'];
  if (missionsData.thisWeek === 0 && missionsData.lastWeek === 0) {
    activityTrend = 'insufficient_data';
  } else if (missionsData.thisWeek > missionsData.lastWeek) {
    activityTrend = 'increasing';
  } else if (missionsData.thisWeek < missionsData.lastWeek) {
    activityTrend = 'decreasing';
  } else {
    activityTrend = 'stable';
  }

  // Suggested focus based on activity
  const suggestedFocus: string[] = [];
  if (currentStreak.currentStreak === 0) {
    suggestedFocus.push('Bắt đầu lại streak với một nhiệm vụ nhẹ');
  }
  if (stressTrend === 'worsening') {
    suggestedFocus.push('Ưu tiên các bài tập thở và thư giãn');
  }
  if (totalMinutesPracticed < 30) {
    suggestedFocus.push('Tăng thời gian luyện tập lên ít nhất 30 phút/tuần');
  }

  return {
    userId,
    currentStreak,
    totalMissionsCompleted,
    totalMinutesPracticed,
    totalBadgesEarned,
    dailyActivity,
    weeklyInsights,
    monthlyInsights,
    stressTrend,
    activityTrend,
    suggestedFocus,
  };
}
