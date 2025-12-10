/**
 * Charts Utilities
 * Helper functions for chart rendering and data formatting
 */

import type { ChartDataPoint } from './types';

// ============ Color Palettes ============

export const CHART_COLORS = {
  primary: '#10B981', // Emerald-500
  secondary: '#6366F1', // Indigo-500
  success: '#22C55E', // Green-500
  warning: '#F59E0B', // Amber-500
  danger: '#EF4444', // Red-500
  info: '#06B6D4', // Cyan-500

  // Stress levels
  stress: {
    low: '#22C55E',
    mild: '#84CC16',
    moderate: '#F59E0B',
    high: '#F97316',
    crisis: '#EF4444',
  },

  // Mission levels
  levels: {
    SOS: '#EF4444',
    EASY: '#22C55E',
    MEDIUM: '#F59E0B',
    HARD: '#8B5CF6',
    COMMUNITY: '#06B6D4',
  },

  // Gradient sets for charts
  gradients: {
    mint: ['#D1FAE5', '#10B981', '#047857'],
    calm: ['#DBEAFE', '#3B82F6', '#1E40AF'],
    warm: ['#FEF3C7', '#F59E0B', '#B45309'],
  },
};

// ============ Data Formatting ============

/**
 * Format number with K/M suffix
 */
export function formatNumber(num: number): string {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return num.toString();
}

/**
 * Format minutes to hours and minutes
 */
export function formatMinutes(minutes: number): string {
  if (minutes < 60) {
    return `${minutes} phút`;
  }
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (mins === 0) {
    return `${hours} giờ`;
  }
  return `${hours}h ${mins}p`;
}

/**
 * Format date for chart labels
 */
export function formatChartDate(dateStr: string, format: 'short' | 'medium' | 'long' = 'short'): string {
  const date = new Date(dateStr);

  switch (format) {
    case 'short':
      return date.toLocaleDateString('vi-VN', { day: 'numeric', month: 'numeric' });
    case 'medium':
      return date.toLocaleDateString('vi-VN', { day: 'numeric', month: 'short' });
    case 'long':
      return date.toLocaleDateString('vi-VN', { day: 'numeric', month: 'long', year: 'numeric' });
    default:
      return dateStr;
  }
}

/**
 * Get day name in Vietnamese
 */
export function getDayName(dateStr: string, short: boolean = true): string {
  const date = new Date(dateStr);
  const days = short
    ? ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7']
    : ['Chủ nhật', 'Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'];
  return days[date.getDay()];
}

// ============ Chart Data Helpers ============

/**
 * Calculate percentage for progress indicators
 */
export function calculatePercentage(value: number, total: number): number {
  if (total === 0) return 0;
  return Math.round((value / total) * 100);
}

/**
 * Get percentage change between two values
 */
export function getPercentageChange(current: number, previous: number): {
  value: number;
  direction: 'up' | 'down' | 'same';
  label: string;
} {
  if (previous === 0) {
    return {
      value: current > 0 ? 100 : 0,
      direction: current > 0 ? 'up' : 'same',
      label: current > 0 ? '+100%' : '0%',
    };
  }

  const change = ((current - previous) / previous) * 100;
  const rounded = Math.round(Math.abs(change));

  return {
    value: rounded,
    direction: change > 0 ? 'up' : change < 0 ? 'down' : 'same',
    label: change >= 0 ? `+${rounded}%` : `-${rounded}%`,
  };
}

/**
 * Normalize data points for consistent chart rendering
 */
export function normalizeChartData(
  data: ChartDataPoint[],
  maxValue?: number
): (ChartDataPoint & { normalizedValue: number })[] {
  const max = maxValue || Math.max(...data.map(d => d.value), 1);

  return data.map(point => ({
    ...point,
    normalizedValue: point.value / max,
  }));
}

/**
 * Fill missing dates in time series data
 */
export function fillMissingDates<T extends { date: string }>(
  data: T[],
  days: number,
  defaultValue: Omit<T, 'date'>
): T[] {
  const result: T[] = [];
  const dataMap = new Map(data.map(d => [d.date, d]));

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split('T')[0];

    result.push(dataMap.get(dateStr) || { date: dateStr, ...defaultValue } as T);
  }

  return result;
}

// ============ Stress Level Helpers ============

/**
 * Get color for stress level
 */
export function getStressColor(score: number, maxScore: number = 100): string {
  const percentage = (score / maxScore) * 100;

  if (percentage <= 25) return CHART_COLORS.stress.low;
  if (percentage <= 40) return CHART_COLORS.stress.mild;
  if (percentage <= 60) return CHART_COLORS.stress.moderate;
  if (percentage <= 80) return CHART_COLORS.stress.high;
  return CHART_COLORS.stress.crisis;
}

/**
 * Get label for stress level
 */
export function getStressLabel(score: number, maxScore: number = 100): string {
  const percentage = (score / maxScore) * 100;

  if (percentage <= 25) return 'Thấp';
  if (percentage <= 40) return 'Nhẹ';
  if (percentage <= 60) return 'Trung bình';
  if (percentage <= 80) return 'Cao';
  return 'Rất cao';
}

// ============ Trend Indicators ============

export const TREND_CONFIG = {
  improving: {
    label: 'Cải thiện',
    color: '#22C55E',
    icon: '📈',
    bgColor: 'bg-green-50',
    textColor: 'text-green-700',
  },
  stable: {
    label: 'Ổn định',
    color: '#6B7280',
    icon: '➡️',
    bgColor: 'bg-gray-50',
    textColor: 'text-gray-700',
  },
  worsening: {
    label: 'Cần chú ý',
    color: '#F59E0B',
    icon: '📉',
    bgColor: 'bg-amber-50',
    textColor: 'text-amber-700',
  },
  increasing: {
    label: 'Tăng',
    color: '#22C55E',
    icon: '⬆️',
    bgColor: 'bg-green-50',
    textColor: 'text-green-700',
  },
  decreasing: {
    label: 'Giảm',
    color: '#F59E0B',
    icon: '⬇️',
    bgColor: 'bg-amber-50',
    textColor: 'text-amber-700',
  },
  insufficient_data: {
    label: 'Chưa đủ dữ liệu',
    color: '#9CA3AF',
    icon: '❓',
    bgColor: 'bg-gray-50',
    textColor: 'text-gray-500',
  },
};

/**
 * Get trend configuration
 */
export function getTrendConfig(trend: keyof typeof TREND_CONFIG) {
  return TREND_CONFIG[trend] || TREND_CONFIG.insufficient_data;
}

// ============ Animation Helpers ============

/**
 * Generate stagger delay for list animations
 */
export function getStaggerDelay(index: number, baseDelay: number = 50): number {
  return index * baseDelay;
}

/**
 * Easing functions for smooth animations
 */
export const easings = {
  easeOutQuart: 'cubic-bezier(0.25, 1, 0.5, 1)',
  easeOutExpo: 'cubic-bezier(0.16, 1, 0.3, 1)',
  easeInOutQuart: 'cubic-bezier(0.76, 0, 0.24, 1)',
  spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
};
