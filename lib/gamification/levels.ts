/**
 * Mission Levels & Tags Configuration
 *
 * Defines the hierarchical structure of missions in the gamified stress relief system.
 * Missions progress from SOS (emergency) → EASY → MEDIUM → HARD → COMMUNITY
 *
 * Design Philosophy:
 * - SOS: Immediate relief when user is in crisis
 * - EASY: Daily habits that build consistency
 * - MEDIUM: Deeper exploration requiring more time/focus
 * - HARD: Transformative work on beliefs, forgiveness, meaning
 * - COMMUNITY: Social connection and giving back
 */

// ============================================================================
// TYPE DEFINITIONS
// ============================================================================

/** Mission difficulty levels - ordered from easiest to most challenging */
export type MissionLevelId = 'SOS' | 'EASY' | 'MEDIUM' | 'HARD' | 'COMMUNITY';

/** Tags categorizing mission types and techniques */
export type MissionTagId =
  | 'breathing'        // Breath work, pranayama
  | 'grounding'        // 5-4-3-2-1, sensory awareness
  | 'body'             // Physical movement, stretching, PMR
  | 'cognitive'        // Thought challenging, reframing
  | 'social'           // Connecting with others
  | 'meaning'          // Purpose, values, legacy
  | 'digital_detox'    // Screen breaks, mindful tech use
  | 'self_compassion'  // Self-kindness, inner critic work
  | 'gratitude'        // Appreciation, thankfulness
  | 'creativity'       // Art, music, expression
  | 'nature'           // Outdoor activities, natural environments
  | 'mindfulness'      // Present moment awareness
  | 'journaling'       // Writing, reflection
  | 'sleep'            // Sleep hygiene, relaxation
  | 'nutrition'        // Mindful eating, hydration
  | 'boundaries';      // Saying no, protecting energy

/** Duration range for missions */
export type DurationRange = {
  readonly min: number;  // Minimum minutes
  readonly max: number;  // Maximum minutes
};

/** Stress score range where this level is recommended */
export type StressRange = {
  readonly min: number;  // Minimum stress score (0-21 scale)
  readonly max: number;  // Maximum stress score
};

/** Conditions required to unlock a mission level */
export type UnlockCondition = {
  readonly type: 'none' | 'missions_completed' | 'streak_days' | 'level_completed' | 'assessment_done';
  readonly value?: number;
  readonly levelId?: MissionLevelId;
};

/** Complete mission level configuration */
export type MissionLevel = {
  readonly id: MissionLevelId;
  readonly label: string;
  readonly labelShort: string;
  readonly description: string;
  readonly duration: DurationRange;
  readonly stressRange: StressRange;
  readonly typicalUseCases: readonly string[];
  readonly recommendedTags: readonly MissionTagId[];
  readonly unlockCondition: UnlockCondition;
  readonly color: string;  // For UI consistency
  readonly icon: string;   // Emoji for quick recognition
  readonly order: number;  // Sort order
};

/** Mission tag metadata */
export type MissionTag = {
  readonly id: MissionTagId;
  readonly label: string;
  readonly description: string;
  readonly icon: string;
  readonly relatedTags: readonly MissionTagId[];
};

// ============================================================================
// MISSION LEVELS
// ============================================================================

/**
 * SOS Level - Emergency Relief
 *
 * For moments when user needs immediate help calming down.
 * Focus: Quick, simple, body-based techniques.
 * Duration: 2-10 minutes max.
 */
const SOS_LEVEL: MissionLevel = {
  id: 'SOS',
  label: 'SOS – Giảm căng thẳng ngay',
  labelShort: 'SOS',
  description:
    'Nhiệm vụ khẩn cấp giúp bạn hạ bớt mức căng thẳng trong vài phút. ' +
    'Tập trung vào hơi thở, grounding và làm dịu cơ thể ngay lập tức.',
  duration: { min: 2, max: 10 },
  stressRange: { min: 14, max: 21 },  // High to critical stress
  typicalUseCases: [
    'Cảm thấy hoảng loạn, tim đập nhanh, khó thở',
    'Vừa trải qua xung đột hoặc tin xấu',
    'Khó tập trung vì cảm xúc quá mạnh',
    'Cần bình tĩnh trước cuộc họp/sự kiện quan trọng',
  ],
  recommendedTags: ['breathing', 'grounding', 'body'],
  unlockCondition: { type: 'none' },  // Always available
  color: '#EF4444',  // Red - urgent
  icon: '🆘',
  order: 0,
} as const;

