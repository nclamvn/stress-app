'use client';

import Link from 'next/link';
import { Clock, Lightbulb } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { LevelChip } from '@/components/ui/level-chip';
import { TagChip } from '@/components/ui/tag-chip';
import { cn } from '@/lib/utils/cn';
import type { MissionLevelId, MissionTagId } from '@/lib/gamification/levels';

interface MissionCardProps {
  code: string;
  title: string;
  shortDescription: string;
  levelId: MissionLevelId;
  tags: MissionTagId[];
  durationMin: number;
  reason?: string;
  timesCompleted?: number;
  lastCompletedAt?: string | null;
  className?: string;
}

export function MissionCard({
  code,
  title,
  shortDescription,
  levelId,
  tags,
  durationMin,
  reason,
  timesCompleted,
  lastCompletedAt,
  className,
}: MissionCardProps) {
  // Format last completed
  const lastCompletedText = lastCompletedAt
    ? formatRelativeTime(new Date(lastCompletedAt))
    : null;

  return (
    <Link href={`/missions/${code}`}>
      <Card variant="interactive" className={cn('h-full', className)}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-start justify-between gap-2 mb-3">
            <LevelChip level={levelId} size="sm" />
            <span className="text-xs text-gray-500 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {durationMin} phút
            </span>
          </div>

          {/* Title & Description */}
          <h3 className="font-heading font-semibold text-gray-900 mb-1 line-clamp-2">
            {title}
          </h3>
          <p className="text-sm text-gray-500 mb-3 line-clamp-2 flex-grow">
            {shortDescription}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-1 mb-3">
            {tags.slice(0, 3).map((tagId) => (
              <TagChip key={tagId} tagId={tagId} size="sm" />
            ))}
            {tags.length > 3 && (
              <span className="text-xs text-gray-400">+{tags.length - 3}</span>
            )}
          </div>

          {/* Reason (if recommended) */}
          {reason && (
            <div className="text-xs text-primary-600 bg-primary-50 rounded-lg px-2 py-1.5 mb-2 flex items-center gap-1">
              <Lightbulb className="w-3.5 h-3.5 flex-shrink-0" />
              <span>{reason}</span>
            </div>
          )}

          {/* Footer - Stats */}
          {(timesCompleted !== undefined || lastCompletedText) && (
            <div className="text-xs text-gray-400 pt-2 border-t border-gray-100 flex items-center justify-between">
              {timesCompleted !== undefined && timesCompleted > 0 && (
                <span>Đã làm {timesCompleted} lần</span>
              )}
              {lastCompletedText && (
                <span>Lần cuối: {lastCompletedText}</span>
              )}
            </div>
          )}
        </div>
      </Card>
    </Link>
  );
}

// Helper function
function formatRelativeTime(date: Date): string {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return 'Hôm nay';
  if (diffDays === 1) return 'Hôm qua';
  if (diffDays < 7) return `${diffDays} ngày trước`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} tuần trước`;
  return `${Math.floor(diffDays / 30)} tháng trước`;
}
