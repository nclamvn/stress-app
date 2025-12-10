/**
 * User Database Queries
 *
 * Query helpers for user-related operations including
 * profiles, stress profiles, and gamification stats.
 */

import type { SupabaseClient } from '../client';
import type {
  DBAppUser,
  DBStressProfile,
  UserStats,
  StressSeverity,
  UpdateUserProfileInput,
  CreateStressProfileInput,
  StreakInfo,
} from '../types';
import type { MissionLevelId, MissionTagId } from '../../gamification/levels';

// ============================================================================
// USER PROFILE QUERIES
// ============================================================================

/**
 * Get user profile by ID
 */
export async function getUserProfile(
  supabase: SupabaseClient,
  userId: string
): Promise<DBAppUser | null> {
  const { data, error } = await supabase
    .from('app_users')
    .select('*')
    .eq('id', userId)
    .single();

  if (error) {
    if (error.code === 'PGRST116') return null;
    throw error;
  }
  return data;
}

/**
 * Update user profile
 */
export async function updateUserProfile(
  supabase: SupabaseClient,
  userId: string,
  updates: UpdateUserProfileInput
): Promise<DBAppUser> {
  const updateData: Partial<DBAppUser> = {};

  if (updates.display_name !== undefined) {
    updateData.display_name = updates.display_name;
  }
  if (updates.date_of_birth !== undefined) {
    updateData.date_of_birth = updates.date_of_birth;
  }
  if (updates.preferred_language !== undefined) {
    updateData.preferred_language = updates.preferred_language;
  }
  if (updates.time_zone !== undefined) {
    updateData.time_zone = updates.time_zone;
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data, error } = await (supabase as any)
    .from('app_users')
    .update(updateData)
    .eq('id', userId)
    .select()
    .single();

  if (error) throw error;
  return data;
}

/**
 * Mark user profile as complete
 */
export async function markProfileComplete(
  supabase: SupabaseClient,
  userId: string
): Promise<void> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { error } = await (supabase as any)
    .from('app_users')
    .update({
      is_profile_complete: true,
      onboarding_completed_at: new Date().toISOString(),
    })
    .eq('id', userId);

  if (error) throw error;
}

/**
 * Update user's gamification stats after completing a mission
 */
export async function updateUserStatsAfterMission(
  supabase: SupabaseClient,
  userId: string,
  missionDurationMin: number
): Promise<void> {
  // Get current user
  const user = await getUserProfile(supabase, userId);
  if (!user) throw new Error('User not found');

  // Calculate streak
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  let newStreak = user.current_streak_days;
  const lastMissionDate = user.last_mission_completed_at
    ? new Date(user.last_mission_completed_at)
    : null;

  if (lastMissionDate) {
    lastMissionDate.setHours(0, 0, 0, 0);
    const daysDiff = Math.floor(
      (today.getTime() - lastMissionDate.getTime()) / (1000 * 60 * 60 * 24)
    );

    if (daysDiff === 0) {
      // Same day, streak unchanged
    } else if (daysDiff === 1) {
      // Next day, increment streak
      newStreak += 1;
    } else {
      // Gap > 1 day, reset streak
      newStreak = 1;
    }
  } else {
    // First mission ever
    newStreak = 1;
  }

  const maxStreak = Math.max(user.max_streak_days, newStreak);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { error } = await (supabase as any)
    .from('app_users')
    .update({
      total_missions_completed: user.total_missions_completed + 1,
      current_streak_days: newStreak,
      max_streak_days: maxStreak,
      last_mission_completed_at: new Date().toISOString(),
      total_minutes_practiced: user.total_minutes_practiced + missionDurationMin,
    })
    .eq('id', userId);

  if (error) throw error;
}

/**
 * Get user's streak info
 */
export async function getUserStreakInfo(
  supabase: SupabaseClient,
  userId: string
): Promise<StreakInfo> {
  const user = await getUserProfile(supabase, userId);
  if (!user) throw new Error('User not found');

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  let isStreakActive = false;
  if (user.last_mission_completed_at) {
    const lastDate = new Date(user.last_mission_completed_at);
    lastDate.setHours(0, 0, 0, 0);
    const daysDiff = Math.floor(
      (today.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24)
    );
    isStreakActive = daysDiff <= 1;
  }

  return {
    currentStreak: user.current_streak_days,
    maxStreak: user.max_streak_days,
    lastMissionDate: user.last_mission_completed_at,
    isStreakActive,
  };
}

