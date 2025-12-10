'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Target,
  Clock,
  Award,
  MessageCircle,
  BarChart3,
  Users,
  RefreshCw,
} from 'lucide-react';
import { Button, Card } from '@/components/ui';
import { StressChart, MissionsBreakdown, MinutesChart, StatsCard } from '@/components/analytics';
import { StreakHero, BadgeCarousel, DailyPlan, MotivationalQuote } from '@/components/dashboard';
import { formatMinutes } from '@/lib/analytics';
import type { DashboardData } from '@/lib/analytics';

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await fetch('/api/dashboard');
        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.error || 'Failed to fetch dashboard');
        }

        setData(result);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Có lỗi xảy ra');
      } finally {
        setIsLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  // Loading state
  if (isLoading) {
    return (
      <div className="space-y-8 animate-in p-4">
        <div className="h-8 w-48 bg-gray-100 rounded animate-pulse" />
        <div className="h-32 bg-gray-100 rounded-playful-lg animate-pulse" />
        <div className="grid grid-cols-3 gap-4">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-24 bg-gray-100 rounded-playful-lg animate-pulse" />
          ))}
        </div>
        <div className="h-64 bg-gray-100 rounded-playful-lg animate-pulse" />
      </div>
    );
  }

  // Error state
  if (error || !data) {
    return (
      <div className="text-center py-12">
        <RefreshCw className="w-12 h-12 text-gray-300 mx-auto mb-4" />
        <p className="text-gray-500 mb-4">{error || 'Không thể tải dữ liệu'}</p>
        <Button onClick={() => window.location.reload()}>Thử lại</Button>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in p-4 pb-12">
      {/* Page Header */}
      <header>
        <h1 className="font-heading text-2xl font-bold text-gray-900">
          Tiến trình của bạn
        </h1>
        <p className="text-gray-500 mt-1">
          Theo dõi hành trình chăm sóc bản thân
        </p>
      </header>

      {/* Streak Hero */}
      <StreakHero
        streak={data.currentStreak}
        nextMilestone={data.nextMilestone}
      />

      {/* Quick Stats */}
      <section className="grid grid-cols-3 gap-4">
        <StatsCard
          icon={<Target className="w-5 h-5" />}
          label="Nhiệm vụ tuần này"
          value={data.missionsThisWeek}
          color="primary"
        />
        <StatsCard
          icon={<Clock className="w-5 h-5" />}
          label="Thời gian"
          value={formatMinutes(data.minutesThisWeek)}
          color="success"
        />
        <StatsCard
          icon={<Award className="w-5 h-5" />}
          label="Huy hiệu"
          value={data.recentBadges.length}
          subValue="mới"
          color="warning"
        />
      </section>

      {/* Daily Plan */}
      <section>
        <DailyPlan items={data.todaysPlan} />
      </section>

      {/* Charts Section */}
      <section className="space-y-6">
        <h2 className="font-heading font-semibold text-lg text-gray-900">
          Phân tích chi tiết
        </h2>

        <div className="space-y-6">
          {/* Stress Trend */}
          <StressChart data={data.stressChart} />

          {/* Minutes Chart */}
          <MinutesChart data={data.minutesChart} />

          {/* Missions Breakdown */}
          <MissionsBreakdown data={data.missionsChart} />
        </div>
      </section>

      {/* Badges Section */}
      <section>
        <BadgeCarousel
          recentBadges={data.recentBadges}
          nearbyBadges={data.nearbyBadges}
        />
      </section>

      {/* Quick Actions */}
      <section className="space-y-4">
        <h2 className="font-heading font-semibold text-lg text-gray-900">
          Hành động nhanh
        </h2>
        <div className="grid grid-cols-2 gap-4">
          <Link href="/missions">
            <Card className="hover:shadow-md transition-shadow cursor-pointer h-full">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-playful bg-primary-100 flex items-center justify-center">
                  <Target className="w-5 h-5 text-primary-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">Làm nhiệm vụ</p>
                  <p className="text-xs text-gray-500">Chọn nhiệm vụ mới</p>
                </div>
              </div>
            </Card>
          </Link>

          <Link href="/assessment/quick-stress">
            <Card className="hover:shadow-md transition-shadow cursor-pointer h-full">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-playful bg-blue-100 flex items-center justify-center">
                  <BarChart3 className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">Khảo sát</p>
                  <p className="text-xs text-gray-500">Đánh giá căng thẳng</p>
                </div>
              </div>
            </Card>
          </Link>

          <Link href="/chat">
            <Card className="hover:shadow-md transition-shadow cursor-pointer h-full">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-playful bg-purple-100 flex items-center justify-center">
                  <MessageCircle className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">Trò chuyện</p>
                  <p className="text-xs text-gray-500">Chat với AI đồng hành</p>
                </div>
              </div>
            </Card>
          </Link>

          <Link href="/experts">
            <Card className="hover:shadow-md transition-shadow cursor-pointer h-full">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-playful bg-amber-100 flex items-center justify-center">
                  <Users className="w-5 h-5 text-amber-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">Chuyên gia</p>
                  <p className="text-xs text-gray-500">Tìm hỗ trợ</p>
                </div>
              </div>
            </Card>
          </Link>
        </div>
      </section>

      {/* Motivational Quote */}
      <section>
        <MotivationalQuote message={data.motivationalMessage} />
      </section>

      {/* View History Link */}
      <div className="text-center pt-4">
        <Link
          href="/missions/history"
          className="text-sm text-primary-600 hover:text-primary-700"
        >
          Xem lịch sử nhiệm vụ →
        </Link>
      </div>
    </div>
  );
}
