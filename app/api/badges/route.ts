import { NextResponse } from 'next/server';
import type { Badge } from '@/lib/gamification/badges';
import { BADGES, BADGE_CATEGORIES } from '@/lib/gamification/badges';

// Simple progress type for API response
type SimpleProgress = {
  current: number;
  target: number;
  percentage: number;
};

// Mock user badge progress
const MOCK_USER_BADGES: {
  earnedBadges: { badgeId: string; earnedAt: string }[];
  progress: Record<string, { current: number; target: number }>;
} = {
  earnedBadges: [
    { badgeId: 'first_mission', earnedAt: '2024-12-01T10:00:00Z' },
    { badgeId: 'breathing_beginner', earnedAt: '2024-12-03T14:30:00Z' },
  ],
  progress: {
    // Streak badges
    three_day_streak: { current: 3, target: 3 },
    seven_day_streak: { current: 3, target: 7 },
    thirty_day_streak: { current: 3, target: 30 },

    // Mission badges
    first_mission: { current: 1, target: 1 },
    ten_missions: { current: 6, target: 10 },
    fifty_missions: { current: 6, target: 50 },

    // Breathing badges
    breathing_beginner: { current: 3, target: 3 },
    breathing_pro: { current: 3, target: 10 },
    breathing_master: { current: 3, target: 30 },

    // Mindfulness badges
    mindfulness_starter: { current: 1, target: 3 },
    mindfulness_practitioner: { current: 1, target: 10 },

    // Journaling badges
    journal_opener: { current: 2, target: 3 },
    journal_writer: { current: 2, target: 10 },

    // Time badges
    hour_invested: { current: 45, target: 60 },
    five_hours: { current: 45, target: 300 },
  },
};

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const includeProgress = searchParams.get('includeProgress') !== 'false';

    // In production: fetch from database based on authenticated user
    // const user = await getAuthenticatedUser();
    // const userBadges = await getUserBadges(user.id);

    const userBadges = MOCK_USER_BADGES;

    // Filter badges by category if specified
    let badges = [...BADGES];
    if (category && category !== 'all') {
      badges = badges.filter(b => b.category === category);
    }

    // Map badges with user progress
    const badgesWithProgress: (Badge & {
      isEarned: boolean;
      earnedAt?: string;
      progress?: SimpleProgress;
    })[] = badges.map(badge => {
      const earned = userBadges.earnedBadges.find(eb => eb.badgeId === badge.id);
      const progress = userBadges.progress[badge.id];

      return {
        ...badge,
        isEarned: !!earned,
        earnedAt: earned?.earnedAt,
        progress: includeProgress && progress
          ? {
              current: progress.current,
              target: progress.target,
              percentage: Math.round((progress.current / progress.target) * 100),
            }
          : undefined,
      };
    });

    // Sort: earned first, then by progress percentage
    badgesWithProgress.sort((a, b) => {
      if (a.isEarned && !b.isEarned) return -1;
      if (!a.isEarned && b.isEarned) return 1;
      const aProgress = a.progress?.percentage || 0;
      const bProgress = b.progress?.percentage || 0;
      return bProgress - aProgress;
    });

    // Stats
    const earnedCount = badgesWithProgress.filter(b => b.isEarned).length;
    const totalCount = badgesWithProgress.length;
    const nearCompletion = badgesWithProgress.filter(
      b => !b.isEarned && b.progress && b.progress.percentage >= 66
    );

    return NextResponse.json({
      badges: badgesWithProgress,
      categories: BADGE_CATEGORIES,
      stats: {
        earned: earnedCount,
        total: totalCount,
        nearCompletion: nearCompletion.length,
      },
    });
  } catch (error) {
    console.error('Badges API error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch badges' },
      { status: 500 }
    );
  }
}
