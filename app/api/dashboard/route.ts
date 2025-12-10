import { NextResponse } from 'next/server';
import type {
  DashboardData,
  ActivityLog,
  StreakData,
  StressChartData,
  MissionsChartData,
  MinutesChartData,
} from '@/lib/analytics';
import {
  calculateStreak,
  getNextMilestone,
  getStreakMessage,
  analyzeStressTrend,
  generateMissionsChartData,
  aggregateDailyActivity,
  generateMinutesChartData,
} from '@/lib/analytics';

// Mock activity logs for demo
const MOCK_ACTIVITY_LOGS: ActivityLog[] = [
  // Today
  {
    id: '1',
    userId: 'user-1',
    type: 'mission_completed',
    payload: { missionId: 'm1', levelId: 'EASY', durationMin: 5, tags: ['breathing', 'grounding'] },
    createdAt: new Date(),
  },
  // Yesterday
  {
    id: '2',
    userId: 'user-1',
    type: 'mission_completed',
    payload: { missionId: 'm2', levelId: 'SOS', durationMin: 3, tags: ['breathing'] },
    createdAt: new Date(Date.now() - 86400000),
  },
  {
    id: '3',
    userId: 'user-1',
    type: 'assessment_completed',
    payload: { assessmentId: 'a1', stressScore: 42, severity: 'moderate' },
    createdAt: new Date(Date.now() - 86400000),
  },
  // 2 days ago
  {
    id: '4',
    userId: 'user-1',
    type: 'mission_completed',
    payload: { missionId: 'm3', levelId: 'EASY', durationMin: 7, tags: ['mindfulness', 'body'] },
    createdAt: new Date(Date.now() - 2 * 86400000),
  },
  // 3 days ago
  {
    id: '5',
    userId: 'user-1',
    type: 'mission_completed',
    payload: { missionId: 'm4', levelId: 'MEDIUM', durationMin: 10, tags: ['journaling'] },
    createdAt: new Date(Date.now() - 3 * 86400000),
  },
  {
    id: '6',
    userId: 'user-1',
    type: 'badge_earned',
    payload: { badgeId: 'first_mission' },
    createdAt: new Date(Date.now() - 3 * 86400000),
  },
  // 5 days ago
  {
    id: '7',
    userId: 'user-1',
    type: 'mission_completed',
    payload: { missionId: 'm5', levelId: 'EASY', durationMin: 5, tags: ['breathing'] },
    createdAt: new Date(Date.now() - 5 * 86400000),
  },
  {
    id: '8',
    userId: 'user-1',
    type: 'assessment_completed',
    payload: { assessmentId: 'a2', stressScore: 55, severity: 'moderate' },
    createdAt: new Date(Date.now() - 5 * 86400000),
  },
  // 7 days ago
  {
    id: '9',
    userId: 'user-1',
    type: 'mission_completed',
    payload: { missionId: 'm6', levelId: 'SOS', durationMin: 3, tags: ['grounding'] },
    createdAt: new Date(Date.now() - 7 * 86400000),
  },
  // 10 days ago
  {
    id: '10',
    userId: 'user-1',
    type: 'assessment_completed',
    payload: { assessmentId: 'a3', stressScore: 68, severity: 'high' },
    createdAt: new Date(Date.now() - 10 * 86400000),
  },
  // 14 days ago
  {
    id: '11',
    userId: 'user-1',
    type: 'assessment_completed',
    payload: { assessmentId: 'a4', stressScore: 72, severity: 'high' },
    createdAt: new Date(Date.now() - 14 * 86400000),
  },
];

const MOCK_TODAYS_PLAN = [
  {
    missionId: '1',
    missionTitle: 'Thở 4-7-8',
    levelId: 'SOS',
    isCompleted: true,
  },
  {
    missionId: '2',
    missionTitle: 'Ba Điều Biết Ơn Buổi Sáng',
    levelId: 'EASY',
    isCompleted: false,
  },
  {
    missionId: '3',
    missionTitle: 'Body Scan Ngắn',
    levelId: 'EASY',
    isCompleted: false,
  },
];

const MOTIVATIONAL_MESSAGES = [
  'Mỗi bước nhỏ đều đáng quý. Bạn đang làm rất tốt! 💚',
  'Hôm nay bạn đã dành thời gian cho mình. Tuyệt vời! ✨',
  'Chăm sóc bản thân là một hành trình, không phải đích đến. 🌱',
  'Bạn đang trên đà tiến bộ. Tiếp tục nhé! 🚀',
  'Cảm xúc của bạn được chấp nhận. Bạn xứng đáng được chăm sóc. 💜',
];

export async function GET() {
  try {
    // In production: fetch from database based on authenticated user
    // const user = await getAuthenticatedUser();
    // const logs = await getActivityLogs(user.id);

    const logs = MOCK_ACTIVITY_LOGS;

    // Calculate streak
    const missionDates = logs
      .filter(l => l.type === 'mission_completed')
      .map(l => l.createdAt.toISOString().split('T')[0]);
    const streakData = calculateStreak(missionDates);

    // Calculate weekly stats
    const dailyActivity = aggregateDailyActivity(logs, 14);
    const last7Days = dailyActivity.slice(0, 7);
    const minutesThisWeek = last7Days.reduce((sum, d) => sum + d.minutesPracticed, 0);
    const missionsThisWeek = last7Days.reduce((sum, d) => sum + d.missionsCompleted, 0);

    // Charts data
    const assessmentLogs = logs.filter(l => l.type === 'assessment_completed');
    const missionLogs = logs.filter(l => l.type === 'mission_completed');

    const stressChart = analyzeStressTrend(assessmentLogs);
    const missionsChart = generateMissionsChartData(missionLogs);
    const minutesChart = generateMinutesChartData(dailyActivity);

    // Recent badges
    const recentBadges = logs
      .filter(l => l.type === 'badge_earned')
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
      .slice(0, 3)
      .map(l => ({
        id: l.payload.badgeId as string,
        earnedAt: l.createdAt.toISOString(),
      }));

    // Nearby badges (mock - would calculate from badge progress)
    const nearbyBadges = [
      { id: 'breathing_beginner', progress: 2, target: 3 },
      { id: 'three_day_streak', progress: 3, target: 3 },
      { id: 'mindfulness_starter', progress: 1, target: 3 },
    ];

    // Next milestone
    const nextMilestone = getNextMilestone(streakData.currentStreak);

    // Random motivational message
    const motivationalMessage =
      MOTIVATIONAL_MESSAGES[Math.floor(Math.random() * MOTIVATIONAL_MESSAGES.length)];

    const dashboardData: DashboardData = {
      currentStreak: streakData,
      minutesThisWeek,
      missionsThisWeek,
      stressChart,
      missionsChart,
      minutesChart,
      recentBadges,
      nearbyBadges,
      todaysPlan: MOCK_TODAYS_PLAN,
      motivationalMessage,
      nextMilestone,
    };

    return NextResponse.json(dashboardData);
  } catch (error) {
    console.error('Dashboard API error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch dashboard data' },
      { status: 500 }
    );
  }
}
