/**
 * Mission Recommender Engine
 *
 * Rule-based engine for recommending missions based on user's stress state
 * and history. No AI involved - pure logic.
 *
 * Flow:
 * 1. Get user's latest stress profile
 * 2. Filter missions by stress range and level restrictions
 * 3. Filter by unlock conditions
 * 4. Apply diversity rules (avoid repetition)
 * 5. Prioritize by relevance and tags
 * 6. Return top 3-5 recommendations with reasons
 */

import {
  MISSION_LEVELS,
  MISSION_LEVELS_ORDERED,
  type MissionLevelId,
  type MissionTagId,
} from '../gamification/levels';
import type {
  DBMission,
  DBStressProfile,
  DBUserMission,
  StressSeverity,
  UserStats,
} from '../db/types';

// ============================================================================
// TYPES
// ============================================================================

/** Input context for the recommender */
export interface RecommenderContext {
  userId: string;

  // Stress state
  stressProfile: DBStressProfile | null;

  // User stats
  userStats: UserStats;

  // Recent activity
  recentMissions: DBUserMission[]; // Last 7 days
  missionsCompletedToday: number;
  lastMissionCompletedAt: Date | null;

  // Time context
  timeOfDay: 'morning' | 'afternoon' | 'evening' | 'night';
  currentDate: Date;
}

/** A recommended mission with explanation */
export interface MissionRecommendation {
  mission: DBMission;
  score: number; // 0-100, higher = more relevant
  reason: string; // Human-readable explanation
  priority: 'high' | 'medium' | 'low';
  tags: MissionTagId[];
}

/** Result of the recommendation engine */
export interface RecommendationResult {
  recommendations: MissionRecommendation[];
  context: {
    stressSeverity: StressSeverity;
    allowedLevels: MissionLevelId[];
    blockedLevels: MissionLevelId[];
    totalCandidates: number;
  };
  generatedAt: Date;
}

/** Configuration for the recommender */
export interface RecommenderConfig {
  maxRecommendations: number;
  includeSOSIfHighStress: boolean;
  diversityWeight: number; // 0-1, how much to penalize recently done missions
  tagPreferenceWeight: number; // 0-1, how much to boost preferred tags
}

// ============================================================================
// CONSTANTS
// ============================================================================

const DEFAULT_CONFIG: RecommenderConfig = {
  maxRecommendations: 5,
  includeSOSIfHighStress: true,
  diversityWeight: 0.3,
  tagPreferenceWeight: 0.2,
};

/** Map stress severity to allowed mission levels */
const SEVERITY_LEVEL_MAP: Record<StressSeverity, MissionLevelId[]> = {
  crisis_risk: ['SOS', 'EASY'],
  high: ['SOS', 'EASY', 'MEDIUM'],
  moderate: ['EASY', 'MEDIUM', 'HARD'],
  low: ['EASY', 'MEDIUM', 'HARD', 'COMMUNITY'],
};

/** Tags prioritized for high stress situations */
const HIGH_STRESS_PRIORITY_TAGS: MissionTagId[] = [
  'breathing',
  'grounding',
  'body',
];

/** Tags prioritized for low stress / growth situations */
const GROWTH_PRIORITY_TAGS: MissionTagId[] = [
  'meaning',
  'self_compassion',
  'gratitude',
  'social',
];

/** Time-of-day tag preferences */
const TIME_OF_DAY_TAGS: Record<string, MissionTagId[]> = {
  morning: ['gratitude', 'mindfulness', 'breathing'],
  afternoon: ['body', 'cognitive', 'creativity'],
  evening: ['journaling', 'self_compassion', 'gratitude'],
  night: ['breathing', 'sleep', 'grounding'],
};

// ============================================================================
// MAIN ENGINE CLASS
// ============================================================================

export class MissionRecommender {
  private config: RecommenderConfig;

  constructor(config: Partial<RecommenderConfig> = {}) {
    this.config = { ...DEFAULT_CONFIG, ...config };
  }

