/**
 * Badge Database Queries
 *
 * Query helpers for badge-related operations including
 * checking badge criteria and awarding badges.
 */

import type { SupabaseClient } from '../client';
import type { DBBadge, DBUserBadge, UserStats, BadgeCriteriaPayload } from '../types';
import type { BadgeId, BadgeCategory, BadgeCriteriaType } from '../../gamification/badges';
import type { MissionLevelId, MissionTagId } from '../../gamification/levels';

// ============================================================================
// BADGE CATALOG QUERIES
// ============================================================================

/**
 * Get all badges
 */
export async function getAllBadges(
  supabase: SupabaseClient
): Promise<DBBadge[]> {
  const { data, error } = await supabase
    .from('badges')
    .select('*')
    .order('category')
    .order('display_order');

  if (error) throw error;
  return data ?? [];
}

/**
 * Get badges by category
 */
export async function getBadgesByCategory(
  supabase: SupabaseClient,
  category: BadgeCategory
): Promise<DBBadge[]> {
  const { data, error } = await supabase
    .from('badges')
    .select('*')
    .eq('category', category)
    .order('display_order');

  if (error) throw error;
  return data ?? [];
}

/**
 * Get badge by ID
 */
export async function getBadgeById(
  supabase: SupabaseClient,
  badgeId: BadgeId
): Promise<DBBadge | null> {
  const { data, error } = await supabase
    .from('badges')
    .select('*')
    .eq('id', badgeId)
    .single();

  if (error) {
    if (error.code === 'PGRST116') return null;
    throw error;
  }
  return data;
}

/**
 * Get visible (non-hidden) badges
 */
export async function getVisibleBadges(
  supabase: SupabaseClient
): Promise<DBBadge[]> {
  const { data, error } = await supabase
    .from('badges')
    .select('*')
    .eq('is_hidden', false)
    .order('category')
    .order('display_order');

  if (error) throw error;
  return data ?? [];
}

// ============================================================================
// USER BADGE QUERIES
// ============================================================================

/**
 * Get all badges earned by a user
 */
export async function getUserBadges(
  supabase: SupabaseClient,
  userId: string
): Promise<DBUserBadge[]> {
  const { data, error } = await supabase
    .from('user_badges')
    .select('*')
    .eq('user_id', userId)
    .order('earned_at', { ascending: false });

  if (error) throw error;
  return data ?? [];
}

/**
 * Get user badges with badge details
 */
export async function getUserBadgesWithDetails(
  supabase: SupabaseClient,
  userId: string
): Promise<Array<DBUserBadge & { badge: DBBadge }>> {
  const { data, error } = await supabase
    .from('user_badges')
    .select(`
      *,
      badge:badges(*)
    `)
    .eq('user_id', userId)
    .order('earned_at', { ascending: false });

  if (error) throw error;
  return (data ?? []) as Array<DBUserBadge & { badge: DBBadge }>;
}

/**
 * Check if user has a specific badge
 */
export async function userHasBadge(
  supabase: SupabaseClient,
  userId: string,
  badgeId: BadgeId
): Promise<boolean> {
  const { data, error } = await supabase
    .from('user_badges')
    .select('id')
    .eq('user_id', userId)
    .eq('badge_id', badgeId)
    .single();

  if (error) {
    if (error.code === 'PGRST116') return false;
    throw error;
  }
  return !!data;
}

/**
 * Get unseen badges for a user
 */
export async function getUnseenBadges(
  supabase: SupabaseClient,
  userId: string
): Promise<Array<DBUserBadge & { badge: DBBadge }>> {
  const { data, error } = await supabase
    .from('user_badges')
    .select(`
      *,
      badge:badges(*)
    `)
    .eq('user_id', userId)
    .eq('is_seen', false)
    .order('earned_at', { ascending: false });

  if (error) throw error;
  return (data ?? []) as Array<DBUserBadge & { badge: DBBadge }>;
}

/**
 * Mark badge as seen
 */
export async function markBadgeAsSeen(
  supabase: SupabaseClient,
  userId: string,
  badgeId: BadgeId
): Promise<void> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { error } = await (supabase as any)
    .from('user_badges')
    .update({
      is_seen: true,
      seen_at: new Date().toISOString(),
    })
    .eq('user_id', userId)
    .eq('badge_id', badgeId);

  if (error) throw error;
}

