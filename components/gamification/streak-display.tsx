'use client';

import { Flame, Clock } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

interface StreakDisplayProps {
  currentStreak: number;
  isActive: boolean;
  minutesThisWeek?: number;
  className?: string;
}

export function StreakDisplay({
  currentStreak,
  isActive,
  minutesThisWeek,
  className,
}: StreakDisplayProps) {
  return (
    <div className={cn('flex items-center gap-4', className)}>
      {/* Streak */}
      <div className="flex items-center gap-2 bg-primary-50 rounded-playful px-3 py-2">
        <Flame className={cn(
          'w-5 h-5 text-orange-500',
          isActive ? 'animate-pulse' : 'opacity-50'
        )} />
        <div>
          <p className="text-xs text-gray-500">Streak</p>
          <p className="font-bold text-primary-700">
            {currentStreak} ngày
          </p>
        </div>
      </div>

      {/* Minutes this week */}
      {minutesThisWeek !== undefined && (
        <div className="flex items-center gap-2 bg-accent-blue-50 rounded-playful px-3 py-2">
          <Clock className="w-5 h-5 text-accent-blue-600" />
          <div>
            <p className="text-xs text-gray-500">Tuần này</p>
            <p className="font-bold text-accent-blue-700">
              {minutesThisWeek} phút
            </p>
          </div>
        </div>
      )}

      {/* Streak message */}
      {!isActive && currentStreak > 0 && (
        <p className="text-xs text-gray-500 italic">
          Làm một nhiệm vụ hôm nay để giữ streak!
        </p>
      )}
    </div>
  );
}