  /**
   * Main entry point: Generate mission recommendations for a user
   */
  recommend(
    context: RecommenderContext,
    availableMissions: DBMission[]
  ): RecommendationResult {
    const stressSeverity = this.determineStressSeverity(context);
    const allowedLevels = SEVERITY_LEVEL_MAP[stressSeverity];
    const blockedLevels = MISSION_LEVELS_ORDERED
      .map(l => l.id)
      .filter(id => !allowedLevels.includes(id));

    // Step 1: Filter by stress range and level
    let candidates = this.filterByStressAndLevel(
      availableMissions,
      context.stressProfile?.overall_stress_score ?? 50,
      allowedLevels
    );

    // Step 2: Filter by unlock conditions
    candidates = this.filterByUnlockConditions(candidates, context.userStats);

    // Step 3: Score and rank candidates
    const scoredCandidates = this.scoreCandidates(candidates, context, stressSeverity);

    // Step 4: Apply diversity rules
    const diversifiedCandidates = this.applyDiversityRules(
      scoredCandidates,
      context.recentMissions
    );

    // Step 5: Select final recommendations
    const recommendations = this.selectFinalRecommendations(
      diversifiedCandidates,
      stressSeverity,
      context
    );

    return {
      recommendations,
      context: {
        stressSeverity,
        allowedLevels,
        blockedLevels,
        totalCandidates: candidates.length,
      },
      generatedAt: new Date(),
    };
  }

  // ============================================================================
  // STEP 1: FILTER BY STRESS AND LEVEL
  // ============================================================================

  private filterByStressAndLevel(
    missions: DBMission[],
    stressScore: number,
    allowedLevels: MissionLevelId[]
  ): DBMission[] {
    return missions.filter(mission => {
      // Must be active
      if (!mission.is_active) return false;

      // Level must be allowed
      if (!allowedLevels.includes(mission.level_id)) return false;

      // Check stress range if defined
      if (mission.stress_min !== null && stressScore < mission.stress_min) {
        return false;
      }
      if (mission.stress_max !== null && stressScore > mission.stress_max) {
        return false;
      }

      return true;
    });
  }

  // ============================================================================
  // STEP 2: FILTER BY UNLOCK CONDITIONS
  // ============================================================================

  private filterByUnlockConditions(
    missions: DBMission[],
    userStats: UserStats
  ): DBMission[] {
    return missions.filter(mission => {
      const condition = mission.unlock_condition_type;
      const payload = mission.unlock_condition_payload;

      switch (condition) {
        case 'none':
          return true;

        case 'mission_count':
          return userStats.totalMissionsCompleted >= (payload.value ?? 0);

        case 'streak':
          return userStats.currentStreak >= (payload.value ?? 0);

        case 'level_completed':
          if (!payload.levelId) return true;
          return (userStats.missionsByLevel[payload.levelId] ?? 0) >= (payload.value ?? 0);

        case 'badge':
          // Would need to check user badges - simplified for now
          return true;

        case 'assessment_done':
          return userStats.assessmentsCompleted > 0;

        case 'manual':
          // Manually unlocked missions - assume locked by default
          return false;

        default:
          return true;
      }
    });
  }

  // ============================================================================
  // STEP 3: SCORE CANDIDATES
  // ============================================================================

  private scoreCandidates(
    missions: DBMission[],
    context: RecommenderContext,
    stressSeverity: StressSeverity
  ): Array<DBMission & { score: number; scoreBreakdown: Record<string, number> }> {
    return missions.map(mission => {
      const breakdown: Record<string, number> = {};
      let totalScore = 50; // Base score

      // 1. Level appropriateness (0-20 points)
      const levelScore = this.scoreLevelAppropriateness(
        mission.level_id,
        stressSeverity
      );
      breakdown.level = levelScore;
      totalScore += levelScore;

      // 2. Tag relevance (0-15 points)
      const tagScore = this.scoreTagRelevance(
        mission.tags,
        stressSeverity,
        context.timeOfDay
      );
      breakdown.tags = tagScore;
      totalScore += tagScore;

      // 3. Duration fit (0-10 points)
      const durationScore = this.scoreDurationFit(
        mission.estimated_duration_min,
        context.timeOfDay,
        context.missionsCompletedToday
      );
      breakdown.duration = durationScore;
      totalScore += durationScore;

      // 4. Freshness bonus (0-5 points)
      const freshnessScore = this.scoreFreshness(mission, context.recentMissions);
      breakdown.freshness = freshnessScore;
      totalScore += freshnessScore;

      return {
        ...mission,
        score: Math.min(100, Math.max(0, totalScore)),
        scoreBreakdown: breakdown,
      };
    });
  }

