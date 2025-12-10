'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Award, Check, ChevronRight } from 'lucide-react';
import { Card, Button } from '@/components/ui';
import type { Badge } from '@/lib/gamification/badges';
import { BADGES } from '@/lib/gamification/badges';

// Simple progress type for UI display
type SimpleProgress = {
  current: number;
  target: number;
  percentage: number;
};

interface BadgeWithProgress extends Badge {
  isEarned: boolean;
  earnedAt?: string;
  progress?: SimpleProgress;
}

interface BadgeCarouselProps {
  recentBadges: { id: string; earnedAt: string }[];
  nearbyBadges: { id: string; progress: number; target: number }[];
  className?: string;
}

export function BadgeCarousel({
  recentBadges,
  nearbyBadges,
  className = '',
}: BadgeCarouselProps) {
  const [activeTab, setActiveTab] = useState<'recent' | 'nearby'>('nearby');

  // Map to full badge info
  const recentBadgesFull: BadgeWithProgress[] = recentBadges
    .map(rb => {
      const badge = BADGES.find(b => b.id === rb.id);
      if (!badge) return null;
      return {
        ...badge,
        isEarned: true,
        earnedAt: rb.earnedAt,
      } as BadgeWithProgress;
    })
    .filter((b): b is BadgeWithProgress => b !== null);

  const nearbyBadgesFull: BadgeWithProgress[] = nearbyBadges
    .map(nb => {
      const badge = BADGES.find(b => b.id === nb.id);
      if (!badge) return null;
      return {
        ...badge,
        isEarned: nb.progress >= nb.target,
        progress: {
          current: nb.progress,
          target: nb.target,
          percentage: Math.round((nb.progress / nb.target) * 100),
        },
      } as BadgeWithProgress;
    })
    .filter((b): b is BadgeWithProgress => b !== null);

  const displayBadges = activeTab === 'recent' ? recentBadgesFull : nearbyBadgesFull;

  return (
    <Card className={className}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-gray-900">Huy hiệu</h3>
        <Link
          href="/badges"
          className="text-sm text-primary-600 hover:text-primary-700 flex items-center gap-1"
        >
          Xem tất cả <ChevronRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-5">
        <button
          onClick={() => setActiveTab('nearby')}
          className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
            activeTab === 'nearby'
              ? 'bg-primary-100 text-primary-700'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Sắp đạt ({nearbyBadges.length})
        </button>
        <button
          onClick={() => setActiveTab('recent')}
          className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
            activeTab === 'recent'
              ? 'bg-primary-100 text-primary-700'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Mới nhận ({recentBadges.length})
        </button>
      </div>

      {/* Badge List */}
      {displayBadges.length === 0 ? (
        <div className="text-center py-8">
          <Award className="w-10 h-10 text-gray-300 mx-auto mb-3" />
          <p className="text-sm text-gray-500">
            {activeTab === 'recent'
              ? 'Bạn chưa có huy hiệu nào'
              : 'Không có huy hiệu nào sắp đạt'}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {displayBadges.slice(0, 3).map(badge => (
            <div
              key={badge.id}
              className={`flex items-center gap-3 p-3 rounded-playful transition-colors ${
                badge.isEarned
                  ? 'bg-primary-50'
                  : 'bg-gray-50 hover:bg-gray-100'
              }`}
            >
              {/* Icon */}
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl ${
                  badge.isEarned
                    ? 'bg-white shadow-sm'
                    : 'bg-gray-200 grayscale opacity-60'
                }`}
              >
                {badge.icon}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <p
                  className={`font-medium truncate ${
                    badge.isEarned ? 'text-gray-900' : 'text-gray-600'
                  }`}
                >
                  {badge.label}
                </p>

                {/* Progress or earned date */}
                {badge.isEarned && badge.earnedAt ? (
                  <p className="text-xs text-primary-600">
                    Đã đạt {new Date(badge.earnedAt).toLocaleDateString('vi-VN')}
                  </p>
                ) : badge.progress ? (
                  <div className="flex items-center gap-2 mt-1">
                    <div className="flex-1 bg-gray-200 rounded-full h-1.5 overflow-hidden">
                      <div
                        className="h-full bg-primary-500 rounded-full transition-all duration-500"
                        style={{ width: `${badge.progress.percentage}%` }}
                      />
                    </div>
                    <span className="text-xs text-gray-500">
                      {badge.progress.current}/{badge.progress.target}
                    </span>
                  </div>
                ) : null}
              </div>

              {/* Status indicator */}
              {badge.isEarned && (
                <Check className="w-5 h-5 text-primary-500" />
              )}
            </div>
          ))}
        </div>
      )}

      {/* View all button */}
      {displayBadges.length > 3 && (
        <Link href="/badges" className="block mt-5">
          <Button variant="outline" size="sm" className="w-full">
            Xem thêm {displayBadges.length - 3} huy hiệu
          </Button>
        </Link>
      )}
    </Card>
  );
}
