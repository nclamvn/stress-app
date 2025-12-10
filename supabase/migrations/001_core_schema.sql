-- ============================================================================
-- STRESS RELIEF APP - CORE DATABASE SCHEMA
-- Migration: 001_core_schema
-- Description: Creates all core tables for the stress relief gamified SaaS
-- ============================================================================

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================================
-- ENUMS
-- ============================================================================

-- Stress severity levels
CREATE TYPE stress_severity AS ENUM ('low', 'moderate', 'high', 'crisis_risk');

-- Mission levels (matches MissionLevelId in levels.ts)
CREATE TYPE mission_level AS ENUM ('SOS', 'EASY', 'MEDIUM', 'HARD', 'COMMUNITY');

-- Badge levels
CREATE TYPE badge_level AS ENUM ('bronze', 'silver', 'gold');

-- Badge categories
CREATE TYPE badge_category AS ENUM (
  'getting_started',
  'breathing',
  'consistency',
  'kindness',
  'social',
  'growth',
  'self_compassion',
  'explorer',
  'mastery'
);

-- Mission status for user_missions
CREATE TYPE mission_status AS ENUM ('planned', 'in_progress', 'completed', 'aborted');

-- Source of mission assignment
CREATE TYPE mission_source AS ENUM ('manual', 'ai_suggested', 'daily_plan', 'expert_assigned');

-- Unlock condition types
CREATE TYPE unlock_condition_type AS ENUM ('none', 'mission_count', 'streak', 'badge', 'level_completed', 'assessment_done', 'manual');

-- Badge criteria types
CREATE TYPE badge_criteria_type AS ENUM (
  'missions_completed',
  'missions_with_tag',
  'missions_at_level',
  'streak_days',
  'assessment_completed',
  'profile_completed',
  'unique_tags_tried',
  'unique_levels_tried',
  'total_minutes'
);

-- ============================================================================
-- TABLE: app_users
-- Purpose: Extended user profile linked to Supabase auth
-- ============================================================================

CREATE TABLE app_users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  -- Basic info
  display_name TEXT,
  date_of_birth DATE,

  -- Preferences
  preferred_language TEXT NOT NULL DEFAULT 'vi' CHECK (preferred_language IN ('vi', 'en')),
  time_zone TEXT NOT NULL DEFAULT 'Asia/Ho_Chi_Minh',

  -- Profile completion tracking
  is_profile_complete BOOLEAN NOT NULL DEFAULT FALSE,
  onboarding_completed_at TIMESTAMPTZ,

  -- Gamification stats (denormalized for performance)
  total_missions_completed INTEGER NOT NULL DEFAULT 0,
  current_streak_days INTEGER NOT NULL DEFAULT 0,
  max_streak_days INTEGER NOT NULL DEFAULT 0,
  last_mission_completed_at TIMESTAMPTZ,
  total_minutes_practiced INTEGER NOT NULL DEFAULT 0
);

-- Index for quick lookups
CREATE INDEX idx_app_users_streak ON app_users(current_streak_days DESC);

-- ============================================================================
-- TABLE: stress_profiles
-- Purpose: Snapshot of user's stress state at a point in time
-- ============================================================================

CREATE TABLE stress_profiles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES app_users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  -- Core stress metrics (0-100 scale for consistency)
  overall_stress_score INTEGER NOT NULL CHECK (overall_stress_score >= 0 AND overall_stress_score <= 100),
  stress_severity stress_severity NOT NULL,

  -- Optional detailed scores
  anxiety_score INTEGER CHECK (anxiety_score >= 0 AND anxiety_score <= 100),
  sleep_quality_score INTEGER CHECK (sleep_quality_score >= 0 AND sleep_quality_score <= 100),
  depression_score INTEGER CHECK (depression_score >= 0 AND depression_score <= 100),

  -- Assessment source (which test was taken)
  assessment_type TEXT, -- 'GAD7', 'PHQ9', 'DASS21', 'PSQI', 'custom'
  raw_assessment_scores JSONB, -- Store original test responses

  -- Additional context
  notes TEXT,

  -- Flags
  is_latest BOOLEAN NOT NULL DEFAULT TRUE -- Denormalized for quick access
);

-- Indexes
CREATE INDEX idx_stress_profiles_user_latest ON stress_profiles(user_id, is_latest) WHERE is_latest = TRUE;
CREATE INDEX idx_stress_profiles_user_created ON stress_profiles(user_id, created_at DESC);

-- ============================================================================
-- TABLE: mission_tags
-- Purpose: Normalized tag definitions (optional, but cleaner)
-- ============================================================================