  private scoreLevelAppropriateness(
    levelId: MissionLevelId,
    severity: StressSeverity
  ): number {
    // Perfect match scores higher
    const levelConfig = MISSION_LEVELS[levelId];

    switch (severity) {
      case 'crisis_risk':
        // SOS is best, EASY is ok
        if (levelId === 'SOS') return 20;
        if (levelId === 'EASY') return 10;
        return 0;

      case 'high':
        // SOS and EASY are best
        if (levelId === 'SOS') return 15;
        if (levelId === 'EASY') return 18;
        if (levelId === 'MEDIUM') return 10;
        return 0;

      case 'moderate':
        // EASY and MEDIUM are best
        if (levelId === 'EASY') return 15;
        if (levelId === 'MEDIUM') return 20;
        if (levelId === 'HARD') return 10;
        return 5;

      case 'low':
        // Growth-focused levels are best
        if (levelId === 'MEDIUM') return 15;
        if (levelId === 'HARD') return 20;
        if (levelId === 'COMMUNITY') return 18;
        if (levelId === 'EASY') return 10;
        return 5;

      default:
        return 10;
    }
  }

  private scoreTagRelevance(
    tags: MissionTagId[],
    severity: StressSeverity,
    timeOfDay: string
  ): number {
    let score = 0;
    const priorityTags = severity === 'crisis_risk' || severity === 'high'
      ? HIGH_STRESS_PRIORITY_TAGS
      : GROWTH_PRIORITY_TAGS;

    const timeTags = TIME_OF_DAY_TAGS[timeOfDay] || [];

    // Check for priority tag matches
    for (const tag of tags) {
      if (priorityTags.includes(tag)) {
        score += 5;
      }
      if (timeTags.includes(tag)) {
        score += 3;
      }
    }

    return Math.min(15, score);
  }

  private scoreDurationFit(
    durationMin: number,
    timeOfDay: string,
    missionsToday: number
  ): number {
    // Prefer shorter missions if already done some today
    if (missionsToday >= 3 && durationMin > 15) {
      return 2;
    }

    // Morning/evening: shorter is better
    if ((timeOfDay === 'morning' || timeOfDay === 'night') && durationMin <= 10) {
      return 10;
    }

    // Afternoon: medium duration is fine
    if (timeOfDay === 'afternoon' && durationMin <= 30) {
      return 8;
    }

    // Default scoring based on duration
    if (durationMin <= 10) return 8;
    if (durationMin <= 20) return 6;
    if (durationMin <= 30) return 4;
    return 2;
  }

  private scoreFreshness(
    mission: DBMission,
    recentMissions: DBUserMission[]
  ): number {
    const recentMissionIds = recentMissions.map(m => m.mission_id);
    const timesRecentlyDone = recentMissionIds.filter(id => id === mission.id).length;

    // Penalize repetition
    if (timesRecentlyDone >= 3) return 0;
    if (timesRecentlyDone >= 2) return 1;
    if (timesRecentlyDone >= 1) return 3;
    return 5; // Fresh mission bonus
  }

  // ============================================================================
  // STEP 4: APPLY DIVERSITY RULES
  // ============================================================================

