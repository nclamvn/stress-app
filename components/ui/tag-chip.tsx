'use client';

import { cn } from '@/lib/utils/cn';
import { MISSION_TAGS, type MissionTagId } from '@/lib/gamification/levels';

interface TagChipProps {
  tagId: MissionTagId;
  size?: 'sm' | 'md';
  showIcon?: boolean;
  className?: string;
}

export function TagChip({ tagId, size = 'sm', showIcon = true, className }: TagChipProps) {
  const tag = MISSION_TAGS[tagId];

  const sizeStyles = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-sm',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full bg-gray-100 text-gray-600',
        sizeStyles[size],
        className
      )}
    >
      {showIcon && tag.icon && <span className="text-xs">{tag.icon}</span>}
      {tag.label}
    </span>
  );
}
