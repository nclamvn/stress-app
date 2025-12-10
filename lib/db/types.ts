/**
 * Database Types
 *
 * TypeScript types matching the Supabase schema.
 * These types are used throughout the application for type safety.
 *
 * Naming convention:
 * - DB* prefix for raw database row types
 * - No prefix for application-level types (transformed/enriched)
 */

import type { MissionLevelId, MissionTagId } from '../gamification/levels';
import type { BadgeId, BadgeCategory, BadgeLevel, BadgeCriteriaType } from '../gamification/badges';

// ============================================================================
// ENUMS (matching PostgreSQL enums)
// ============================================================================

export type StressSeverity = 'low' | 'moderate' | 'high' | 'crisis_risk';

export type MissionStatus = 'planned' | 'in_progress' | 'completed' | 'aborted';

export type MissionSource = 'manual' | 'ai_suggested' | 'daily_plan' | 'expert_assigned';

export type UnlockConditionType =
  | 'none'
  | 'mission_count'
  | 'streak'
  | 'badge'
  | 'level_completed'
  | 'assessment_done'
  | 'manual';

export type AssessmentType = 'GAD7' | 'PHQ9' | 'DASS21' | 'PSQI' | 'custom';

// ============================================================================
// DATABASE ROW TYPES
// ============================================================================

/**
 * app_users table row
 */
export interface DBAppUser {
  id: string; // UUID, linked to auth.users
  created_at: string;
  updated_at: string;

  // Basic info
  display_name: string | null;
  date_of_birth: string | null; // ISO date string

  // Preferences
  preferred_language: 'vi' | 'en';
  time_zone: string;

  // Profile
  is_profile_complete: boolean;
  onboarding_completed_at: string | null;

  // Gamification stats (denormalized)
  total_missions_completed: number;
  current_streak_days: number;
  max_streak_days: number;
  last_mission_completed_at: string | null;
  total_minutes_practiced: number;
}

/**
 * stress_profiles table row
 */
export interface DBStressProfile {
  id: string;
  user_id: string;
  created_at: string;

  // Core metrics (0-100)
  overall_stress_score: number;
  stress_severity: StressSeverity;

  // Optional detailed scores
  anxiety_score: number | null;
  sleep_quality_score: number | null;
  depression_score: number | null;

  // Assessment info
  assessment_type: AssessmentType | null;
  raw_assessment_scores: Record<string, unknown> | null;

  // Additional
  notes: string | null;
  is_latest: boolean;
}

/**
 * mission_tags table row
 */
export interface DBMissionTag {
  id: MissionTagId;
  label: string;
  description: string | null;
  icon: string | null;
  related_tags: MissionTagId[];
  created_at: string;
}

/**
 * Unlock condition payload structure
 */
export interface UnlockConditionPayload {
  value?: number;
  levelId?: MissionLevelId;
  badgeId?: BadgeId;
}

/**
 * missions table row
 */
export interface DBMission {
  id: string;
  code: string;

  // Content
  title: string;
  short_description: string;
  detailed_instructions: string;

  // Classification
  level_id: MissionLevelId;
  tags: MissionTagId[];

  // Timing
  estimated_duration_min: number;

  // Stress range (0-100)
  stress_min: number | null;
  stress_max: number | null;

  // Safety
  safety_notes: string | null;
  contraindications: string[] | null;

  // Unlock
  unlock_condition_type: UnlockConditionType;
  unlock_condition_payload: UnlockConditionPayload;

  // Status
  is_active: boolean;

  // Metadata
  created_at: string;
  updated_at: string;
}

/**
 * user_missions table row
 */
export interface DBUserMission {
  id: string;
  user_id: string;
  mission_id: string;

  // Timing
  started_at: string;
  completed_at: string | null;

  // Status
  status: MissionStatus;
  source: MissionSource;

  // Before/After (0-10 scale)
  stress_before: number | null;
  stress_after: number | null;
  mood_before: number | null; // 1-5
  mood_after: number | null;

  // Feedback
  notes: string | null;
  was_helpful: boolean | null;
  actual_duration_min: number | null;

  // Metadata
  created_at: string;
}

/**
 * Badge criteria payload structure
 */
export interface BadgeCriteriaPayload {
  value: number;
  tagId?: MissionTagId;
  levelId?: MissionLevelId;
  timeframeDays?: number;
}

/**
 * badges table row
 */
export interface DBBadge {
  id: BadgeId;
  label: string;
  description: string;
  encouragement: string | null;
  icon: string;

  level: BadgeLevel;
  category: BadgeCategory;

  criteria_type: BadgeCriteriaType;
  criteria_payload: BadgeCriteriaPayload;

  display_order: number;
  is_hidden: boolean;

  created_at: string;
}

/**
 * user_badges table row
 */
export interface DBUserBadge {
  id: string;
  user_id: string;
  badge_id: BadgeId;

  earned_at: string;
  triggered_by_mission_id: string | null;

  is_seen: boolean;
  seen_at: string | null;
}

/**
 * user_tag_stats table row
 */
export interface DBUserTagStats {
  id: string;
  user_id: string;
  tag_id: MissionTagId;
  missions_completed: number;
  last_completed_at: string | null;
}

/**
 * user_level_stats table row
 */
export interface DBUserLevelStats {
  id: string;
  user_id: string;
  level_id: MissionLevelId;
  missions_completed: number;
  last_completed_at: string | null;
}