  private applyDiversityRules(
    scoredMissions: Array<DBMission & { score: number }>,
    recentMissions: DBUserMission[]
  ): Array<DBMission & { score: number }> {
    const recentMissionIds = new Set(recentMissions.map(m => m.mission_id));
    const recentTags = new Set<MissionTagId>();

    // Collect tags from recent missions
    // Note: In real implementation, we'd need to join with missions table
    // For now, we apply a simple penalty

    return scoredMissions.map(mission => {
      let adjustedScore = mission.score;

      // Penalize if done recently
      if (recentMissionIds.has(mission.id)) {
        adjustedScore *= (1 - this.config.diversityWeight);
      }

      return {
        ...mission,
        score: adjustedScore,
      };
    });
  }

  // ============================================================================
  // STEP 5: SELECT FINAL RECOMMENDATIONS
  // ============================================================================

  private selectFinalRecommendations(
    candidates: Array<DBMission & { score: number }>,
    stressSeverity: StressSeverity,
    context: RecommenderContext
  ): MissionRecommendation[] {
    // Sort by score descending
    const sorted = [...candidates].sort((a, b) => b.score - a.score);

    const recommendations: MissionRecommendation[] = [];
    const usedLevels = new Set<MissionLevelId>();
    const usedTags = new Set<MissionTagId>();

    // Ensure diversity in selection
    for (const mission of sorted) {
      if (recommendations.length >= this.config.maxRecommendations) break;

      // Try to include different levels
      const levelAlreadyUsed = usedLevels.has(mission.level_id);

      // Allow some repetition but prefer diversity
      if (levelAlreadyUsed && recommendations.length < 3) {
        // Skip if we haven't filled basic diversity yet
        const hasAllBasicLevels = this.hasBasicLevelDiversity(
          usedLevels,
          stressSeverity
        );
        if (!hasAllBasicLevels) continue;
      }

      // Generate reason
      const reason = this.generateReason(mission, stressSeverity, context);

      recommendations.push({
        mission,
        score: mission.score,
        reason,
        priority: this.determinePriority(mission, stressSeverity),
        tags: mission.tags,
      });

      usedLevels.add(mission.level_id);
      mission.tags.forEach(tag => usedTags.add(tag));
    }

    // If we need SOS for high stress and don't have one, try to add it
    if (
      this.config.includeSOSIfHighStress &&
      (stressSeverity === 'crisis_risk' || stressSeverity === 'high') &&
      !usedLevels.has('SOS')
    ) {
      const sosMission = sorted.find(m => m.level_id === 'SOS');
      if (sosMission && recommendations.length < this.config.maxRecommendations) {
        recommendations.unshift({
          mission: sosMission,
          score: sosMission.score,
          reason: 'Nhiệm vụ khẩn cấp giúp bạn bình tĩnh ngay lập tức.',
          priority: 'high',
          tags: sosMission.tags,
        });
      }
    }

    return recommendations.slice(0, this.config.maxRecommendations);
  }

  private hasBasicLevelDiversity(
    usedLevels: Set<MissionLevelId>,
    severity: StressSeverity
  ): boolean {
    const neededLevels = SEVERITY_LEVEL_MAP[severity].slice(0, 2);
    return neededLevels.some(level => usedLevels.has(level));
  }

  private determinePriority(
    mission: DBMission & { score: number },
    severity: StressSeverity
  ): 'high' | 'medium' | 'low' {
    if (severity === 'crisis_risk' && mission.level_id === 'SOS') {
      return 'high';
    }
    if (severity === 'high' && (mission.level_id === 'SOS' || mission.level_id === 'EASY')) {
      return 'high';
    }
    if (mission.score >= 80) return 'high';
    if (mission.score >= 60) return 'medium';
    return 'low';
  }

  // ============================================================================
  // HELPERS
  // ============================================================================

  private determineStressSeverity(context: RecommenderContext): StressSeverity {
    if (!context.stressProfile) {
      return 'moderate'; // Default
    }
    return context.stressProfile.stress_severity;
  }

