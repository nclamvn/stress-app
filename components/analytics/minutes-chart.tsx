'use client';

import { Sprout, Star } from 'lucide-react';
import { Card } from '@/components/ui';
import {
  formatMinutes,
  getDayName,
  getPercentageChange,
  type MinutesChartData,
} from '@/lib/analytics';

interface MinutesChartProps {
  data: MinutesChartData;
  className?: string;
}

export function MinutesChart({ data, className = '' }: MinutesChartProps) {
  const { daily, totalThisWeek, totalLastWeek, averagePerDay } = data;
  const weekChange = getPercentageChange(totalThisWeek, totalLastWeek);

  // Calculate max for bar scaling
  const maxMinutes = Math.max(...daily.map(d => d.minutes), 1);

  return (
    <Card className={className}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-gray-900">Thời gian luyện tập</h3>
        <div className="text-right">
          <span className="text-2xl font-bold text-primary-600">
            {formatMinutes(totalThisWeek)}
          </span>
          <span className="text-sm text-gray-500 ml-1">tuần này</span>
        </div>
      </div>

      {/* Bar Chart */}
      <div className="flex items-end justify-between gap-2 h-24 mb-4">
        {daily.map((day, index) => {
          const height = maxMinutes > 0 ? (day.minutes / maxMinutes) * 100 : 0;
          const isToday = index === daily.length - 1;

          return (
            <div
              key={day.date}
              className="flex-1 flex flex-col items-center gap-1"
            >
              {/* Bar */}
              <div className="w-full flex items-end justify-center h-20">
                <div
                  className={`w-full max-w-8 rounded-t-lg transition-all duration-500 ease-out ${
                    isToday
                      ? 'bg-primary-500'
                      : day.minutes > 0
                        ? 'bg-primary-200'
                        : 'bg-gray-100'
                  }`}
                  style={{ height: `${Math.max(height, 4)}%` }}
                />
              </div>
              {/* Label */}
              <span
                className={`text-xs ${
                  isToday ? 'text-primary-600 font-medium' : 'text-gray-400'
                }`}
              >
                {getDayName(day.date)}
              </span>
            </div>
          );
        })}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 pt-4 border-t border-gray-100">
        <div className="text-center">
          <p className="text-xs text-gray-500">TB/ngày</p>
          <p className="font-semibold text-gray-900">
            {formatMinutes(averagePerDay)}
          </p>
        </div>
        <div className="text-center">
          <p className="text-xs text-gray-500">Tuần trước</p>
          <p className="font-semibold text-gray-900">
            {formatMinutes(totalLastWeek)}
          </p>
        </div>
        <div className="text-center">
          <p className="text-xs text-gray-500">So với tuần trước</p>
          <p
            className={`font-semibold ${
              weekChange.direction === 'up'
                ? 'text-green-600'
                : weekChange.direction === 'down'
                  ? 'text-amber-600'
                  : 'text-gray-600'
            }`}
          >
            {weekChange.label}
          </p>
        </div>
      </div>

      {/* Encouragement */}
      {totalThisWeek === 0 && (
        <p className="text-sm text-gray-500 text-center mt-4 flex items-center justify-center gap-1">
          Hãy bắt đầu với một nhiệm vụ nhẹ nhàng hôm nay! <Sprout className="w-4 h-4 text-green-500" />
        </p>
      )}
      {totalThisWeek > 0 && totalThisWeek >= totalLastWeek && (
        <p className="text-sm text-primary-600 text-center mt-4 flex items-center justify-center gap-1">
          Tuyệt vời! Bạn đang giữ đều nhịp độ! <Star className="w-4 h-4 text-yellow-500" />
        </p>
      )}
    </Card>
  );
}
