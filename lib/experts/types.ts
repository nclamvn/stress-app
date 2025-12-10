/**
 * Expert Types & Definitions
 * Data models for Expert Connect module
 */

// Expert consultation modes
export type ExpertMode = 'online' | 'offline' | 'hotline';

// Expert specialties
export type ExpertSpecialty =
  | 'stress'
  | 'anxiety'
  | 'depression'
  | 'sleep'
  | 'relationship'
  | 'work_life'
  | 'trauma'
  | 'grief'
  | 'self_esteem'
  | 'general';

// Expert role types
export type ExpertRole =
  | 'psychologist'      // Nhà tâm lý học
  | 'counselor'         // Tham vấn viên
  | 'psychiatrist'      // Bác sĩ tâm thần
  | 'therapist'         // Nhà trị liệu
  | 'coach'             // Coach
  | 'hotline'           // Đường dây nóng
  | 'organization';     // Tổ chức hỗ trợ

// Expert entity
export interface Expert {
  id: string;
  fullName: string;
  role: ExpertRole;
  roleLabel: string;
  organization?: string;
  bio: string;
  specialties: ExpertSpecialty[];
  languages: string[];
  modes: ExpertMode[];
  locationCity?: string;
  contactEmail?: string;
  contactPhone?: string;
  websiteUrl?: string;
  avatarUrl?: string;
  isActive: boolean;
  displayOrder: number;
}

// Request preferred modes
export type RequestMode = 'online_call' | 'chat' | 'email' | 'in_person';

// Request status
export type RequestStatus = 'new' | 'in_review' | 'contacted' | 'closed';

// Expert request entity
export interface ExpertRequest {
  id: string;
  userId?: string;
  expertId?: string;
  preferredMode: RequestMode;
  preferredTimeSlot?: string;
  message?: string;
  allowContact: boolean;
  isAnonymous: boolean;
  status: RequestStatus;
  createdAt: Date;
}

// Create request payload
export interface CreateExpertRequestPayload {
  expertId?: string;
  preferredMode: RequestMode;
  preferredTimeSlot?: string;
  message?: string;
  allowContact: boolean;
  isAnonymous: boolean;
}

// API response types
export interface ExpertListResponse {
  experts: Expert[];
  total: number;
}

export interface ExpertDetailResponse {
  expert: Expert;
  relatedExperts?: Expert[];
}

export interface CreateRequestResponse {
  requestId: string;
  status: RequestStatus;
  message: string;
}

// Filter options
export interface ExpertFilters {
  specialty?: ExpertSpecialty;
  mode?: ExpertMode;
  city?: string;
}

// Labels for display
export const EXPERT_ROLE_LABELS: Record<ExpertRole, string> = {
  psychologist: 'Nhà tâm lý học',
  counselor: 'Tham vấn viên tâm lý',
  psychiatrist: 'Bác sĩ tâm thần',
  therapist: 'Nhà trị liệu',
  coach: 'Coach sức khỏe tinh thần',
  hotline: 'Đường dây hỗ trợ',
  organization: 'Tổ chức hỗ trợ',
};

export const SPECIALTY_LABELS: Record<ExpertSpecialty, string> = {
  stress: 'Căng thẳng',
  anxiety: 'Lo âu',
  depression: 'Trầm cảm',
  sleep: 'Giấc ngủ',
  relationship: 'Mối quan hệ',
  work_life: 'Cân bằng công việc',
  trauma: 'Sang chấn',
  grief: 'Mất mát',
  self_esteem: 'Lòng tự trọng',
  general: 'Tổng quát',
};

export const MODE_LABELS: Record<ExpertMode, string> = {
  online: 'Trực tuyến',
  offline: 'Trực tiếp',
  hotline: 'Đường dây nóng',
};

export const MODE_ICONS: Record<ExpertMode, string> = {
  online: '💻',
  offline: '🏥',
  hotline: '📞',
};

export const REQUEST_MODE_LABELS: Record<RequestMode, string> = {
  online_call: 'Gọi video/thoại',
  chat: 'Nhắn tin',
  email: 'Email',
  in_person: 'Gặp trực tiếp',
};