// ============================================================================
// STRESS PROFILE QUERIES
// ============================================================================

/**
 * Get user's latest stress profile
 */
export async function getLatestStressProfile(
  supabase: SupabaseClient,
  userId: string
): Promise<DBStressProfile | null> {
  const { data, error } = await supabase
    .from('stress_profiles')
    .select('*')
    .eq('user_id', userId)
    .eq('is_latest', true)
    .single();

  if (error) {
    if (error.code === 'PGRST116') return null;
    throw error;
  }
  return data;
}

/**
 * Get user's stress profile history
 */
export async function getStressProfileHistory(
  supabase: SupabaseClient,
  userId: string,
  limit: number = 30
): Promise<DBStressProfile[]> {
  const { data, error } = await supabase
    .from('stress_profiles')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(limit);

  if (error) throw error;
  return data ?? [];
}

/**
 * Create a new stress profile
 */
export async function createStressProfile(
  supabase: SupabaseClient,
  userId: string,
  input: CreateStressProfileInput
): Promise<DBStressProfile> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data, error } = await (supabase as any)
    .from('stress_profiles')
    .insert({
      user_id: userId,
      overall_stress_score: input.overall_stress_score,
      stress_severity: input.stress_severity,
      anxiety_score: input.anxiety_score,
      sleep_quality_score: input.sleep_quality_score,
      depression_score: input.depression_score,
      assessment_type: input.assessment_type,
      raw_assessment_scores: input.raw_assessment_scores,
      notes: input.notes,
    })
    .select()
    .single();

  if (error) throw error;
  return data;
}

/**
 * Get assessments count for a user
 */
export async function getUserAssessmentsCount(
  supabase: SupabaseClient,
  userId: string
): Promise<number> {
  const { count, error } = await supabase
    .from('stress_profiles')
    .select('*', { count: 'exact', head: true })
    .eq('user_id', userId);

  if (error) throw error;
  return count ?? 0;
}

// ============================================================================
// USER STATS QUERIES
// ============================================================================

/**
 * Get comprehensive user stats for badge calculation and recommendations
 */
export async function getUserStats(
  supabase: SupabaseClient,
  userId: string
): Promise<UserStats> {
  // Get user profile
  const user = await getUserProfile(supabase, userId);
  if (!user) throw new Error('User not found');

  // Get tag stats
  const { data: tagStatsData } = await supabase
    .from('user_tag_stats')
    .select('tag_id, missions_completed')
    .eq('user_id', userId);

  const missionsByTag: Record<MissionTagId, number> = {} as Record<MissionTagId, number>;
  (tagStatsData ?? []).forEach((stat: { tag_id: string; missions_completed: number }) => {
    missionsByTag[stat.tag_id as MissionTagId] = stat.missions_completed;
  });

  // Get level stats
  const { data: levelStatsData } = await supabase
    .from('user_level_stats')
    .select('level_id, missions_completed')
    .eq('user_id', userId);

  const missionsByLevel: Record<MissionLevelId, number> = {} as Record<MissionLevelId, number>;
  (levelStatsData ?? []).forEach((stat: { level_id: string; missions_completed: number }) => {
    missionsByLevel[stat.level_id as MissionLevelId] = stat.missions_completed;
  });

  // Get assessments count
  const assessmentsCount = await getUserAssessmentsCount(supabase, userId);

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

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

/**
 * Convert stress score (0-100) to severity
 */
export function stressScoreToSeverity(score: number): StressSeverity {
  if (score >= 80) return 'crisis_risk';
  if (score >= 60) return 'high';
  if (score >= 40) return 'moderate';
  return 'low';
}

/**
 * Convert severity to score range
 */
export function severityToScoreRange(severity: StressSeverity): { min: number; max: number } {
  switch (severity) {
    case 'crisis_risk':
      return { min: 80, max: 100 };
    case 'high':
      return { min: 60, max: 79 };
    case 'moderate':
      return { min: 40, max: 59 };
    case 'low':
      return { min: 0, max: 39 };
  }
}
