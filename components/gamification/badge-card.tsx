'use client';

import { Lock, Zap, type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import type { BadgeLevel } from '@/lib/gamification/badges';

interface BadgeCardProps {
  icon?: string;
  Icon?: LucideIcon;
  label: string;
  description: string;
  level: BadgeLevel;
  isEarned: boolean;
  earnedAt?: string;
  progress?: {
    current: number;
    target: number;
    percentage: number;
  };
  encouragement?: string;
  className?: string;
}

const LEVEL_STYLES: Record<BadgeLevel, string> = {
  bronze: 'from-amber-600 to-amber-400',
  silver: 'from-gray-400 to-gray-300',
  gold: 'from-yellow-500 to-yellow-300',
};

const LEVEL_LABELS: Record<BadgeLevel, string> = {
  bronze: 'Đồng',
  silver: 'Bạc',
  gold: 'Vàng',
};

export function BadgeCard({
  icon,
  Icon,
  label,
  description,
  level,
  isEarned,
  earnedAt,
  progress,
  encouragement,
  className,
}: BadgeCardProps) {
  const renderIcon = () => {
    if (!isEarned) return <Lock className="w-6 h-6 text-gray-400" />;
    if (Icon) return <Icon className="w-6 h-6 text-white" />;
    return icon;
  };

  return (
    <div
      className={cn(
        'relative p-4 rounded-playful-lg border-2 transition-all',
        isEarned
          ? 'bg-white border-primary-200 shadow-soft'
          : 'bg-gray-50 border-gray-100 opacity-75',
        className
      )}
    >
      {/* Badge Icon */}
      <div className="flex items-start gap-3">
        <div
          className={cn(
            'w-12 h-12 rounded-full flex items-center justify-center text-2xl',
            isEarned
              ? `bg-gradient-to-br ${LEVEL_STYLES[level]} shadow-md`
              : 'bg-gray-200'
          )}
        >
          {renderIcon()}
        </div>

        <div className="flex-1 min-w-0">
          {/* Label */}
          <h4 className="font-heading font-semibold text-gray-900 truncate">
            {label}
          </h4>

          {/* Level */}
          <span className={cn(
            'text-xs font-medium',
            isEarned ? 'text-primary-600' : 'text-gray-400'
          )}>
            {LEVEL_LABELS[level]}
          </span>

          {/* Description */}
          <p className="text-xs text-gray-500 mt-1 line-clamp-2">
            {description}
          </p>
        </div>
      </div>

      {/* Progress Bar (for unearned badges) */}
      {!isEarned && progress && (
        <div className="mt-3">
          <div className="flex justify-between text-xs text-gray-500 mb-1">
            <span>{progress.current}/{progress.target}</span>
            <span>{progress.percentage}%</span>
          </div>
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-primary-400 rounded-full transition-all"
              style={{ width: `${progress.percentage}%` }}
            />
          </div>
          {/* Encouragement */}
          {encouragement && progress.percentage >= 50 && (
            <p className="text-xs text-primary-600 mt-2 italic flex items-center gap-1">
              <Zap className="w-3 h-3" /> {encouragement}
            </p>
          )}
        </div>
      )}

      {/* Earned Date */}
      {isEarned && earnedAt && (
        <p className="text-xs text-gray-400 mt-2">
          Đạt được: {new Date(earnedAt).toLocaleDateString('vi-VN')}
        </p>
      )}
    </div>
  );
}
