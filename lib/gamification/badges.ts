/**
 * Badge System Configuration
 *
 * Defines all badges (achievements) users can earn in the stress relief app.
 * Badges are designed to:
 * - Celebrate progress, not perfection
 * - Encourage consistency over intensity
 * - Recognize both small wins and big milestones
 * - Avoid creating pressure or competition
 *
 * Design Philosophy:
 * - Names are warm and encouraging (not military/aggressive)
 * - Icons use nature/growth metaphors
 * - Descriptions focus on the journey, not just the achievement
 */

import type { MissionTagId, MissionLevelId } from './levels';

// ============================================================================
// TYPE DEFINITIONS
// ============================================================================

/** Badge rarity/tier - affects visual styling */
export type BadgeLevel = 'bronze' | 'silver' | 'gold';

/** Categories for organizing badges */
export type BadgeCategory =
  | 'getting_started'   // First steps, onboarding
  | 'breathing'         // Breath work achievements
  | 'consistency'       // Streak-based achievements
  | 'kindness'          // Acts of kindness, helping others
  | 'social'            // Connection achievements
  | 'growth'            // Personal development
  | 'self_compassion'   // Self-care achievements
  | 'explorer'          // Trying new things
  | 'mastery';          // Long-term expertise

/** Unique badge identifiers */
export type BadgeId =
  // Getting Started
  | 'first_mission'
  | 'first_assessment'
  | 'profile_complete'
  // Breathing
  | 'breathing_beginner'
  | 'breathing_consistent'
  | 'breathing_master'
  // Consistency
  | 'three_day_streak'
  | 'weekly_warrior'
  | 'monthly_champion'
  | 'hundred_missions'
  // Kindness
  | 'first_kindness'
  | 'kindness_hero'
  // Social
  | 'social_first_step'
  | 'community_contributor'
  // Growth
  | 'reflection_starter'
  | 'growth_mindset'
  // Self Compassion
  | 'self_compassion_seed'
  | 'inner_friend'
  // Explorer
  | 'tag_explorer'
  | 'level_explorer';

/** Criteria types for unlocking badges */
export type BadgeCriteriaType =
  | 'missions_completed'       // Total missions done
  | 'missions_with_tag'        // Missions with specific tag
  | 'missions_at_level'        // Missions at specific level
  | 'streak_days'              // Consecutive days with missions
  | 'assessment_completed'     // Completed an assessment
  | 'profile_completed'        // Filled out profile
  | 'unique_tags_tried'        // Number of different tags tried
  | 'unique_levels_tried'      // Number of different levels tried
  | 'total_minutes';           // Total time spent on missions

/** Badge unlock criteria definition */
export type BadgeCriteria = {
  readonly type: BadgeCriteriaType;
  readonly value: number;
  readonly tagId?: MissionTagId;
  readonly levelId?: MissionLevelId;
  readonly timeframeDays?: number;  // If criteria must be met within X days
};

/** Progress tracking for a badge */
export type BadgeProgress = {
  readonly badgeId: BadgeId;
  readonly currentValue: number;
  readonly targetValue: number;
  readonly percentage: number;
  readonly isComplete: boolean;
  readonly earnedAt?: Date;
};

/** Complete badge definition */
export type Badge = {
  readonly id: BadgeId;
  readonly label: string;
  readonly description: string;
  readonly encouragement: string;    // Shown when close to earning
  readonly icon: string;
  readonly level: BadgeLevel;
  readonly category: BadgeCategory;
  readonly criteria: BadgeCriteria;
  readonly criteriaDescription: string;
  readonly order: number;            // Display order within category
  readonly isHidden: boolean;        // Secret badges
};

// ============================================================================
// BADGE DEFINITIONS
// ============================================================================

