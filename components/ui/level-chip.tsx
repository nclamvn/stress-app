'use client';

import { Siren, Leaf, Puzzle, Flame, Users, type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import type { MissionLevelId } from '@/lib/gamification/levels';

interface LevelChipProps {
  level: MissionLevelId;
  size?: 'sm' | 'md';
  showIcon?: boolean;
  className?: string;
}

const LEVEL_CONFIG: Record<MissionLevelId, {
  label: string;
  Icon: LucideIcon;
  className: string;
}> = {
  SOS: {
    label: 'SOS',
    Icon: Siren,
    className: 'bg-red-100 text-red-700 border-red-200',
  },
  EASY: {
    label: 'Dễ',
    Icon: Leaf,
    className: 'bg-primary-100 text-primary-700 border-primary-200',
  },
  MEDIUM: {
    label: 'Trung bình',
    Icon: Puzzle,
    className: 'bg-accent-blue-100 text-accent-blue-700 border-accent-blue-200',
  },
  HARD: {
    label: 'Khó',
    Icon: Flame,
    className: 'bg-accent-yellow-100 text-accent-yellow-700 border-accent-yellow-200',
  },
  COMMUNITY: {
    label: 'Cộng đồng',
    Icon: Users,
    className: 'bg-purple-100 text-purple-700 border-purple-200',
  },
};

export function LevelChip({ level, size = 'md', showIcon = true, className }: LevelChipProps) {
  const config = LEVEL_CONFIG[level];
  const IconComponent = config.Icon;

  const sizeStyles = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-sm',
  };

  const iconSizeStyles = {
    sm: 'w-3 h-3',
    md: 'w-3.5 h-3.5',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full font-medium border',
        config.className,
        sizeStyles[size],
        className
      )}
    >
      {showIcon && <IconComponent className={iconSizeStyles[size]} />}
      {config.label}
    </span>
  );
}

export { LEVEL_CONFIG };
