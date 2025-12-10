/**
 * Database Module - Barrel Export
 *
 * Central export for all database-related utilities.
 *
 * Usage:
 * import { createBrowserClient, getUserProfile, DBMission } from '@/lib/db'
 */

// Client
export {
  createBrowserClient,
  createServerClient,
  createRouteHandlerClient,
  createAdminClient,
  type SupabaseClient,
  type SupabaseAdminClient,
  type Database,
} from './client';

// Types
export type {
  // Enums
  StressSeverity,
  MissionStatus,
  MissionSource,
  UnlockConditionType,
  AssessmentType,

  // Database row types
  DBAppUser,
  DBStressProfile,
  DBMissionTag,
  DBMission,
  DBUserMission,
  DBBadge,
  DBUserBadge,
  DBUserTagStats,
  DBUserLevelStats,
  DBDailyMissionPlan,

  // Payload types
  UnlockConditionPayload,
  BadgeCriteriaPayload,

  // Application types
  UserWithProfile,
  MissionWithMeta,
  UserMissionWithDetails,
  BadgeWithProgress,
  DailyPlanWithMissions,

  // Input types
  CreateStressProfileInput,
  StartMissionInput,
  CompleteMissionInput,
  UpdateUserProfileInput,

  // Query result types
  UserStats,
  MissionCompletionStats,
  StreakInfo,
} from './types';

// Queries
export * from './queries';
