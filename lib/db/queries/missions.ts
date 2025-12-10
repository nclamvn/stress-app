/**
 * Mission Database Queries
 *
 * Query helpers for mission-related operations.
 * All functions expect a Supabase client to be passed in.
 */

import type { SupabaseClient } from '../client';
import type {
  DBMission,
  DBUserMission,
  MissionStatus,
  MissionSource,
  MissionCompletionStats,
} from '../types';
import type { MissionLevelId, MissionTagId } from '../../gamification/levels';

// ============================================================================
// MISSION CATALOG QUERIES
// ============================================================================

/**
 * Get all active missions
 */
export async function getActiveMissions(
  supabase: SupabaseClient
): Promise<DBMission[]> {
  const { data, error } = await supabase
    .from('missions')
    .select('*')
    .eq('is_active', true)
    .order('level_id')
    .order('estimated_duration_min');

  if (error) throw error;
  return data ?? [];
}

/**
 * Get missions by level
 */
export async function getMissionsByLevel(
  supabase: SupabaseClient,
  levelId: MissionLevelId
): Promise<DBMission[]> {
  const { data, error } = await supabase
    .from('missions')
    .select('*')
    .eq('is_active', true)
    .eq('level_id', levelId)
    .order('estimated_duration_min');

  if (error) throw error;
  return data ?? [];
}

/**
 * Get missions by tag
 */
export async function getMissionsByTag(
  supabase: SupabaseClient,
  tagId: MissionTagId
): Promise<DBMission[]> {
  const { data, error } = await supabase
    .from('missions')
    .select('*')
    .eq('is_active', true)
    .contains('tags', [tagId])
    .order('level_id')
    .order('estimated_duration_min');

  if (error) throw error;
  return data ?? [];
}

/**
 * Get mission by ID
 */
export async function getMissionById(
  supabase: SupabaseClient,
  missionId: string
): Promise<DBMission | null> {
  const { data, error } = await supabase
    .from('missions')
    .select('*')
    .eq('id', missionId)
    .single();

  if (error) {
    if (error.code === 'PGRST116') return null; // Not found
    throw error;
  }
  return data;
}

/**
 * Get mission by code
 */
export async function getMissionByCode(
  supabase: SupabaseClient,
  code: string
): Promise<DBMission | null> {
  const { data, error } = await supabase
    .from('missions')
    .select('*')
    .eq('code', code)
    .single();

  if (error) {
    if (error.code === 'PGRST116') return null;
    throw error;
  }
  return data;
}

/**
 * Get missions suitable for a stress score
 */
export async function getMissionsForStressScore(
  supabase: SupabaseClient,
  stressScore: number
): Promise<DBMission[]> {
  const { data, error } = await supabase
    .from('missions')
    .select('*')
    .eq('is_active', true)
    .or(`stress_min.is.null,stress_min.lte.${stressScore}`)
    .or(`stress_max.is.null,stress_max.gte.${stressScore}`)
    .order('level_id')
    .order('estimated_duration_min');

  if (error) throw error;
  return data ?? [];
}

// ============================================================================
// USER MISSION QUERIES
// ============================================================================

/**
 * Start a new mission for a user
 */
export async function startMission(
  supabase: SupabaseClient,
  userId: string,
  missionId: string,
  options: {
    source?: MissionSource;
    stressBefore?: number;
    moodBefore?: number;
  } = {}
): Promise<DBUserMission> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data, error } = await (supabase as any)
    .from('user_missions')
    .insert({
      user_id: userId,
      mission_id: missionId,
      status: 'in_progress' as MissionStatus,
      source: options.source ?? 'manual',
      stress_before: options.stressBefore,
      mood_before: options.moodBefore,
    })
    .select()
    .single();

  if (error) throw error;
  return data;
}

/**
 * Complete a mission
 */
