'use client';

import Link from 'next/link';
import { cn } from '@/lib/utils/cn';
import { Button, LevelChip } from '@/components/ui';
import type { SuggestedMission } from '@/lib/chat/types';

interface MissionSuggestionProps {
  missions: SuggestedMission[];
}

export function MissionSuggestion({ missions }: MissionSuggestionProps) {
  if (!missions || missions.length === 0) return null;

  return (
    <div className="mt-3 space-y-2">
      <p className="text-xs text-gray-500">
        Gợi ý nhiệm vụ cho bạn:
      </p>
      <div className="space-y-2">
        {missions.map((mission) => (
          <Link
            key={mission.code}
            href={`/missions/${mission.code}`}
            className={cn(
              'block p-3 rounded-playful border border-gray-200 bg-white',
              'hover:border-primary-300 hover:bg-primary-50 transition-all'
            )}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <LevelChip level={mission.levelId} size="sm" />
                  <span className="text-xs text-gray-500">
                    {mission.durationMin} phút
                  </span>
                </div>
                <h4 className="font-medium text-gray-900 text-sm">
                  {mission.title}
                </h4>
                <p className="text-xs text-gray-500 mt-0.5 line-clamp-1">
                  {mission.shortDescription}
                </p>
              </div>
              <Button size="sm" variant="primary" className="flex-shrink-0">
                Thử ngay
              </Button>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
