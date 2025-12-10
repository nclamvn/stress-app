/**
 * Chat Types & Definitions
 * Định nghĩa các type cho AI Therapist Chatbot
 */

import type { StressSeverity } from '@/lib/db/types';
import type { MissionLevelId, MissionTagId } from '@/lib/gamification/levels';

// Message roles
export type MessageRole = 'user' | 'assistant' | 'system';

// Safety flag levels
export type SafetyFlag = 'none' | 'concern' | 'crisis';

// Chat message structure
export interface ChatMessage {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: Date;
  metadata?: {
    safetyFlag?: SafetyFlag;
    suggestedMissions?: SuggestedMission[];
    isSystemAlert?: boolean;
  };
}

// Suggested mission from chat
export interface SuggestedMission {
  code: string;
  title: string;
  shortDescription: string;
  levelId: MissionLevelId;
  durationMin: number;
  tags: MissionTagId[];
}

// Chat context for prompt building
export interface ChatContext {
  userId?: string;
  stressSeverity: StressSeverity;
  lastAssessmentDate?: Date;
  recentMissions?: {
    code: string;
    title: string;
    completedAt: Date;
  }[];
  currentStreak?: number;
  hasCompletedAssessment: boolean;
}

// Chat session for logging
export interface ChatSession {
  sessionId: string;
  userId?: string;
  startedAt: Date;
  endedAt?: Date;
  messageCount: number;
  hasSafetyFlag: boolean;
  highestSafetyFlag: SafetyFlag;
}

// API request/response types
export interface ChatRequest {
  message: string;
  history: ChatMessage[];
  context?: Partial<ChatContext>;
}

export interface ChatResponse {
  message: ChatMessage;
  suggestedMissions?: SuggestedMission[];
  safetyFlag: SafetyFlag;
  shouldShowCrisisBanner: boolean;
}

// Crisis response template
export interface CrisisResponse {
  message: string;
  resources: {
    name: string;
    contact: string;
    description: string;
  }[];
}
