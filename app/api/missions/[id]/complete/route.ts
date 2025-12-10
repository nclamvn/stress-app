import { NextResponse } from 'next/server';
import { checkNewMilestone, calculateStreak, STREAK_MILESTONES } from '@/lib/analytics';

interface CompleteRequest {
  durationMin: number;
  rating?: number;
  notes?: string;
}

// Mock user data - in production, fetch from DB
const MOCK_USER_MISSION_DATES = [
  new Date().toISOString().split('T')[0], // Today
  new Date(Date.now() - 86400000).toISOString().split('T')[0], // Yesterday
  new Date(Date.now() - 2 * 86400000).toISOString().split('T')[0], // 2 days ago
];

const ENCOURAGEMENT_MESSAGES = [
  'Bạn đã dành thời gian cho bản thân - đó là điều đáng quý!',
  'Mỗi bước nhỏ đều đưa bạn đến gần hơn với sự bình yên.',
  'Tuyệt vời! Cơ thể và tâm trí của bạn cảm ơn bạn đấy.',
  'Bạn đang xây dựng thói quen tốt. Tiếp tục nhé!',
  'Chăm sóc bản thân là một hành động yêu thương.',
  'Bạn thật sự xứng đáng với khoảng thời gian này.',
];

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body: CompleteRequest = await request.json();

    // In production:
    // 1. Validate mission exists
    // 2. Record completion in database
    // 3. Calculate actual streak from user's history
    // 4. Check and award badges
    // 5. Update user stats

    // Calculate streak (mock - would use real user data)
    const today = new Date().toISOString().split('T')[0];
    const updatedDates = [...MOCK_USER_MISSION_DATES];
    if (!updatedDates.includes(today)) {
      updatedDates.push(today);
    }

    const previousStreak = calculateStreak(MOCK_USER_MISSION_DATES);
    const currentStreak = calculateStreak(updatedDates);

    // Check for new milestone
    const newMilestone = checkNewMilestone(
      previousStreak.currentStreak,
      currentStreak.currentStreak
    );

    // Check for badges (mock - would check against badge requirements)
    const badgesEarned: string[] = [];

    // First mission badge
    if (MOCK_USER_MISSION_DATES.length === 0) {
      badgesEarned.push('first_mission');
    }

    // Streak badges
    if (currentStreak.currentStreak === 3 && previousStreak.currentStreak < 3) {
      badgesEarned.push('three_day_streak');
    }

    // Random encouragement
    const encouragement =
      ENCOURAGEMENT_MESSAGES[Math.floor(Math.random() * ENCOURAGEMENT_MESSAGES.length)];

    // Build response
    const response = {
      success: true,
      completionId: `completion-${Date.now()}`,
      missionId: id,
      completedAt: new Date().toISOString(),

      // Gamification results
      result: {
        streakUpdate: {
          previousStreak: previousStreak.currentStreak,
          currentStreak: currentStreak.currentStreak,
          isNewMilestone: !!newMilestone,
          milestoneLabel: newMilestone?.label,
        },
        badgesEarned,
        xpEarned: body.durationMin * 10, // 10 XP per minute
        encouragement,
      },

      // Saved data
      saved: {
        rating: body.rating,
        notes: body.notes,
        durationMin: body.durationMin,
      },
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error('Mission complete error:', error);
    return NextResponse.json(
      { error: 'Failed to complete mission' },
      { status: 500 }
    );
  }
}