/**
 * Mark all badges as seen
 */
export async function markAllBadgesAsSeen(
  supabase: SupabaseClient,
  userId: string
): Promise<void> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { error } = await (supabase as any)
    .from('user_badges')
    .update({
      is_seen: true,
      seen_at: new Date().toISOString(),
    })
    .eq('user_id', userId)
    .eq('is_seen', false);

  if (error) throw error;
}

/**
 * Award a badge to a user
 */
export async function awardBadge(
  supabase: SupabaseClient,
  userId: string,
  badgeId: BadgeId,
  triggeredByMissionId?: string
): Promise<DBUserBadge | null> {
  // Check if already has badge
  const alreadyHas = await userHasBadge(supabase, userId, badgeId);
  if (alreadyHas) return null;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data, error } = await (supabase as any)
    .from('user_badges')
    .insert({
      user_id: userId,
      badge_id: badgeId,
      triggered_by_mission_id: triggeredByMissionId,
    })
    .select()
    .single();

  if (error) {
    // Handle unique constraint violation (race condition)
    if (error.code === '23505') return null;
    throw error;
  }
  return data;
}

// ============================================================================
// BADGE PROGRESS & CHECKING
// ============================================================================

/**
 * Calculate progress toward a badge
 */
export function calculateBadgeProgress(
  badge: DBBadge,
  userStats: UserStats
): {
  currentValue: number;
  targetValue: number;
  percentage: number;
  isComplete: boolean;
} {
  const criteria = badge.criteria_payload;
  const targetValue = criteria.value;
  let currentValue = 0;

  switch (badge.criteria_type) {
    case 'missions_completed':
      currentValue = userStats.totalMissionsCompleted;
      break;

    case 'missions_with_tag':
      currentValue = criteria.tagId
        ? userStats.missionsByTag[criteria.tagId as MissionTagId] ?? 0
        : 0;
      break;

    case 'missions_at_level':
      currentValue = criteria.levelId
        ? userStats.missionsByLevel[criteria.levelId as MissionLevelId] ?? 0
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

  const percentage = Math.min(100, Math.round((currentValue / targetValue) * 100));
  const isComplete = currentValue >= targetValue;

  return {
    currentValue,
    targetValue,
    percentage,
    isComplete,
  };
}

/**
 * Check and award all newly earned badges
 * Returns list of newly awarded badges
 */
export async function checkAndAwardBadges(
  supabase: SupabaseClient,
  userId: string,
  userStats: UserStats,
  triggeredByMissionId?: string
): Promise<DBBadge[]> {
  // Get all badges and user's current badges
  const [allBadges, userBadges] = await Promise.all([
    getAllBadges(supabase),
    getUserBadges(supabase, userId),
  ]);

  const earnedBadgeIds = new Set(userBadges.map(ub => ub.badge_id));
  const newlyEarned: DBBadge[] = [];

  for (const badge of allBadges) {
    // Skip if already earned
    if (earnedBadgeIds.has(badge.id as BadgeId)) continue;

    // Calculate progress
    const progress = calculateBadgeProgress(badge, userStats);

    // Award if complete
    if (progress.isComplete) {
      const awarded = await awardBadge(
        supabase,
        userId,
        badge.id as BadgeId,
        triggeredByMissionId
      );
      if (awarded) {
        newlyEarned.push(badge);
      }
    }
  }

  return newlyEarned;
}

/**
 * Get badges close to being earned (>50% progress)
 */
export async function getNearbyBadges(
  supabase: SupabaseClient,
  userId: string,
  userStats: UserStats
): Promise<Array<DBBadge & { progress: ReturnType<typeof calculateBadgeProgress> }>> {
  const [allBadges, userBadges] = await Promise.all([
    getVisibleBadges(supabase),
    getUserBadges(supabase, userId),
  ]);

  const earnedBadgeIds = new Set(userBadges.map(ub => ub.badge_id));

  return allBadges
    .filter(badge => !earnedBadgeIds.has(badge.id as BadgeId))
    .map(badge => ({
      ...badge,
      progress: calculateBadgeProgress(badge, userStats),
    }))
    .filter(b => b.progress.percentage >= 50 && !b.progress.isComplete)
    .sort((a, b) => b.progress.percentage - a.progress.percentage);
}