const BADGES_DATA: readonly Badge[] = [
  // ─────────────────────────────────────────────────────────────────────────
  // GETTING STARTED
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 'first_mission',
    label: 'Bước Đầu Tiên',
    description: 'Hoàn thành nhiệm vụ đầu tiên trong hành trình chăm sóc bản thân.',
    encouragement: 'Bạn đã sẵn sàng bắt đầu hành trình!',
    icon: '🌱',
    level: 'bronze',
    category: 'getting_started',
    criteria: { type: 'missions_completed', value: 1 },
    criteriaDescription: 'Hoàn thành 1 nhiệm vụ',
    order: 0,
    isHidden: false,
  },
  {
    id: 'first_assessment',
    label: 'Hiểu Bản Thân',
    description: 'Hoàn thành bài đánh giá đầu tiên để hiểu rõ hơn về trạng thái của mình.',
    encouragement: 'Hãy làm một bài test để hiểu mình hơn!',
    icon: '🔍',
    level: 'bronze',
    category: 'getting_started',
    criteria: { type: 'assessment_completed', value: 1 },
    criteriaDescription: 'Hoàn thành 1 bài đánh giá',
    order: 1,
    isHidden: false,
  },
  {
    id: 'profile_complete',
    label: 'Giới Thiệu Bản Thân',
    description: 'Hoàn thiện hồ sơ cá nhân để nhận gợi ý phù hợp hơn.',
    encouragement: 'Hoàn thiện hồ sơ để mình hiểu bạn hơn!',
    icon: '✨',
    level: 'bronze',
    category: 'getting_started',
    criteria: { type: 'profile_completed', value: 1 },
    criteriaDescription: 'Hoàn thiện thông tin cá nhân',
    order: 2,
    isHidden: false,
  },

  // ─────────────────────────────────────────────────────────────────────────
  // BREATHING
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 'breathing_beginner',
    label: 'Người Tập Thở',
    description: 'Bắt đầu làm quen với các bài tập hít thở sâu và chậm.',
    encouragement: 'Còn vài bài tập thở nữa thôi!',
    icon: '🌬️',
    level: 'bronze',
    category: 'breathing',
    criteria: { type: 'missions_with_tag', value: 3, tagId: 'breathing' },
    criteriaDescription: 'Hoàn thành 3 nhiệm vụ về hơi thở',
    order: 0,
    isHidden: false,
  },
  {
    id: 'breathing_consistent',
    label: 'Hơi Thở Đều Đặn',
    description: 'Duy trì thói quen luyện tập hơi thở trong 2 tuần.',
    encouragement: 'Tiếp tục tập thở mỗi ngày nhé!',
    icon: '🍃',
    level: 'silver',
    category: 'breathing',
    criteria: { type: 'missions_with_tag', value: 10, tagId: 'breathing', timeframeDays: 14 },
    criteriaDescription: 'Hoàn thành 10 bài tập thở trong 14 ngày',
    order: 1,
    isHidden: false,
  },
  {
    id: 'breathing_master',
    label: 'Bậc Thầy Hơi Thở',
    description: 'Hơi thở đã trở thành công cụ đắc lực của bạn.',
    encouragement: 'Bạn sắp trở thành chuyên gia hơi thở!',
    icon: '🧘',
    level: 'gold',
    category: 'breathing',
    criteria: { type: 'missions_with_tag', value: 30, tagId: 'breathing', timeframeDays: 60 },
    criteriaDescription: 'Hoàn thành 30 bài tập thở trong 60 ngày',
    order: 2,
    isHidden: false,
  },

  // ─────────────────────────────────────────────────────────────────────────
  // CONSISTENCY
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 'three_day_streak',
    label: 'Ba Ngày Kiên Trì',
    description: 'Bạn đã dành thời gian cho mình trong 3 ngày liên tiếp.',
    encouragement: 'Chỉ còn một ngày nữa là đạt 3 ngày liên tiếp!',
    icon: '🔥',
    level: 'bronze',
    category: 'consistency',
    criteria: { type: 'streak_days', value: 3 },
    criteriaDescription: 'Hoàn thành nhiệm vụ 3 ngày liên tiếp',
    order: 0,
    isHidden: false,
  },
  {
    id: 'weekly_warrior',
    label: 'Tuần Kiên Trì',
    description: 'Một tuần không bỏ quên bản thân – thật đáng tự hào!',
    encouragement: 'Tiếp tục streak để đạt 7 ngày!',
    icon: '📅',
    level: 'silver',
    category: 'consistency',
    criteria: { type: 'streak_days', value: 7 },
    criteriaDescription: 'Hoàn thành nhiệm vụ 7 ngày liên tiếp',
    order: 1,
    isHidden: false,
  },
  {
    id: 'monthly_champion',
    label: 'Tháng Bền Bỉ',
    description: 'Một tháng liên tục chăm sóc bản thân. Bạn thật tuyệt vời!',
    encouragement: 'Bạn đang trên đường đến streak 30 ngày!',
    icon: '🏆',
    level: 'gold',
    category: 'consistency',
    criteria: { type: 'streak_days', value: 30 },
    criteriaDescription: 'Hoàn thành nhiệm vụ 30 ngày liên tiếp',
    order: 2,
    isHidden: false,
  },
  {
    id: 'hundred_missions',
    label: 'Trăm Bước Chân',
    description: 'Hoàn thành 100 nhiệm vụ – mỗi bước đều đáng giá.',
    encouragement: 'Bạn đang tiến đến cột mốc 100 nhiệm vụ!',
    icon: '💯',
    level: 'gold',
    category: 'consistency',
    criteria: { type: 'missions_completed', value: 100 },
    criteriaDescription: 'Hoàn thành tổng cộng 100 nhiệm vụ',
    order: 3,
    isHidden: false,
  },

  // ─────────────────────────────────────────────────────────────────────────
  // KINDNESS
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 'first_kindness',
    label: 'Hành Động Tử Tế',
    description: 'Thực hiện hành động tử tế đầu tiên với người khác.',
    encouragement: 'Hãy thử một nhiệm vụ về lòng tốt!',
    icon: '💖',
    level: 'bronze',
    category: 'kindness',
    criteria: { type: 'missions_at_level', value: 1, levelId: 'COMMUNITY' },
    criteriaDescription: 'Hoàn thành 1 nhiệm vụ Community',
    order: 0,
    isHidden: false,
  },
  {
    id: 'kindness_hero',
    label: 'Anh Hùng Tử Tế',
    description: 'Lan tỏa sự tử tế đến nhiều người xung quanh.',
    encouragement: 'Tiếp tục lan tỏa sự tử tế nhé!',
    icon: '🦸',
    level: 'silver',
    category: 'kindness',
    criteria: { type: 'missions_at_level', value: 10, levelId: 'COMMUNITY' },
    criteriaDescription: 'Hoàn thành 10 nhiệm vụ Community',
    order: 1,
    isHidden: false,
  },

  // ─────────────────────────────────────────────────────────────────────────
  // SOCIAL
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 'social_first_step',
    label: 'Bước Ra Thế Giới',
    description: 'Dám mở lòng kết nối với người khác.',
    encouragement: 'Thử một nhiệm vụ có tương tác xã hội!',
    icon: '👋',
    level: 'bronze',
    category: 'social',
    criteria: { type: 'missions_with_tag', value: 1, tagId: 'social' },
    criteriaDescription: 'Hoàn thành 1 nhiệm vụ về kết nối xã hội',
    order: 0,
    isHidden: false,
  },
  {
    id: 'community_contributor',
    label: 'Người Kết Nối',
    description: 'Xây dựng nhiều mối quan hệ có ý nghĩa.',
    encouragement: 'Bạn đang xây dựng những kết nối tuyệt vời!',
    icon: '🤝',
    level: 'silver',
    category: 'social',
    criteria: { type: 'missions_with_tag', value: 10, tagId: 'social' },
    criteriaDescription: 'Hoàn thành 10 nhiệm vụ về kết nối xã hội',
    order: 1,
    isHidden: false,
  },

  // ─────────────────────────────────────────────────────────────────────────
  // GROWTH
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 'reflection_starter',
    label: 'Người Quan Sát',
    description: 'Bắt đầu hành trình tự nhìn lại và hiểu mình.',
    encouragement: 'Viết nhật ký giúp bạn hiểu mình hơn!',
    icon: '📝',
    level: 'bronze',
    category: 'growth',
    criteria: { type: 'missions_with_tag', value: 3, tagId: 'journaling' },
    criteriaDescription: 'Hoàn thành 3 nhiệm vụ viết nhật ký',
    order: 0,
    isHidden: false,
  },
  {
    id: 'growth_mindset',
    label: 'Tư Duy Phát Triển',
    description: 'Hoàn thành các nhiệm vụ khó, chứng minh sự cam kết với bản thân.',
    encouragement: 'Bạn đang sẵn sàng cho những thử thách lớn hơn!',
    icon: '🌟',
    level: 'gold',
    category: 'growth',
    criteria: { type: 'missions_at_level', value: 10, levelId: 'HARD' },
    criteriaDescription: 'Hoàn thành 10 nhiệm vụ level Khó',
    order: 1,
    isHidden: false,
  },

  // ─────────────────────────────────────────────────────────────────────────
  // SELF COMPASSION
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 'self_compassion_seed',
    label: 'Hạt Mầm Tự Thương',
    description: 'Bắt đầu học cách dịu dàng hơn với chính mình.',
    encouragement: 'Hãy thử các bài tập về tự thương!',
    icon: '🌸',
    level: 'bronze',
    category: 'self_compassion',
    criteria: { type: 'missions_with_tag', value: 3, tagId: 'self_compassion' },
    criteriaDescription: 'Hoàn thành 3 nhiệm vụ về tự thương',
    order: 0,
    isHidden: false,
  },
  {
    id: 'inner_friend',
    label: 'Người Bạn Bên Trong',
    description: 'Bạn đã học được cách đối xử với mình như một người bạn tốt.',
    encouragement: 'Tiếp tục chăm sóc mình như một người bạn!',
    icon: '🤗',
    level: 'silver',
    category: 'self_compassion',
    criteria: { type: 'missions_with_tag', value: 15, tagId: 'self_compassion' },
    criteriaDescription: 'Hoàn thành 15 nhiệm vụ về tự thương',
    order: 1,
    isHidden: false,
  },

  // ─────────────────────────────────────────────────────────────────────────
  // EXPLORER
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 'tag_explorer',
    label: 'Nhà Thám Hiểm',
    description: 'Khám phá nhiều loại nhiệm vụ khác nhau.',
    encouragement: 'Thử những loại nhiệm vụ mới nhé!',
    icon: '🧭',
    level: 'silver',
    category: 'explorer',
    criteria: { type: 'unique_tags_tried', value: 10 },
    criteriaDescription: 'Thử ít nhất 10 loại nhiệm vụ khác nhau',
    order: 0,
    isHidden: false,
  },
  {
    id: 'level_explorer',
    label: 'Người Đi Xa',
    description: 'Trải nghiệm tất cả các cấp độ nhiệm vụ.',
    encouragement: 'Hãy thử tất cả các cấp độ nhiệm vụ!',
    icon: '🗺️',
    level: 'bronze',
    category: 'explorer',
    criteria: { type: 'unique_levels_tried', value: 5 },
    criteriaDescription: 'Hoàn thành nhiệm vụ ở tất cả 5 cấp độ',
    order: 1,
    isHidden: false,
  },
] as const;

