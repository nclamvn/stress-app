'use client';

import { cn } from '@/lib/utils/cn';
import { Smile, Meh, Frown, Heart, type LucideIcon } from 'lucide-react';
import type { StressSeverity } from '@/lib/db/types';

interface SeverityIndicatorProps {
  severity: StressSeverity;
  label: string;
  score?: number;
  maxScore?: number;
  size?: 'sm' | 'md' | 'lg';
  showScore?: boolean;
}

const SEVERITY_CONFIG: Record<StressSeverity, {
  bgColor: string;
  textColor: string;
  borderColor: string;
  Icon: LucideIcon;
  iconColor: string;
  gradient: string;
}> = {
  low: {
    bgColor: 'bg-green-50',
    textColor: 'text-green-700',
    borderColor: 'border-green-200',
    Icon: Smile,
    iconColor: 'text-green-500',
    gradient: 'from-green-400 to-green-500',
  },
  moderate: {
    bgColor: 'bg-yellow-50',
    textColor: 'text-yellow-700',
    borderColor: 'border-yellow-200',
    Icon: Meh,
    iconColor: 'text-yellow-500',
    gradient: 'from-yellow-400 to-yellow-500',
  },
  high: {
    bgColor: 'bg-orange-50',
    textColor: 'text-orange-700',
    borderColor: 'border-orange-200',
    Icon: Frown,
    iconColor: 'text-orange-500',
    gradient: 'from-orange-400 to-orange-500',
  },
  crisis_risk: {
    bgColor: 'bg-red-50',
    textColor: 'text-red-700',
    borderColor: 'border-red-200',
    Icon: Heart,
    iconColor: 'text-red-500',
    gradient: 'from-red-400 to-red-500',
  },
};

export function SeverityIndicator({
  severity,
  label,
  score,
  maxScore,
  size = 'md',
  showScore = false,
}: SeverityIndicatorProps) {
  const config = SEVERITY_CONFIG[severity];

  const sizeClasses = {
    sm: 'p-3',
    md: 'p-4',
    lg: 'p-6',
  };

  const iconSizes = {
    sm: 'w-6 h-6',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
  };

  const labelSizes = {
    sm: 'text-sm',
    md: 'text-lg',
    lg: 'text-xl',
  };

  const IconComponent = config.Icon;

  return (
    <div
      className={cn(
        'rounded-playful-lg border-2 text-center',
        config.bgColor,
        config.borderColor,
        sizeClasses[size]
      )}
    >
      <div className="flex justify-center mb-2">
        <IconComponent className={cn(iconSizes[size], config.iconColor)} />
      </div>

      <div className={cn('font-semibold', config.textColor, labelSizes[size])}>
        {label}
      </div>

      {showScore && score !== undefined && maxScore !== undefined && (
        <div className="mt-2">
          <div className="text-sm text-gray-500">
            Điểm: {score}/{maxScore}
          </div>
          <div className="w-full bg-white rounded-full h-2 mt-2 overflow-hidden">
            <div
              className={cn('h-full rounded-full bg-gradient-to-r', config.gradient)}
              style={{ width: `${(score / maxScore) * 100}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
