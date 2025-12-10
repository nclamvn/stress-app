/**
 * Database Queries - Barrel Export
 *
 * Re-exports all query functions for convenient importing.
 *
 * Usage:
 * import { getUserProfile, getActiveMissions, awardBadge } from '@/lib/db/queries'
 */

// User queries
export {
  getUserProfile,
  updateUserProfile,
  markProfileComplete,
  updateUserStatsAfterMission,
  getUserStreakInfo,
  getLatestStressProfile,
  getStressProfileHistory,
  createStressProfile,
  getUserAssessmentsCount,
  getUserStats,
  stressScoreToSeverity,
  severityToScoreRange,
} from './users';

// Mission queries
export {
  getActiveMissions,
  getMissionsByLevel,
  getMissionsByTag,
  getMissionById,
  getMissionByCode,
  getMissionsForStressScore,
  startMission,
  completeMission,
  abortMission,
  getUserRecentMissions,
  getUserTodayMissions,
  getUserCompletedMissionsCount,
  getUserMissionCompletionStats,
  getUserInProgressMission,
  getUserTagStats,
  getUserLevelStats,
  incrementUserTagStats,
  incrementUserLevelStats,
  getDailyPlan,
  saveDailyPlan,
} from './missions';

// Badge queries
export {
  getAllBadges,
  getBadgesByCategory,
  getBadgeById,
  getVisibleBadges,
  getUserBadges,
  getUserBadgesWithDetails,
  userHasBadge,
  getUnseenBadges,
  markBadgeAsSeen,
  markAllBadgesAsSeen,
  awardBadge,
  calculateBadgeProgress,
  checkAndAwardBadges,
  getNearbyBadges,
} from './badges';