/**
 * EASY Level - Daily Micro-Habits
 *
 * Small, consistent actions that build resilience over time.
 * Focus: Low friction, can be done anywhere.
 * Duration: 3-15 minutes.
 */
const EASY_LEVEL: MissionLevel = {
  id: 'EASY',
  label: 'Dễ – Thói quen nhỏ mỗi ngày',
  labelShort: 'Dễ',
  description:
    'Những nhiệm vụ nhẹ nhàng, dễ thực hiện, giúp bạn chăm sóc bản thân ' +
    'một cách đều đặn và ít áp lực. Phù hợp cho mọi thời điểm trong ngày.',
  duration: { min: 3, max: 15 },
  stressRange: { min: 5, max: 17 },  // Low to high stress
  typicalUseCases: [
    'Muốn tạo thay đổi nhỏ nhưng bền vững',
    'Cần điều gì đó đơn giản để bắt đầu hoặc kết thúc ngày',
    'Đang hơi căng nhưng vẫn sinh hoạt bình thường',
    'Mới bắt đầu hành trình chăm sóc bản thân',
  ],
  recommendedTags: ['breathing', 'gratitude', 'mindfulness', 'journaling', 'nutrition'],
  unlockCondition: { type: 'none' },  // Always available
  color: '#10B981',  // Mint - calm, approachable
  icon: '🌱',
  order: 1,
} as const;

/**
 * MEDIUM Level - Deeper Exploration
 *
 * Requires more time and conscious effort.
 * Focus: Understanding patterns, building skills.
 * Duration: 10-30 minutes.
 */
const MEDIUM_LEVEL: MissionLevel = {
  id: 'MEDIUM',
  label: 'Trung bình – Đào sâu hơn một chút',
  labelShort: 'Trung bình',
  description:
    'Nhiệm vụ yêu cầu nhiều thời gian hoặc sự tập trung hơn, giúp bạn ' +
    'quan sát và điều chỉnh lối sống, suy nghĩ một cách có chiều sâu.',
  duration: { min: 10, max: 30 },
  stressRange: { min: 0, max: 14 },  // Minimal to moderate stress
  typicalUseCases: [
    'Muốn hiểu rõ hơn về nguồn gốc căng thẳng',
    'Sẵn sàng dành thời gian cho bản thân',
    'Đã quen với các nhiệm vụ EASY',
    'Muốn học kỹ năng mới để quản lý stress',
  ],
  recommendedTags: ['cognitive', 'journaling', 'self_compassion', 'body', 'creativity'],
  unlockCondition: {
    type: 'missions_completed',
    value: 5,  // Complete 5 missions first
  },
  color: '#0EA5E9',  // Sky blue - trust, depth
  icon: '🌿',
  order: 2,
} as const;

/**
 * HARD Level - Inner Transformation
 *
 * Deep work on beliefs, meaning, and emotional healing.
 * Focus: Courage, patience, and commitment.
 * Duration: 20-60 minutes.
 */
const HARD_LEVEL: MissionLevel = {
  id: 'HARD',
  label: 'Khó – Phát triển nội lực',
  labelShort: 'Khó',
  description:
    'Nhiệm vụ đòi hỏi sự can đảm và kiên nhẫn, liên quan tới meaning, ' +
    'tha thứ, cho đi và thay đổi sâu bên trong. Dành cho khi bạn thực sự sẵn sàng.',
  duration: { min: 20, max: 60 },
  stressRange: { min: 0, max: 10 },  // Only when relatively stable
  typicalUseCases: [
    'Muốn làm việc với niềm tin sâu bên trong',
    'Sẵn sàng đối diện chủ đề khó (tha thứ, mất mát, chấp nhận)',
    'Đã thực hành đều đặn EASY/MEDIUM trong một thời gian',
    'Tìm kiếm sự phát triển và chuyển hóa thực sự',
  ],
  recommendedTags: ['meaning', 'self_compassion', 'cognitive', 'journaling'],
  unlockCondition: {
    type: 'level_completed',
    value: 10,
    levelId: 'MEDIUM',  // Complete 10 MEDIUM missions
  },
  color: '#8B5CF6',  // Purple - wisdom, transformation
  icon: '🏔️',
  order: 3,
} as const;

/**
 * COMMUNITY Level - Connection & Giving
 *
 * Social activities that build support networks and meaning through helping others.
 * Focus: Relationships, contribution, belonging.
 * Duration: 30-180 minutes.
 */
