'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Award, ArrowLeft, Check } from 'lucide-react';
import { Card, Button } from '@/components/ui';
import type { Badge, BadgeCategory } from '@/lib/gamification/badges';
import { BADGE_CATEGORIES, BADGE_CATEGORY_LABELS } from '@/lib/gamification/badges';

// Simple progress type matching API response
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

interface BadgesResponse {
  badges: BadgeWithProgress[];
  categories: typeof BADGE_CATEGORIES;
  stats: {
    earned: number;
    total: number;
    nearCompletion: number;
  };
}

export default function BadgesPage() {
  const [data, setData] = useState<BadgesResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  useEffect(() => {
    const fetchBadges = async () => {
      try {
        const params = new URLSearchParams();
        if (selectedCategory !== 'all') {
          params.set('category', selectedCategory);
        }

        const response = await fetch(`/api/badges?${params.toString()}`);
        const result = await response.json();

        if (response.ok) {
          setData(result);
        }
      } catch (error) {
        console.error('Failed to fetch badges:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchBadges();
  }, [selectedCategory]);

  // Loading state
  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-6 space-y-6 animate-in">
        <div className="h-8 w-48 bg-gray-100 rounded animate-pulse" />
        <div className="h-20 bg-gray-100 rounded-playful-lg animate-pulse" />
        <div className="grid grid-cols-2 gap-4">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="h-32 bg-gray-100 rounded-playful-lg animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-6 text-center py-12">
        <Award className="w-12 h-12 text-gray-300 mx-auto mb-4" />
        <p className="text-gray-500">Không thể tải huy hiệu</p>
      </div>
    );
  }

  const { badges, stats } = data;
  const earnedBadges = badges.filter(b => b.isEarned);
  const unearnedBadges = badges.filter(b => !b.isEarned);

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-6 animate-in pb-8">
      {/* Back Button */}
      <Link
        href="/dashboard"
        className="inline-flex items-center gap-1 text-gray-500 hover:text-gray-700"
      >
        <ArrowLeft className="w-4 h-4" /> Quay lại
      </Link>

      {/* Page Header */}
      <div>
        <h1 className="font-heading text-2xl font-bold text-gray-900">
          Huy hiệu của bạn
        </h1>
        <p className="text-gray-500 mt-1">
          Thu thập huy hiệu qua hành trình chăm sóc bản thân
        </p>
      </div>

      {/* Stats */}
      <Card className="bg-gradient-to-r from-primary-50 to-primary-100">
        <div className="flex items-center justify-around text-center">
          <div>
            <p className="text-3xl font-bold text-primary-600">{stats.earned}</p>
            <p className="text-sm text-gray-600">Đã đạt</p>
          </div>
          <div className="w-px h-12 bg-primary-200" />
          <div>
            <p className="text-3xl font-bold text-gray-400">{stats.total - stats.earned}</p>
            <p className="text-sm text-gray-600">Còn lại</p>
          </div>
          <div className="w-px h-12 bg-primary-200" />
          <div>
            <p className="text-3xl font-bold text-amber-500">{stats.nearCompletion}</p>
            <p className="text-sm text-gray-600">Sắp đạt</p>
          </div>
        </div>
      </Card>

      {/* Category Filter */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        <button
          onClick={() => setSelectedCategory('all')}
          className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
            selectedCategory === 'all'
              ? 'bg-primary-500 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          Tất cả
        </button>
        {BADGE_CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              selectedCategory === cat
                ? 'bg-primary-500 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {BADGE_CATEGORY_LABELS[cat]}
          </button>
        ))}
      </div>

      {/* Earned Badges */}
      {earnedBadges.length > 0 && (
        <section>
          <h2 className="font-heading font-semibold text-lg text-gray-900 mb-4">
            Huy hiệu đã đạt ({earnedBadges.length})
          </h2>
          <div className="grid grid-cols-2 gap-4">
            {earnedBadges.map(badge => (
              <BadgeCard key={badge.id} badge={badge} />
            ))}
          </div>
        </section>
      )}

      {/* Unearned Badges */}
      {unearnedBadges.length > 0 && (
        <section>
          <h2 className="font-heading font-semibold text-lg text-gray-900 mb-4">
            Huy hiệu chưa đạt ({unearnedBadges.length})
          </h2>
          <div className="grid grid-cols-2 gap-4">
            {unearnedBadges.map(badge => (
              <BadgeCard key={badge.id} badge={badge} />
            ))}
          </div>
        </section>
      )}

      {/* Empty state */}
      {badges.length === 0 && (
        <div className="text-center py-12">
          <Award className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 mb-4">Không có huy hiệu nào trong danh mục này</p>
          <Button onClick={() => setSelectedCategory('all')}>Xem tất cả</Button>
        </div>
      )}
    </div>
  );
}

// Badge Card Component
function BadgeCard({ badge }: { badge: BadgeWithProgress }) {
  const levelColors = {
    bronze: 'from-amber-600 to-amber-700',
    silver: 'from-gray-400 to-gray-500',
    gold: 'from-yellow-400 to-yellow-500',
    platinum: 'from-cyan-400 to-cyan-500',
  };

  return (
    <Card
      className={`relative overflow-hidden transition-all ${
        badge.isEarned
          ? 'bg-gradient-to-br from-primary-50 to-white'
          : 'bg-gray-50 opacity-75'
      }`}
    >
      {/* Level indicator */}
      <div
        className={`absolute top-0 right-0 w-16 h-16 -mr-8 -mt-8 rounded-full bg-gradient-to-br ${
          levelColors[badge.level]
        } opacity-20`}
      />

      <div className="flex flex-col items-center text-center">
        {/* Icon */}
        <div
          className={`w-16 h-16 rounded-full flex items-center justify-center text-3xl mb-3 ${
            badge.isEarned
              ? 'bg-white shadow-md'
              : 'bg-gray-200 grayscale opacity-50'
          }`}
        >
          {badge.icon}
        </div>

        {/* Label */}
        <h3
          className={`font-semibold mb-1 ${
            badge.isEarned ? 'text-gray-900' : 'text-gray-500'
          }`}
        >
          {badge.label}
        </h3>

        {/* Description */}
        <p className="text-xs text-gray-500 mb-3">{badge.description}</p>

        {/* Progress or earned date */}
        {badge.isEarned && badge.earnedAt ? (
          <span className="text-xs text-primary-600 bg-primary-50 px-2 py-1 rounded-full inline-flex items-center gap-1">
            <Check className="w-3 h-3" /> Đạt {new Date(badge.earnedAt).toLocaleDateString('vi-VN')}
          </span>
        ) : badge.progress ? (
          <div className="w-full">
            <div className="flex justify-between text-xs text-gray-500 mb-1">
              <span>Tiến độ</span>
              <span>
                {badge.progress.current}/{badge.progress.target}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
              <div
                className="h-full bg-primary-500 rounded-full transition-all duration-500"
                style={{ width: `${badge.progress.percentage}%` }}
              />
            </div>
          </div>
        ) : null}
      </div>
    </Card>
  );
}