/**
 * daily_mission_plans table row
 */
export interface DBDailyMissionPlan {
  id: string;
  user_id: string;
  plan_date: string; // ISO date

  recommended_mission_ids: string[];
  reasons: Record<string, string>; // mission_id -> reason

  stress_profile_id: string | null;
  stress_score_at_generation: number | null;

  created_at: string;
  expires_at: string | null;
}

// ============================================================================
// APPLICATION TYPES (transformed/enriched)
// ============================================================================

/**
 * User with their latest stress profile
 */
export interface UserWithProfile extends DBAppUser {
  latestStressProfile: DBStressProfile | null;
}

/**
 * Mission with computed fields for display
 */
export interface MissionWithMeta extends DBMission {
  isUnlocked: boolean;
  isRecommended: boolean;
  timesCompleted: number;
  lastCompletedAt: string | null;
}

/**
 * User mission with mission details
 */
export interface UserMissionWithDetails extends DBUserMission {
  mission: DBMission;
}

/**
 * Badge with user progress
 */
export interface BadgeWithProgress extends DBBadge {
  progress: {
    currentValue: number;
    targetValue: number;
    percentage: number;
    isEarned: boolean;
    earnedAt?: string;
  };
}

/**
 * Daily plan with mission details
 */
export interface DailyPlanWithMissions extends DBDailyMissionPlan {
  missions: Array<DBMission & { reason: string }>;
}

// ============================================================================
// INPUT TYPES (for creating/updating)
// ============================================================================

/**
 * Input for creating a new stress profile
 */
export interface CreateStressProfileInput {
  overall_stress_score: number;
  stress_severity: StressSeverity;
  anxiety_score?: number;
  sleep_quality_score?: number;
  depression_score?: number;
  assessment_type?: AssessmentType;
  raw_assessment_scores?: Record<string, unknown>;
  notes?: string;
}

/**
 * Input for starting a mission
 */
export interface StartMissionInput {
  mission_id: string;
  source: MissionSource;
  stress_before?: number;
  mood_before?: number;
}

/**
 * Input for completing a mission
 */
export interface CompleteMissionInput {
  stress_after?: number;
  mood_after?: number;
  notes?: string;
  was_helpful?: boolean;
  actual_duration_min?: number;
}

/**
 * Input for updating user profile
 */
export interface UpdateUserProfileInput {
  display_name?: string;
  date_of_birth?: string;
  preferred_language?: 'vi' | 'en';
  time_zone?: string;
}

// ============================================================================
// QUERY RESULT TYPES
// ============================================================================

/**
 * User stats for badge calculation
 */
export interface UserStats {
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

/**
 * Mission completion stats for a user
 */
export interface MissionCompletionStats {
  missionId: string;
  timesCompleted: number;
  lastCompletedAt: string | null;
  averageStressReduction: number | null;
}

/**
 * Streak info
 */
export interface StreakInfo {
  currentStreak: number;
  maxStreak: number;
  lastMissionDate: string | null;
  isStreakActive: boolean;
}

// ============================================================================
// SUPABASE DATABASE TYPE (for client generation)
// ============================================================================

/**
 * Database schema type for Supabase client
 * Use: createClient<Database>()
 */
export interface Database {
  public: {
    Tables: {
      app_users: {
        Row: DBAppUser;
        Insert: Partial<DBAppUser> & { id: string };
        Update: Partial<DBAppUser>;
      };
      stress_profiles: {
        Row: DBStressProfile;
        Insert: Omit<DBStressProfile, 'id' | 'created_at' | 'is_latest'> & { id?: string };
        Update: Partial<DBStressProfile>;
      };
      mission_tags: {
        Row: DBMissionTag;
        Insert: DBMissionTag;
        Update: Partial<DBMissionTag>;
      };
      missions: {
        Row: DBMission;
        Insert: Omit<DBMission, 'id' | 'created_at' | 'updated_at'> & { id?: string };
        Update: Partial<DBMission>;
      };
      user_missions: {
        Row: DBUserMission;
        Insert: Omit<DBUserMission, 'id' | 'created_at'> & { id?: string };
        Update: Partial<DBUserMission>;
      };
      badges: {
        Row: DBBadge;
        Insert: DBBadge;
        Update: Partial<DBBadge>;
      };
      user_badges: {
        Row: DBUserBadge;
        Insert: Omit<DBUserBadge, 'id'> & { id?: string };
        Update: Partial<DBUserBadge>;
      };
      user_tag_stats: {
        Row: DBUserTagStats;
        Insert: Omit<DBUserTagStats, 'id'> & { id?: string };
        Update: Partial<DBUserTagStats>;
      };
      user_level_stats: {
        Row: DBUserLevelStats;
        Insert: Omit<DBUserLevelStats, 'id'> & { id?: string };
        Update: Partial<DBUserLevelStats>;
      };
      daily_mission_plans: {
        Row: DBDailyMissionPlan;
        Insert: Omit<DBDailyMissionPlan, 'id' | 'created_at'> & { id?: string };
        Update: Partial<DBDailyMissionPlan>;
      };
    };
    Enums: {
      stress_severity: StressSeverity;
      mission_level: MissionLevelId;
      badge_level: BadgeLevel;
      badge_category: BadgeCategory;
      mission_status: MissionStatus;
      mission_source: MissionSource;
      unlock_condition_type: UnlockConditionType;
      badge_criteria_type: BadgeCriteriaType;
    };
  };
}
