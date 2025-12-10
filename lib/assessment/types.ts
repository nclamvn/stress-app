/**
 * Assessment Types & Definitions
 * Các loại khảo sát và cấu trúc dữ liệu
 */

import type { StressSeverity } from '@/lib/db/types';

// Likert scale options
export type LikertOption = {
  value: number;
  label: string;
  description?: string;
};

// Question types
export type QuestionType = 'likert' | 'single_choice' | 'multiple_choice' | 'text';

// Single question definition
export interface AssessmentQuestion {
  id: string;
  text: string;
  type: QuestionType;
  category?: 'stress' | 'anxiety' | 'sleep' | 'mood' | 'general';
  options: LikertOption[];
  weight?: number; // For scoring, default 1
}

// Assessment definition
export interface AssessmentDefinition {
  id: string;
  code: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  durationMin: number;
  questions: AssessmentQuestion[];
  disclaimer: string;
  scoringRanges: ScoringRange[];
}

// Scoring range for mapping total score to severity
export interface ScoringRange {
  min: number;
  max: number;
  severity: StressSeverity;
  label: string;
  description: string;
  recommendations: string[];
}

// User's answer to a question
export interface QuestionAnswer {
  questionId: string;
  value: number;
  answeredAt: Date;
}

// Assessment session (in-progress or completed)
export interface AssessmentSession {
  assessmentId: string;
  startedAt: Date;
  completedAt?: Date;
  answers: QuestionAnswer[];
  totalScore?: number;
  severity?: StressSeverity;
}

// Assessment result for display
export interface AssessmentResult {
  id: string;
  assessmentCode: string;
  assessmentTitle: string;
  completedAt: Date;
  totalScore: number;
  maxScore: number;
  severity: StressSeverity;
  severityLabel: string;
  severityDescription: string;
  recommendations: string[];
  breakdown?: {
    category: string;
    score: number;
    maxScore: number;
    percentage: number;
  }[];
}

// Assessment card for listing
export interface AssessmentCard {
  code: string;
  title: string;
  shortDescription: string;
  durationMin: number;
  questionCount: number;
  lastCompletedAt?: Date;
  lastSeverity?: StressSeverity;
}