const COMMUNITY_LEVEL: MissionLevel = {
  id: 'COMMUNITY',
  label: 'Cộng đồng – Kết nối & cho đi',
  labelShort: 'Cộng đồng',
  description:
    'Nhiệm vụ liên quan tới kết nối với người khác, tham gia hoạt động ' +
    'cộng đồng, chia sẻ và giúp đỡ. Mang lại cảm giác thuộc về và ý nghĩa.',
  duration: { min: 30, max: 180 },
  stressRange: { min: 0, max: 10 },  // Only when emotionally stable
  typicalUseCases: [
    'Muốn mở rộng vòng kết nối tích cực',
    'Muốn trải nghiệm cho đi và nhận lại',
    'Đang ở trạng thái tinh thần đủ ổn để tương tác xã hội',
    'Tìm kiếm ý nghĩa thông qua đóng góp cho người khác',
  ],
  recommendedTags: ['social', 'meaning', 'gratitude'],
  unlockCondition: {
    type: 'streak_days',
    value: 7,  // 7-day streak
  },
  color: '#F59E0B',  // Amber - warmth, community
  icon: '🤝',
  order: 4,
} as const;

// ============================================================================
// EXPORTS
// ============================================================================

/** All mission levels as a record for easy lookup */
export const MISSION_LEVELS: Record<MissionLevelId, MissionLevel> = {
  SOS: SOS_LEVEL,
  EASY: EASY_LEVEL,
  MEDIUM: MEDIUM_LEVEL,
  HARD: HARD_LEVEL,
  COMMUNITY: COMMUNITY_LEVEL,
} as const;

/** Ordered array of mission levels (by difficulty) */
export const MISSION_LEVELS_ORDERED: readonly MissionLevel[] = [
  SOS_LEVEL,
  EASY_LEVEL,
  MEDIUM_LEVEL,
  HARD_LEVEL,
  COMMUNITY_LEVEL,
] as const;

/** All level IDs in order */
export const MISSION_LEVEL_IDS: readonly MissionLevelId[] = [
  'SOS',
  'EASY',
  'MEDIUM',
  'HARD',
  'COMMUNITY',
] as const;

// ============================================================================
// MISSION TAGS
// ============================================================================

export const MISSION_TAGS: Record<MissionTagId, MissionTag> = {
  breathing: {
    id: 'breathing',
    label: 'Hơi thở',
    description: 'Các bài tập điều hòa hơi thở, giúp kích hoạt hệ thần kinh phó giao cảm',
    icon: '🌬️',
    relatedTags: ['grounding', 'mindfulness'],
  },
  grounding: {
    id: 'grounding',
    label: 'Grounding',
    description: 'Kỹ thuật neo mình vào hiện tại thông qua các giác quan',
    icon: '🌍',
    relatedTags: ['breathing', 'mindfulness', 'body'],
  },
  body: {
    id: 'body',
    label: 'Cơ thể',
    description: 'Vận động, giãn cơ, và các kỹ thuật thư giãn cơ thể',
    icon: '🧘',
    relatedTags: ['breathing', 'grounding'],
  },
  cognitive: {
    id: 'cognitive',
    label: 'Nhận thức',
    description: 'Làm việc với suy nghĩ, thách thức niềm tin tiêu cực',
    icon: '🧠',
    relatedTags: ['journaling', 'self_compassion'],
  },
  social: {
    id: 'social',
    label: 'Xã hội',
    description: 'Kết nối với người khác, xây dựng mối quan hệ',
    icon: '👥',
    relatedTags: ['meaning', 'gratitude'],
  },
  meaning: {
    id: 'meaning',
    label: 'Ý nghĩa',
    description: 'Khám phá mục đích, giá trị và di sản cá nhân',
    icon: '🎯',
    relatedTags: ['social', 'journaling', 'self_compassion'],
  },
  digital_detox: {
    id: 'digital_detox',
    label: 'Digital Detox',
    description: 'Nghỉ ngơi khỏi màn hình, sử dụng công nghệ có ý thức',
    icon: '📵',
    relatedTags: ['mindfulness', 'nature'],
  },
  self_compassion: {
    id: 'self_compassion',
    label: 'Tự thương',
    description: 'Dịu dàng với bản thân, làm việc với inner critic',
    icon: '💝',
    relatedTags: ['cognitive', 'journaling', 'meaning'],
  },
  gratitude: {
    id: 'gratitude',
    label: 'Biết ơn',
    description: 'Nhận ra và trân trọng những điều tốt đẹp',
    icon: '🙏',
    relatedTags: ['journaling', 'social', 'mindfulness'],
  },
  creativity: {
    id: 'creativity',
    label: 'Sáng tạo',
    description: 'Thể hiện bản thân qua nghệ thuật, âm nhạc, viết lách',
    icon: '🎨',
    relatedTags: ['journaling', 'mindfulness'],
  },
  nature: {
    id: 'nature',
    label: 'Thiên nhiên',
    description: 'Hoạt động ngoài trời, kết nối với môi trường tự nhiên',
    icon: '🌳',
    relatedTags: ['body', 'mindfulness', 'grounding'],
  },
  mindfulness: {
    id: 'mindfulness',
    label: 'Chánh niệm',
    description: 'Ý thức về hiện tại, quan sát không phán xét',
    icon: '🧘‍♀️',
    relatedTags: ['breathing', 'grounding', 'gratitude'],
  },
  journaling: {
    id: 'journaling',
    label: 'Viết nhật ký',
    description: 'Ghi chép suy nghĩ, cảm xúc, và trải nghiệm',
    icon: '📝',
    relatedTags: ['cognitive', 'self_compassion', 'gratitude'],
  },
  sleep: {
    id: 'sleep',
    label: 'Giấc ngủ',
    description: 'Cải thiện chất lượng giấc ngủ và thói quen nghỉ ngơi',
    icon: '😴',
    relatedTags: ['breathing', 'body', 'digital_detox'],
  },
  nutrition: {
    id: 'nutrition',
    label: 'Dinh dưỡng',
    description: 'Ăn uống có ý thức, hydrate, và chăm sóc cơ thể từ bên trong',
    icon: '🥗',
    relatedTags: ['mindfulness', 'body'],
  },
  boundaries: {
    id: 'boundaries',
    label: 'Ranh giới',
    description: 'Học cách nói không, bảo vệ năng lượng cá nhân',
    icon: '🛡️',
    relatedTags: ['self_compassion', 'cognitive', 'social'],
  },
} as const;