CREATE TABLE mission_tags (
  id TEXT PRIMARY KEY, -- Matches MissionTagId: 'breathing', 'grounding', etc.
  label TEXT NOT NULL,
  description TEXT,
  icon TEXT,
  related_tags TEXT[] DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================================
-- TABLE: missions
-- Purpose: Catalog of all available missions
-- ============================================================================

CREATE TABLE missions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

  -- Identification
  code TEXT UNIQUE NOT NULL, -- e.g., 'SOS_DEEP_BREATHING_1'

  -- Content
  title TEXT NOT NULL,
  short_description TEXT NOT NULL,
  detailed_instructions TEXT NOT NULL, -- Markdown supported

  -- Classification
  level_id mission_level NOT NULL,
  tags TEXT[] NOT NULL DEFAULT '{}', -- Array of MissionTagId

  -- Timing
  estimated_duration_min INTEGER NOT NULL CHECK (estimated_duration_min > 0),

  -- Stress range compatibility (0-100 scale)
  stress_min INTEGER CHECK (stress_min >= 0 AND stress_min <= 100),
  stress_max INTEGER CHECK (stress_max >= 0 AND stress_max <= 100),

  -- Safety
  safety_notes TEXT,
  contraindications TEXT[], -- Who should NOT do this mission

  -- Unlock conditions
  unlock_condition_type unlock_condition_type NOT NULL DEFAULT 'none',
  unlock_condition_payload JSONB DEFAULT '{}',

  -- Status
  is_active BOOLEAN NOT NULL DEFAULT TRUE,

  -- Metadata
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  -- Constraints
  CONSTRAINT valid_stress_range CHECK (stress_min IS NULL OR stress_max IS NULL OR stress_min <= stress_max)
);

-- Indexes
CREATE INDEX idx_missions_level ON missions(level_id) WHERE is_active = TRUE;
CREATE INDEX idx_missions_active ON missions(is_active, level_id);
CREATE INDEX idx_missions_tags ON missions USING GIN(tags);

-- ============================================================================
-- TABLE: user_missions
-- Purpose: Log of user's mission attempts and completions
-- ============================================================================

CREATE TABLE user_missions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES app_users(id) ON DELETE CASCADE,
  mission_id UUID NOT NULL REFERENCES missions(id) ON DELETE CASCADE,

  -- Timing
  started_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  completed_at TIMESTAMPTZ,

  -- Status
  status mission_status NOT NULL DEFAULT 'in_progress',
  source mission_source NOT NULL DEFAULT 'manual',

  -- Before/After tracking (0-10 scale for simplicity in UI)
  stress_before INTEGER CHECK (stress_before >= 0 AND stress_before <= 10),
  stress_after INTEGER CHECK (stress_after >= 0 AND stress_after <= 10),
  mood_before INTEGER CHECK (mood_before >= 1 AND mood_before <= 5),
  mood_after INTEGER CHECK (mood_after >= 1 AND mood_after <= 5),

  -- Feedback
  notes TEXT,
  was_helpful BOOLEAN, -- Simple thumbs up/down

  -- Duration tracking
  actual_duration_min INTEGER,

  -- Metadata
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_user_missions_user ON user_missions(user_id, created_at DESC);
CREATE INDEX idx_user_missions_user_status ON user_missions(user_id, status);
CREATE INDEX idx_user_missions_completed ON user_missions(user_id, completed_at DESC) WHERE status = 'completed';

-- ============================================================================
-- TABLE: badges
-- Purpose: Badge definitions
-- ============================================================================