// ============================================================================
// EXPORTS
// ============================================================================

/** All badges as an array */
export const BADGES: readonly Badge[] = BADGES_DATA;

/** Badges indexed by ID for quick lookup */
export const BADGES_BY_ID: Record<BadgeId, Badge> = Object.fromEntries(
  BADGES_DATA.map(badge => [badge.id, badge])
) as Record<BadgeId, Badge>;

/** Badges grouped by category */
export const BADGES_BY_CATEGORY: Record<BadgeCategory, Badge[]> = BADGES_DATA.reduce(
  (acc, badge) => {
    if (!acc[badge.category]) {
      acc[badge.category] = [];
    }
    acc[badge.category].push(badge);
    return acc;
  },
  {} as Record<BadgeCategory, Badge[]>
);

/** All badge IDs */
export const BADGE_IDS: readonly BadgeId[] = BADGES_DATA.map(b => b.id);

/** All badge categories in display order */
export const BADGE_CATEGORIES: readonly BadgeCategory[] = [
  'getting_started',
  'consistency',
  'breathing',
  'self_compassion',
  'growth',
  'kindness',
  'social',
  'explorer',
  'mastery',
] as const;

/** Category display names */
export const BADGE_CATEGORY_LABELS: Record<BadgeCategory, string> = {
  getting_started: 'Bắt Đầu',
  breathing: 'Hơi Thở',
  consistency: 'Kiên Trì',
  kindness: 'Lòng Tốt',
  social: 'Kết Nối',
  growth: 'Phát Triển',
  self_compassion: 'Tự Thương',
  explorer: 'Khám Phá',
  mastery: 'Thành Thạo',
} as const;

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/**
 * Calculate progress toward a badge
 */
