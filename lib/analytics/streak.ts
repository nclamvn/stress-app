/**
 * Streak Calculation Utilities
 * Handles streak logic, milestones, and motivational messages
 */

import type { StreakData, StreakMilestone } from './types';

// ============ Streak Milestones ============

export const STREAK_MILESTONES: StreakMilestone[] = [
  {
    days: 3,
    label: 'Ba ngày kiên trì',
    emoji: '🔥',
    message: 'Bạn đã giữ được 3 ngày liên tiếp! Tiếp tục nhé!',
  },
  {
    days: 7,
    label: 'Một tuần tuyệt vời',
    emoji: '⭐',
    message: 'Một tuần hoàn hảo! Bạn đang tạo thói quen tốt.',
  },
  {
    days: 14,
    label: 'Hai tuần vững chắc',
    emoji: '💪',
    message: 'Hai tuần rồi đấy! Thói quen đang hình thành.',
  },
  {
    days: 21,
    label: 'Ba tuần - Thói quen mới',
    emoji: '🌟',
    message: '21 ngày là đủ để tạo thói quen mới. Tuyệt vời!',
  },
  {
    days: 30,
    label: 'Một tháng kiên trì',
    emoji: '🏆',
    message: 'Một tháng trọn vẹn! Bạn thật sự đáng ngưỡng mộ.',
  },
  {
    days: 60,
    label: 'Hai tháng vàng',
    emoji: '👑',
    message: 'Hai tháng liên tục! Bạn là nguồn cảm hứng.',
  },
  {
    days: 90,
    label: 'Ba tháng - Master',
    emoji: '🎖️',
    message: 'Ba tháng! Bạn đã thật sự làm chủ thói quen này.',
  },
  {
    days: 180,
    label: 'Nửa năm huyền thoại',
    emoji: '💎',
    message: 'Nửa năm kiên trì! Bạn là huyền thoại.',
  },
  {
    days: 365,
    label: 'Một năm phi thường',
    emoji: '🌈',
    message: 'MỘT NĂM! Không có gì có thể ngăn cản bạn.',
  },
];

// ============ Streak Calculation ============

/**
 * Calculate streak from activity dates
 * @param activityDates - Array of dates when user was active (ISO strings)
 * @returns StreakData object
 */
export function calculateStreak(activityDates: string[]): StreakData {
  if (activityDates.length === 0) {
    return {
      currentStreak: 0,
      longestStreak: 0,
      lastActiveDate: '',
      isActiveToday: false,
      streakStartDate: null,
    };
  }

  // Sort dates descending (most recent first)
  const sortedDates = [...activityDates]
    .map(d => d.split('T')[0]) // Normalize to YYYY-MM-DD
    .sort((a, b) => b.localeCompare(a));

  // Remove duplicates
  const uniqueDates = Array.from(new Set(sortedDates));

  const today = new Date().toISOString().split('T')[0];
  const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

  const lastActiveDate = uniqueDates[0];
  const isActiveToday = lastActiveDate === today;

  // Calculate current streak
  let currentStreak = 0;
  let streakStartDate: string | null = null;
  let checkDate = isActiveToday ? today : yesterday;

  // Only count streak if active today or yesterday
  if (lastActiveDate === today || lastActiveDate === yesterday) {
    for (const date of uniqueDates) {
      if (date === checkDate) {
        currentStreak++;
        streakStartDate = date;
        // Move to previous day
        const prevDate = new Date(checkDate);
        prevDate.setDate(prevDate.getDate() - 1);
        checkDate = prevDate.toISOString().split('T')[0];
      } else if (date < checkDate) {
        // Gap in streak
        break;
      }
    }
  }

  // Calculate longest streak
  let longestStreak = 0;
  let tempStreak = 1;

  for (let i = 0; i < uniqueDates.length - 1; i++) {
    const current = new Date(uniqueDates[i]);
    const next = new Date(uniqueDates[i + 1]);
    const diffDays = Math.round((current.getTime() - next.getTime()) / 86400000);

    if (diffDays === 1) {
      tempStreak++;
    } else {
      longestStreak = Math.max(longestStreak, tempStreak);
      tempStreak = 1;
    }
  }
  longestStreak = Math.max(longestStreak, tempStreak, currentStreak);

  return {
    currentStreak,
    longestStreak,
    lastActiveDate,
    isActiveToday,
    streakStartDate,
  };
}

