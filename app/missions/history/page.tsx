'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, ClipboardList, Star, Heart } from 'lucide-react';
import { Card, Button, LevelChip } from '@/components/ui';
import { MISSION_LEVELS, type MissionLevelId } from '@/lib/gamification/levels';
import { formatMinutes } from '@/lib/analytics';

interface MissionHistoryEntry {
  id: string;
  missionId: string;
  missionCode: string;
  missionTitle: string;
  levelId: MissionLevelId;
  durationMin: number;
  completedAt: string;
  rating?: number;
  notes?: string;
  tags: string[];
}

interface HistoryResponse {
  history: MissionHistoryEntry[];
  pagination: {
    total: number;
    limit: number;
    offset: number;
    hasMore: boolean;
  };
  stats: {
    totalMissions: number;
    totalMinutes: number;
    averageRating: number;
    byLevel: Record<string, number>;
    topTags: { tag: string; count: number }[];
  };
}

export default function MissionHistoryPage() {
  const [data, setData] = useState<HistoryResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedLevel, setSelectedLevel] = useState<string>('all');

  useEffect(() => {
    const fetchHistory = async () => {
      setIsLoading(true);
      try {
        const params = new URLSearchParams();
        if (selectedLevel !== 'all') {
          params.set('level', selectedLevel);
        }

        const response = await fetch(`/api/missions/history?${params.toString()}`);
        const result = await response.json();

        if (response.ok) {
          setData(result);
        }
      } catch (error) {
        console.error('Failed to fetch history:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchHistory();
  }, [selectedLevel]);

  // Format date
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Hôm nay';
    }
    if (date.toDateString() === yesterday.toDateString()) {
      return 'Hôm qua';
    }
    return date.toLocaleDateString('vi-VN', {
      day: 'numeric',
      month: 'short',
    });
  };

  // Render stars
  const renderStars = (rating: number) => {
    return (
      <span className="inline-flex gap-0.5">
        {[1, 2, 3, 4, 5].map(i => (
          <Star
            key={i}
            className={`w-3 h-3 ${i <= rating ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300'}`}
          />
        ))}
      </span>
    );
  };

  // Loading state
  if (isLoading && !data) {
    return (
      <div className="space-y-6 animate-in">
        <div className="h-8 w-48 bg-gray-100 rounded animate-pulse" />
        <div className="h-24 bg-gray-100 rounded-playful-lg animate-pulse" />
        {[1, 2, 3].map(i => (
          <div key={i} className="h-28 bg-gray-100 rounded-playful-lg animate-pulse" />
        ))}
      </div>
    );
  }

  if (!data) {
    return (
      <div className="text-center py-12">
        <ClipboardList className="w-12 h-12 text-gray-300 mx-auto mb-4" />
        <p className="text-gray-500">Không thể tải lịch sử</p>
      </div>
    );
  }

  const { history, stats } = data;

  return (
    <div className="space-y-6 animate-in pb-8">
      {/* Back Button */}
      <Link
        href="/missions"
        className="inline-flex items-center gap-1 text-gray-500 hover:text-gray-700"
      >
        <ArrowLeft className="w-4 h-4" /> Quay lại
      </Link>

      {/* Page Header */}
      <div>
        <h1 className="font-heading text-2xl font-bold text-gray-900">
          Lịch sử nhiệm vụ
        </h1>
        <p className="text-gray-500 mt-1">
          Xem lại hành trình của bạn
        </p>
      </div>

      {/* Stats Overview */}
      <Card className="bg-gradient-to-r from-primary-50 to-primary-100">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-2xl font-bold text-primary-600">{stats.totalMissions}</p>
            <p className="text-xs text-gray-600">Nhiệm vụ</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-primary-600">
              {formatMinutes(stats.totalMinutes)}
            </p>
            <p className="text-xs text-gray-600">Thời gian</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-primary-600">
              {stats.averageRating > 0 ? stats.averageRating.toFixed(1) : '-'}
            </p>
            <p className="text-xs text-gray-600">Đánh giá TB</p>
          </div>
        </div>
      </Card>

      {/* Level Filter */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        <button
          onClick={() => setSelectedLevel('all')}
          className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
            selectedLevel === 'all'
              ? 'bg-primary-500 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          Tất cả
        </button>
        {Object.entries(MISSION_LEVELS).map(([id, level]) => (
          <button
            key={id}
            onClick={() => setSelectedLevel(id)}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              selectedLevel === id
                ? 'bg-primary-500 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {level.labelShort}
          </button>
        ))}
      </div>

      {/* History List */}
      {history.length === 0 ? (
        <div className="text-center py-12">
          <ClipboardList className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 mb-4">Chưa có nhiệm vụ nào được hoàn thành</p>
          <Link href="/missions">
            <Button>Bắt đầu làm nhiệm vụ</Button>
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {history.map(entry => {
            const levelInfo = MISSION_LEVELS[entry.levelId];

            return (
              <Card
                key={entry.id}
                className="hover:shadow-md transition-shadow"
              >
                <div className="flex items-start gap-3">
                  {/* Level chip */}
                  <div className="flex-shrink-0 pt-1">
                    <LevelChip level={entry.levelId} size="sm" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-medium text-gray-900 truncate">
                        {entry.missionTitle}
                      </h3>
                      <span className="text-xs text-gray-400 whitespace-nowrap">
                        {formatDate(entry.completedAt)}
                      </span>
                    </div>

                    {/* Meta */}
                    <div className="flex items-center gap-3 mt-1 text-sm text-gray-500">
                      <span>{entry.durationMin} phút</span>
                      {entry.rating && (
                        <>
                          <span>•</span>
                          {renderStars(entry.rating)}
                        </>
                      )}
                    </div>

                    {/* Notes */}
                    {entry.notes && (
                      <p className="mt-2 text-sm text-gray-600 italic">
                        "{entry.notes}"
                      </p>
                    )}

                    {/* Tags */}
                    {entry.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-2">
                        {entry.tags.map(tag => (
                          <span
                            key={tag}
                            className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* Top Tags */}
      {stats.topTags.length > 0 && (
        <Card>
          <h3 className="font-semibold text-gray-900 mb-3">Tags yêu thích</h3>
          <div className="flex flex-wrap gap-2">
            {stats.topTags.map(({ tag, count }) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1 px-3 py-1.5 bg-primary-50 text-primary-700 rounded-full text-sm"
              >
                {tag}
                <span className="text-xs text-primary-500">({count})</span>
              </span>
            ))}
          </div>
        </Card>
      )}

      {/* Encouragement */}
      <div className="text-center py-4 flex items-center justify-center gap-2">
        <p className="text-sm text-gray-500 italic">
          "Mỗi nhiệm vụ hoàn thành là một bước tiến trong hành trình của bạn."
        </p>
        <Heart className="w-4 h-4 text-green-500" />
      </div>
    </div>
  );
}