export function calculateBadgeProgress(
  badge: Badge,
  userStats: {
    totalMissionsCompleted: number;
    currentStreak: number;
    maxStreak: number;
    missionsByTag: Record<MissionTagId, number>;
    missionsByLevel: Record<MissionLevelId, number>;
    uniqueTagsTried: number;
    uniqueLevelsTried: number;
    assessmentsCompleted: number;
    isProfileComplete: boolean;
    totalMinutes: number;
  }
): BadgeProgress {
  const { criteria } = badge;
  let currentValue = 0;

  switch (criteria.type) {
    case 'missions_completed':
      currentValue = userStats.totalMissionsCompleted;
      break;

    case 'missions_with_tag':
      currentValue = criteria.tagId
        ? userStats.missionsByTag[criteria.tagId] ?? 0
        : 0;
      break;

    case 'missions_at_level':
      currentValue = criteria.levelId
        ? userStats.missionsByLevel[criteria.levelId] ?? 0
        : 0;
      break;

    case 'streak_days':
      currentValue = Math.max(userStats.currentStreak, userStats.maxStreak);
      break;

    case 'assessment_completed':
      currentValue = userStats.assessmentsCompleted;
      break;

    case 'profile_completed':
      currentValue = userStats.isProfileComplete ? 1 : 0;
      break;

    case 'unique_tags_tried':
      currentValue = userStats.uniqueTagsTried;
      break;

    case 'unique_levels_tried':
      currentValue = userStats.uniqueLevelsTried;
      break;

    case 'total_minutes':
      currentValue = userStats.totalMinutes;
      break;
  }

  const targetValue = criteria.value;
  const percentage = Math.min(100, Math.round((currentValue / targetValue) * 100));
  const isComplete = currentValue >= targetValue;

  return {
    badgeId: badge.id,
    currentValue,
    targetValue,
    percentage,
    isComplete,
  };
}