export async function completeMission(
  supabase: SupabaseClient,
  userMissionId: string,
  options: {
    stressAfter?: number;
    moodAfter?: number;
    notes?: string;
    wasHelpful?: boolean;
    actualDurationMin?: number;
  } = {}
): Promise<DBUserMission> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data, error } = await (supabase as any)
    .from('user_missions')
    .update({
      status: 'completed' as MissionStatus,
      completed_at: new Date().toISOString(),
      stress_after: options.stressAfter,
      mood_after: options.moodAfter,
      notes: options.notes,
      was_helpful: options.wasHelpful,
      actual_duration_min: options.actualDurationMin,
    })
    .eq('id', userMissionId)
    .select()
    .single();

  if (error) throw error;
  return data;
}

/**
 * Abort a mission
 */
export async function abortMission(
  supabase: SupabaseClient,
  userMissionId: string,
  notes?: string
): Promise<DBUserMission> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data, error } = await (supabase as any)
    .from('user_missions')
    .update({
      status: 'aborted' as MissionStatus,
      completed_at: new Date().toISOString(),
      notes,
    })
    .eq('id', userMissionId)
    .select()
    .single();

  if (error) throw error;
  return data;
}

/**
 * Get user's recent missions (last N days)
 */
export async function getUserRecentMissions(
  supabase: SupabaseClient,
  userId: string,
  days: number = 7
): Promise<DBUserMission[]> {
  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() - days);

  const { data, error } = await supabase
    .from('user_missions')
    .select('*')
    .eq('user_id', userId)
    .gte('created_at', cutoffDate.toISOString())
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data ?? [];
}

/**
 * Get user's missions for today
 */
export async function getUserTodayMissions(
  supabase: SupabaseClient,
  userId: string
): Promise<DBUserMission[]> {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const { data, error } = await supabase
    .from('user_missions')
    .select('*')
    .eq('user_id', userId)
    .gte('created_at', today.toISOString())
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data ?? [];
}

/**
 * Get user's completed missions count
 */
export async function getUserCompletedMissionsCount(
  supabase: SupabaseClient,
  userId: string
): Promise<number> {
  const { count, error } = await supabase
    .from('user_missions')
    .select('*', { count: 'exact', head: true })
    .eq('user_id', userId)
    .eq('status', 'completed');

  if (error) throw error;
  return count ?? 0;
}

/**
 * Get mission completion stats for a user
 */
export async function getUserMissionCompletionStats(
  supabase: SupabaseClient,
  userId: string,
  missionId: string
): Promise<MissionCompletionStats> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data, error } = await (supabase as any)
    .from('user_missions')
    .select('*')
    .eq('user_id', userId)
    .eq('mission_id', missionId)
    .eq('status', 'completed')
    .order('completed_at', { ascending: false });

  if (error) throw error;

  const completedMissions = (data ?? []) as DBUserMission[];
  const timesCompleted = completedMissions.length;
  const lastCompletedAt = completedMissions[0]?.completed_at ?? null;

  // Calculate average stress reduction
  let averageStressReduction: number | null = null;
  const reductions = completedMissions
    .filter(m => m.stress_before !== null && m.stress_after !== null)
    .map(m => (m.stress_before as number) - (m.stress_after as number));

  if (reductions.length > 0) {
    averageStressReduction = reductions.reduce((a, b) => a + b, 0) / reductions.length;
  }

  return {
    missionId,
    timesCompleted,
    lastCompletedAt,
    averageStressReduction,
  };
}

/**
 * Get user's in-progress mission (should only be one at a time)
 */
export async function getUserInProgressMission(
  supabase: SupabaseClient,
  userId: string
): Promise<DBUserMission | null> {
  const { data, error } = await supabase
    .from('user_missions')
    .select('*')
    .eq('user_id', userId)
    .eq('status', 'in_progress')
    .order('started_at', { ascending: false })
    .limit(1)
    .single();

  if (error) {
    if (error.code === 'PGRST116') return null;
    throw error;
  }
  return data;
}

// ============================================================================
// STATS QUERIES
// ============================================================================