// ============ Milestone Helpers ============

/**
 * Get the next milestone based on current streak
 */
export function getNextMilestone(currentStreak: number): StreakMilestone | null {
  return STREAK_MILESTONES.find(m => m.days > currentStreak) || null;
}

/**
 * Get achieved milestones based on current streak
 */
export function getAchievedMilestones(currentStreak: number): StreakMilestone[] {
  return STREAK_MILESTONES.filter(m => m.days <= currentStreak);
}

/**
 * Get the most recent achieved milestone
 */
export function getCurrentMilestone(currentStreak: number): StreakMilestone | null {
  const achieved = getAchievedMilestones(currentStreak);
  return achieved.length > 0 ? achieved[achieved.length - 1] : null;
}

/**
 * Check if user just achieved a new milestone
 */
export function checkNewMilestone(
  previousStreak: number,
  currentStreak: number
): StreakMilestone | null {
  return STREAK_MILESTONES.find(
    m => m.days > previousStreak && m.days <= currentStreak
  ) || null;
}

// ============ Motivational Messages ============

const STREAK_MESSAGES = {
  zero: [
    'Hôm nay là ngày đầu tiên của hành trình mới! 🌱',
    'Mỗi hành trình đều bắt đầu từ bước đầu tiên. Bắt đầu nào! 💪',
    'Một ngày mới, một cơ hội mới. Sẵn sàng chưa? ✨',
  ],
  recovering: [
    'Đừng lo, streak là để xây dựng lại. Bắt đầu lại nào! 🔄',
    'Ngày hôm qua đã qua. Hôm nay là cơ hội mới! 🌅',
    'Không sao cả. Điều quan trọng là bạn đang quay lại! 💚',
  ],
  building: [
    'Đang xây dựng thói quen tốt! Tiếp tục nhé! 🔥',
    'Mỗi ngày một bước. Bạn đang làm rất tốt! ⭐',
    'Streak đang lên! Giữ vững nhịp độ! 🚀',
  ],
  strong: [
    'Thói quen đang hình thành! Tuyệt vời lắm! 💪',
    'Bạn đang trên đà chiến thắng! Đừng dừng lại! 🌟',
    'Streak mạnh mẽ! Bạn là nguồn cảm hứng! ✨',
  ],
  master: [
    'Bạn là bậc thầy của sự kiên trì! 🏆',
    'Không gì có thể ngăn cản bạn! Huyền thoại! 👑',
    'Streak này xứng đáng được tôn vinh! 🎖️',
  ],
};

/**
 * Get a motivational message based on streak status
 */
export function getStreakMessage(streak: StreakData): string {
  const { currentStreak, isActiveToday, lastActiveDate } = streak;

  // No activity ever
  if (!lastActiveDate) {
    return randomFrom(STREAK_MESSAGES.zero);
  }

  // Lost streak but coming back
  const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
  if (!isActiveToday && lastActiveDate !== yesterday && currentStreak === 0) {
    return randomFrom(STREAK_MESSAGES.recovering);
  }

  // Based on streak length
  if (currentStreak < 3) {
    return randomFrom(STREAK_MESSAGES.zero);
  } else if (currentStreak < 7) {
    return randomFrom(STREAK_MESSAGES.building);
  } else if (currentStreak < 21) {
    return randomFrom(STREAK_MESSAGES.strong);
  } else {
    return randomFrom(STREAK_MESSAGES.master);
  }
}

/**
 * Get urgency message if streak is about to break
 */
export function getStreakUrgencyMessage(streak: StreakData): string | null {
  if (streak.isActiveToday || streak.currentStreak === 0) {
    return null;
  }

  const now = new Date();
  const hour = now.getHours();

  if (hour >= 20) {
    return `⚡ Còn ${24 - hour} tiếng để giữ streak ${streak.currentStreak} ngày!`;
  } else if (hour >= 18) {
    return `🔔 Đừng quên làm nhiệm vụ hôm nay để giữ streak ${streak.currentStreak} ngày!`;
  }

  return null;
}

// ============ Helpers ============

function randomFrom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}