CREATE TABLE badges (
  id TEXT PRIMARY KEY, -- Matches BadgeId from badges.ts

  -- Display
  label TEXT NOT NULL,
  description TEXT NOT NULL,
  encouragement TEXT, -- Shown when close to earning
  icon TEXT NOT NULL,

  -- Classification
  level badge_level NOT NULL,
  category badge_category NOT NULL,

  -- Unlock criteria
  criteria_type badge_criteria_type NOT NULL,
  criteria_payload JSONB NOT NULL DEFAULT '{}',
  -- Example: { "value": 3, "tagId": "breathing", "timeframeDays": 14 }

  -- Display order
  display_order INTEGER NOT NULL DEFAULT 0,
  is_hidden BOOLEAN NOT NULL DEFAULT FALSE,

  -- Metadata
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Index
CREATE INDEX idx_badges_category ON badges(category, display_order);

-- ============================================================================
-- TABLE: user_badges
-- Purpose: Badges earned by users
-- ============================================================================

CREATE TABLE user_badges (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES app_users(id) ON DELETE CASCADE,
  badge_id TEXT NOT NULL REFERENCES badges(id) ON DELETE CASCADE,

  -- Earning info
  earned_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  triggered_by_mission_id UUID REFERENCES user_missions(id) ON DELETE SET NULL,

  -- UI state
  is_seen BOOLEAN NOT NULL DEFAULT FALSE,
  seen_at TIMESTAMPTZ,

  -- Prevent duplicates
  UNIQUE(user_id, badge_id)
);

-- Index
CREATE INDEX idx_user_badges_user ON user_badges(user_id, earned_at DESC);
CREATE INDEX idx_user_badges_unseen ON user_badges(user_id, is_seen) WHERE is_seen = FALSE;

-- ============================================================================
-- TABLE: user_tag_stats
-- Purpose: Denormalized stats for missions by tag (for badge calculation)
-- ============================================================================

CREATE TABLE user_tag_stats (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES app_users(id) ON DELETE CASCADE,
  tag_id TEXT NOT NULL,

  missions_completed INTEGER NOT NULL DEFAULT 0,
  last_completed_at TIMESTAMPTZ,

  UNIQUE(user_id, tag_id)
);

CREATE INDEX idx_user_tag_stats_user ON user_tag_stats(user_id);

-- ============================================================================
-- TABLE: user_level_stats
-- Purpose: Denormalized stats for missions by level
-- ============================================================================

CREATE TABLE user_level_stats (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES app_users(id) ON DELETE CASCADE,
  level_id mission_level NOT NULL,

  missions_completed INTEGER NOT NULL DEFAULT 0,
  last_completed_at TIMESTAMPTZ,

  UNIQUE(user_id, level_id)
);

CREATE INDEX idx_user_level_stats_user ON user_level_stats(user_id);

-- ============================================================================
-- TABLE: daily_mission_plans
-- Purpose: Store daily recommended missions for users
-- ============================================================================

CREATE TABLE daily_mission_plans (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES app_users(id) ON DELETE CASCADE,
  plan_date DATE NOT NULL,

  -- Recommended missions
  recommended_mission_ids UUID[] NOT NULL DEFAULT '{}',
  reasons JSONB NOT NULL DEFAULT '{}', -- { mission_id: "reason string" }

  -- Context at time of generation
  stress_profile_id UUID REFERENCES stress_profiles(id) ON DELETE SET NULL,
  stress_score_at_generation INTEGER,

  -- Tracking
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  expires_at TIMESTAMPTZ,

  UNIQUE(user_id, plan_date)
);

CREATE INDEX idx_daily_plans_user_date ON daily_mission_plans(user_id, plan_date DESC);

-- ============================================================================
-- FUNCTIONS & TRIGGERS
-- ============================================================================

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply to tables with updated_at
CREATE TRIGGER update_app_users_updated_at
  BEFORE UPDATE ON app_users
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_missions_updated_at
  BEFORE UPDATE ON missions
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Function to mark previous stress profiles as not latest
CREATE OR REPLACE FUNCTION mark_old_stress_profiles_not_latest()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE stress_profiles
  SET is_latest = FALSE
  WHERE user_id = NEW.user_id
    AND id != NEW.id
    AND is_latest = TRUE;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER stress_profile_mark_latest
  AFTER INSERT ON stress_profiles
  FOR EACH ROW EXECUTE FUNCTION mark_old_stress_profiles_not_latest();

-- Function to create app_user profile when auth user is created
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO app_users (id)
  VALUES (NEW.id);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger on auth.users
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- ============================================================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================================================

-- Enable RLS on all user-specific tables
ALTER TABLE app_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE stress_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_missions ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_badges ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_tag_stats ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_level_stats ENABLE ROW LEVEL SECURITY;
ALTER TABLE daily_mission_plans ENABLE ROW LEVEL SECURITY;

-- Policies for app_users
CREATE POLICY "Users can view own profile"
  ON app_users FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON app_users FOR UPDATE
  USING (auth.uid() = id);

-- Policies for stress_profiles
CREATE POLICY "Users can view own stress profiles"
  ON stress_profiles FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own stress profiles"
  ON stress_profiles FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Policies for user_missions
CREATE POLICY "Users can view own missions"
  ON user_missions FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own missions"
  ON user_missions FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own missions"
  ON user_missions FOR UPDATE
  USING (auth.uid() = user_id);

-- Policies for user_badges
CREATE POLICY "Users can view own badges"
  ON user_badges FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update own badges (mark as seen)"
  ON user_badges FOR UPDATE
  USING (auth.uid() = user_id);

-- Policies for user_tag_stats
CREATE POLICY "Users can view own tag stats"
  ON user_tag_stats FOR SELECT
  USING (auth.uid() = user_id);

-- Policies for user_level_stats
CREATE POLICY "Users can view own level stats"
  ON user_level_stats FOR SELECT
  USING (auth.uid() = user_id);

-- Policies for daily_mission_plans
CREATE POLICY "Users can view own daily plans"
  ON daily_mission_plans FOR SELECT
  USING (auth.uid() = user_id);

-- Public read access for missions and badges (catalog data)
CREATE POLICY "Anyone can view active missions"
  ON missions FOR SELECT
  USING (is_active = TRUE);

CREATE POLICY "Anyone can view badges"
  ON badges FOR SELECT
  USING (TRUE);

CREATE POLICY "Anyone can view mission tags"
  ON mission_tags FOR SELECT
  USING (TRUE);

-- ============================================================================
-- COMMENTS
-- ============================================================================

COMMENT ON TABLE app_users IS 'Extended user profiles linked to Supabase auth';
COMMENT ON TABLE stress_profiles IS 'Historical stress assessments for tracking user mental state over time';
COMMENT ON TABLE missions IS 'Catalog of all available stress relief missions';
COMMENT ON TABLE user_missions IS 'Log of user mission attempts with before/after tracking';
COMMENT ON TABLE badges IS 'Achievement badges users can earn';
COMMENT ON TABLE user_badges IS 'Badges earned by specific users';
COMMENT ON TABLE daily_mission_plans IS 'AI-generated or rule-based daily mission recommendations';