  private generateReason(
    mission: DBMission,
    severity: StressSeverity,
    context: RecommenderContext
  ): string {
    const level = MISSION_LEVELS[mission.level_id];
    const tags = mission.tags;

    // High stress reasons
    if (severity === 'crisis_risk' || severity === 'high') {
      if (mission.level_id === 'SOS') {
        return 'Nhiệm vụ ngắn giúp bạn giảm căng thẳng ngay lập tức.';
      }
      if (tags.includes('breathing')) {
        return 'Bài tập hơi thở giúp làm dịu hệ thần kinh của bạn.';
      }
      if (tags.includes('grounding')) {
        return 'Kỹ thuật grounding giúp bạn neo mình vào hiện tại.';
      }
      return 'Nhiệm vụ nhẹ nhàng phù hợp với trạng thái hiện tại của bạn.';
    }

    // Moderate stress reasons
    if (severity === 'moderate') {
      if (tags.includes('journaling')) {
        return 'Viết ra suy nghĩ giúp bạn hiểu rõ hơn về cảm xúc.';
      }
      if (tags.includes('self_compassion')) {
        return 'Thời điểm tốt để thực hành tự thương với bản thân.';
      }
      return 'Nhiệm vụ này giúp bạn duy trì sự cân bằng.';
    }

    // Low stress - growth focused
    if (tags.includes('meaning')) {
      return 'Khi tinh thần ổn định, đây là lúc tốt để khám phá ý nghĩa sâu hơn.';
    }
    if (tags.includes('social')) {
      return 'Bạn đang ở trạng thái tốt để kết nối với người khác.';
    }
    if (mission.level_id === 'COMMUNITY') {
      return 'Thời điểm phù hợp để cho đi và kết nối với cộng đồng.';
    }
    if (mission.level_id === 'HARD') {
      return 'Bạn đã sẵn sàng cho những thử thách phát triển bản thân.';
    }

    return `${level.label} - phù hợp với trạng thái hiện tại của bạn.`;
  }
}

// ============================================================================
// FACTORY FUNCTION
// ============================================================================

/**
 * Create a new Mission Recommender with optional config
 */
export function createMissionRecommender(
  config?: Partial<RecommenderConfig>
): MissionRecommender {
  return new MissionRecommender(config);
}

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/**
 * Convert stress score (0-100) to severity level
 */
export function stressScoreToSeverity(score: number): StressSeverity {
  if (score >= 80) return 'crisis_risk';
  if (score >= 60) return 'high';
  if (score >= 40) return 'moderate';
  return 'low';
}

/**
 * Get time of day from a Date object
 */
export function getTimeOfDay(date: Date = new Date()): 'morning' | 'afternoon' | 'evening' | 'night' {
  const hour = date.getHours();
  if (hour >= 5 && hour < 12) return 'morning';
  if (hour >= 12 && hour < 17) return 'afternoon';
  if (hour >= 17 && hour < 21) return 'evening';
  return 'night';
}

/**
 * Build user stats from raw data (helper for callers)
 */
export function buildUserStats(
  user: { total_missions_completed: number; current_streak_days: number; max_streak_days: number; total_minutes_practiced: number; is_profile_complete: boolean },
  tagStats: Array<{ tag_id: MissionTagId; missions_completed: number }>,
  levelStats: Array<{ level_id: MissionLevelId; missions_completed: number }>,
  assessmentsCount: number
): UserStats {
  const missionsByTag: Record<MissionTagId, number> = {} as Record<MissionTagId, number>;
  const missionsByLevel: Record<MissionLevelId, number> = {} as Record<MissionLevelId, number>;

  tagStats.forEach(stat => {
    missionsByTag[stat.tag_id] = stat.missions_completed;
  });

  levelStats.forEach(stat => {
    missionsByLevel[stat.level_id] = stat.missions_completed;
  });

  return {
    totalMissionsCompleted: user.total_missions_completed,
    currentStreak: user.current_streak_days,
    maxStreak: user.max_streak_days,
    missionsByTag,
    missionsByLevel,
    uniqueTagsTried: Object.keys(missionsByTag).length,
    uniqueLevelsTried: Object.keys(missionsByLevel).length,
    assessmentsCompleted: assessmentsCount,
    isProfileComplete: user.is_profile_complete,
    totalMinutes: user.total_minutes_practiced,
  };
}
