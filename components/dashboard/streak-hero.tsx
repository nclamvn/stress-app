'use client';

import { Flame, Star } from 'lucide-react';
import { Card } from '@/components/ui';
import type { StreakData, StreakMilestone } from '@/lib/analytics';
import { getStreakMessage, getStreakUrgencyMessage } from '@/lib/analytics';

interface StreakHeroProps {
  streak: StreakData;
  nextMilestone: StreakMilestone | null;
  className?: string;
}

export function StreakHero({ streak, nextMilestone, className = '' }: StreakHeroProps) {
  const message = getStreakMessage(streak);
  const urgencyMessage = getStreakUrgencyMessage(streak);

  // Calculate days to next milestone
  const daysToMilestone = nextMilestone
    ? nextMilestone.days - streak.currentStreak
    : null;

  return (
    <Card
      className={`bg-gradient-to-br from-primary-500 to-primary-600 text-white border-0 ${className}`}
    >
      <div className="flex items-start gap-4">
        {/* Streak number */}
        <div className="flex-shrink-0">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
            <span className="text-3xl font-bold">{streak.currentStreak}</span>
          </div>
          <p className="text-center text-xs text-white/80 mt-1">ngày</p>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-lg mb-1">
            {streak.currentStreak === 0
              ? 'Bắt đầu streak mới!'
              : `Streak ${streak.currentStreak} ngày!`}
          </h3>
          <p className="text-white/90 text-sm">{message}</p>

          {/* Urgency warning */}
          {urgencyMessage && (
            <p className="mt-2 text-yellow-200 text-sm font-medium">
              {urgencyMessage}
            </p>
          )}

          {/* Next milestone */}
          {nextMilestone && daysToMilestone && daysToMilestone > 0 && (
            <div className="mt-3 bg-white/10 rounded-playful p-3">
              <div className="flex items-center justify-between">
                <span className="text-sm flex items-center gap-2">
                  <Star className="w-4 h-4" />
                  {nextMilestone.label}
                </span>
                <span className="text-xs text-white/80">
                  còn {daysToMilestone} ngày
                </span>
              </div>
              <div className="mt-2 w-full bg-white/20 rounded-full h-1.5 overflow-hidden">
                <div
                  className="h-full bg-white rounded-full transition-all duration-500"
                  style={{
                    width: `${(streak.currentStreak / nextMilestone.days) * 100}%`,
                  }}
                />
              </div>
            </div>
          )}
        </div>

        {/* Fire icon for active streak */}
        {streak.currentStreak > 0 && streak.isActiveToday && (
          <div className="flex-shrink-0">
            <Flame className="w-8 h-8 text-orange-300 animate-pulse" />
          </div>
        )}
      </div>

      {/* Longest streak */}
      {streak.longestStreak > streak.currentStreak && (
        <div className="mt-4 pt-4 border-t border-white/20 text-sm text-white/80">
          Kỷ lục của bạn: {streak.longestStreak} ngày
        </div>
      )}
    </Card>
  );
}