/** All tag IDs */
export const MISSION_TAG_IDS: readonly MissionTagId[] = Object.keys(MISSION_TAGS) as MissionTagId[];

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/**
 * Get recommended mission level based on stress score
 * @param stressScore - User's current stress score (0-21 scale)
 * @returns Array of recommended level IDs, sorted by priority
 */
export function getRecommendedLevels(stressScore: number): MissionLevelId[] {
  return MISSION_LEVELS_ORDERED
    .filter(level =>
      stressScore >= level.stressRange.min &&
      stressScore <= level.stressRange.max
    )
    .sort((a, b) => {
      // If high stress, prioritize SOS
      if (stressScore >= 14) {
        if (a.id === 'SOS') return -1;
        if (b.id === 'SOS') return 1;
      }
      return a.order - b.order;
    })
    .map(level => level.id);
}

/**
 * Check if a user meets the unlock condition for a level
 * @param levelId - The level to check
 * @param userStats - User's current stats
 */
export function isLevelUnlocked(
  levelId: MissionLevelId,
  userStats: {
    totalMissionsCompleted: number;
    currentStreak: number;
    missionsByLevel: Record<MissionLevelId, number>;
    hasCompletedAssessment: boolean;
  }
): boolean {
  const level = MISSION_LEVELS[levelId];
  const condition = level.unlockCondition;

  switch (condition.type) {
    case 'none':
      return true;

    case 'missions_completed':
      return userStats.totalMissionsCompleted >= (condition.value ?? 0);

    case 'streak_days':
      return userStats.currentStreak >= (condition.value ?? 0);

    case 'level_completed':
      if (!condition.levelId) return true;
      return userStats.missionsByLevel[condition.levelId] >= (condition.value ?? 0);

    case 'assessment_done':
      return userStats.hasCompletedAssessment;

    default:
      return true;
  }
}

/**
 * Get missions that should be blocked for user based on stress level
 * @param stressScore - User's current stress score
 */
export function getBlockedLevels(stressScore: number): MissionLevelId[] {
  return MISSION_LEVELS_ORDERED
    .filter(level =>
      stressScore < level.stressRange.min ||
      stressScore > level.stressRange.max
    )
    .map(level => level.id);
}

/**
 * Format duration range for display
 */
export function formatDuration(duration: DurationRange): string {
  if (duration.min === duration.max) {
    return `${duration.min} phút`;
  }
  return `${duration.min}-${duration.max} phút`;
}