/**
 * Get badges that are close to being earned (>50% progress)
 */
export function getNearbyBadges(
  userStats: Parameters<typeof calculateBadgeProgress>[1],
  earnedBadgeIds: BadgeId[]
): Array<Badge & { progress: BadgeProgress }> {
  return BADGES_DATA
    .filter(badge => !earnedBadgeIds.includes(badge.id) && !badge.isHidden)
    .map(badge => ({
      ...badge,
      progress: calculateBadgeProgress(badge, userStats),
    }))
    .filter(b => b.progress.percentage >= 50 && !b.progress.isComplete)
    .sort((a, b) => b.progress.percentage - a.progress.percentage);
}

/**
 * Get newly earned badges (completed but not yet acknowledged)
 */
export function getNewlyEarnedBadges(
  userStats: Parameters<typeof calculateBadgeProgress>[1],
  previouslyEarnedIds: BadgeId[]
): Badge[] {
  return BADGES_DATA.filter(badge => {
    if (previouslyEarnedIds.includes(badge.id)) return false;
    const progress = calculateBadgeProgress(badge, userStats);
    return progress.isComplete;
  });
}

/**
 * Get badge level color for UI
 */
export function getBadgeLevelColor(level: BadgeLevel): string {
  const colors: Record<BadgeLevel, string> = {
    bronze: '#CD7F32',
    silver: '#C0C0C0',
    gold: '#FFD700',
  };
  return colors[level];
}

/**
 * Get badge level label
 */
export function getBadgeLevelLabel(level: BadgeLevel): string {
  const labels: Record<BadgeLevel, string> = {
    bronze: 'Đồng',
    silver: 'Bạc',
    gold: 'Vàng',
  };
  return labels[level];
}
