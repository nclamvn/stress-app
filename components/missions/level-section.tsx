'use client';

import Link from 'next/link';
import { Lock } from 'lucide-react';
import { MISSION_LEVELS, type MissionLevelId } from '@/lib/gamification/levels';
import { LEVEL_CONFIG } from '@/components/ui/level-chip';
import { cn } from '@/lib/utils/cn';

interface LevelSectionProps {
  levelId: MissionLevelId;
  missionCount: number;
  isLocked?: boolean;
  lockedReason?: string;
  className?: string;
}

export function LevelSection({
  levelId,
  missionCount,
  isLocked = false,
  lockedReason,
  className,
}: LevelSectionProps) {
  const level = MISSION_LEVELS[levelId];
  const config = LEVEL_CONFIG[levelId];

  const content = (
    <div
      className={cn(
        'relative p-4 rounded-playful-lg border-2 transition-all',
        isLocked
          ? 'bg-gray-50 border-gray-200 opacity-60 cursor-not-allowed'
          : 'bg-white border-gray-100 hover:border-primary-200 hover:shadow-soft cursor-pointer',
        className
      )}
    >
      {/* Icon */}
      <div className="mb-2">
        <config.Icon className="w-8 h-8 text-gray-600" />
      </div>

      {/* Level Name */}
      <h3 className="font-heading font-semibold text-gray-900 mb-1">
        {level.labelShort}
      </h3>

      {/* Description */}
      <p className="text-xs text-gray-500 mb-2 line-clamp-2">
        {level.description.slice(0, 60)}...
      </p>

      {/* Mission Count */}
      <div className="text-xs text-gray-400">
        {missionCount} nhiệm vụ
      </div>

      {/* Locked Overlay */}
      {isLocked && (
        <div className="absolute inset-0 flex items-center justify-center bg-white/50 rounded-playful-lg">
          <div className="text-center px-2">
            <Lock className="w-6 h-6 text-gray-400 mx-auto" />
            {lockedReason && (
              <p className="text-xs text-gray-500 mt-1">{lockedReason}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );

  if (isLocked) {
    return content;
  }

  return (
    <Link href={`/missions/level/${levelId}`}>
      {content}
    </Link>
  );
}