/**
 * Get user's tag stats
 */
export async function getUserTagStats(
  supabase: SupabaseClient,
  userId: string
): Promise<Array<{ tag_id: MissionTagId; missions_completed: number }>> {
  const { data, error } = await supabase
    .from('user_tag_stats')
    .select('tag_id, missions_completed')
    .eq('user_id', userId);

  if (error) throw error;
  return (data ?? []) as Array<{ tag_id: MissionTagId; missions_completed: number }>;
}

/**
 * Get user's level stats
 */
export async function getUserLevelStats(
  supabase: SupabaseClient,
  userId: string
): Promise<Array<{ level_id: MissionLevelId; missions_completed: number }>> {
  const { data, error } = await supabase
    .from('user_level_stats')
    .select('level_id, missions_completed')
    .eq('user_id', userId);

  if (error) throw error;
  return (data ?? []) as Array<{ level_id: MissionLevelId; missions_completed: number }>;
}

/**
 * Update user tag stats after mission completion
 */
export async function incrementUserTagStats(
  supabase: SupabaseClient,
  userId: string,
  tags: MissionTagId[]
): Promise<void> {
  for (const tagId of tags) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { error } = await (supabase as any).rpc('increment_tag_stat', {
      p_user_id: userId,
      p_tag_id: tagId,
    });

    // If RPC doesn't exist, fall back to upsert
    if (error) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      await (supabase as any)
        .from('user_tag_stats')
        .upsert(
          {
            user_id: userId,
            tag_id: tagId,
            missions_completed: 1,
            last_completed_at: new Date().toISOString(),
          },
          {
            onConflict: 'user_id,tag_id',
          }
        );
    }
  }
}

/**
 * Update user level stats after mission completion
 */
export async function incrementUserLevelStats(
  supabase: SupabaseClient,
  userId: string,
  levelId: MissionLevelId
): Promise<void> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { error } = await (supabase as any).rpc('increment_level_stat', {
    p_user_id: userId,
    p_level_id: levelId,
  });

  // If RPC doesn't exist, fall back to upsert
  if (error) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    await (supabase as any)
      .from('user_level_stats')
      .upsert(
        {
          user_id: userId,
          level_id: levelId,
          missions_completed: 1,
          last_completed_at: new Date().toISOString(),
        },
        {
          onConflict: 'user_id,level_id',
        }
      );
  }
}

// ============================================================================
// DAILY PLAN QUERIES
// ============================================================================

/**
 * Get user's daily plan for a specific date
 */
export async function getDailyPlan(
  supabase: SupabaseClient,
  userId: string,
  date: Date = new Date()
): Promise<DBDailyMissionPlan | null> {
  const dateStr = date.toISOString().split('T')[0];

  const { data, error } = await supabase
    .from('daily_mission_plans')
    .select('*')
    .eq('user_id', userId)
    .eq('plan_date', dateStr)
    .single();

  if (error) {
    if (error.code === 'PGRST116') return null;
    throw error;
  }
  return data;
}

/**
 * Save user's daily plan
 */
export async function saveDailyPlan(
  supabase: SupabaseClient,
  userId: string,
  missionIds: string[],
  reasons: Record<string, string>,
  stressProfileId?: string,
  stressScore?: number
): Promise<void> {
  const today = new Date().toISOString().split('T')[0];
  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + 1);
  expiresAt.setHours(4, 0, 0, 0); // Expire at 4am next day

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { error } = await (supabase as any)
    .from('daily_mission_plans')
    .upsert(
      {
        user_id: userId,
        plan_date: today,
        recommended_mission_ids: missionIds,
        reasons,
        stress_profile_id: stressProfileId,
        stress_score_at_generation: stressScore,
        expires_at: expiresAt.toISOString(),
      },
      {
        onConflict: 'user_id,plan_date',
      }
    );

  if (error) throw error;
}

// Type import for daily plan
import type { DBDailyMissionPlan } from '../types';
