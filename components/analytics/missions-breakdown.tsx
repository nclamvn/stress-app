'use client';

import { Card, LevelChip } from '@/components/ui';
import { CHART_COLORS, getPercentageChange, type MissionsChartData } from '@/lib/analytics';
import { MISSION_LEVELS, type MissionLevelId } from '@/lib/gamification/levels';

interface MissionsBreakdownProps {
  data: MissionsChartData;
  className?: string;
}

export function MissionsBreakdown({ data, className = '' }: MissionsBreakdownProps) {
  const { byLevel, byTag, total, thisWeek, lastWeek } = data;
  const weekChange = getPercentageChange(thisWeek, lastWeek);

  // Calculate max for bar scaling
  const maxLevelCount = Math.max(...byLevel.map(l => l.value), 1);

  return (
    <Card className={className}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-gray-900">Nhiệm vụ hoàn thành</h3>
        <div className="text-right">
          <span className="text-2xl font-bold text-gray-900">{total}</span>
          <span className="text-sm text-gray-500 ml-1">tổng</span>
        </div>
      </div>

      {/* Week comparison */}
      <div className="flex items-center gap-2 mb-6 p-3 bg-gray-50 rounded-playful">
        <div className="flex-1">
          <p className="text-xs text-gray-500">Tuần này</p>
          <p className="font-semibold text-gray-900">{thisWeek} nhiệm vụ</p>
        </div>
        <div
          className={`px-2 py-1 rounded-full text-xs font-medium ${
            weekChange.direction === 'up'
              ? 'bg-green-100 text-green-700'
              : weekChange.direction === 'down'
                ? 'bg-amber-100 text-amber-700'
                : 'bg-gray-100 text-gray-600'
          }`}
        >
          {weekChange.label} vs tuần trước
        </div>
      </div>

      {/* By Level */}
      <div className="space-y-3 mb-6">
        <h4 className="text-sm font-medium text-gray-700">Theo cấp độ</h4>
        {byLevel.length === 0 ? (
          <p className="text-sm text-gray-400">Chưa có dữ liệu</p>
        ) : (
          byLevel.map(item => {
            const levelInfo = MISSION_LEVELS[item.label as keyof typeof MISSION_LEVELS];
            const percentage = (item.value / maxLevelCount) * 100;

            return (
              <div key={item.label} className="space-y-1">
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2">
                    {levelInfo ? (
                      <LevelChip level={item.label as MissionLevelId} size="sm" showIcon={true} />
                    ) : (
                      <span className="text-gray-700">{item.label}</span>
                    )}
                  </span>
                  <span className="font-medium text-gray-900">{item.value}</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500 ease-out"
                    style={{
                      width: `${percentage}%`,
                      backgroundColor: item.color || CHART_COLORS.primary,
                    }}
                  />
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Top Tags */}
      {byTag.length > 0 && (
        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-3">Tags phổ biến</h4>
          <div className="flex flex-wrap gap-2">
            {byTag.map(tag => (
              <span
                key={tag.label}
                className="inline-flex items-center gap-1 px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-sm"
              >
                {tag.label}
                <span className="text-xs text-primary-500">({tag.value})</span>
              </span>
            ))}
          </div>
        </div>
      )}
    </Card>
  );
}
