'use client';

import { useMemo } from 'react';
import { Card } from '@/components/ui';
import {
  formatChartDate,
  getStressColor,
  getTrendConfig,
  type StressChartData,
} from '@/lib/analytics';

interface StressChartProps {
  data: StressChartData;
  className?: string;
}

export function StressChart({ data, className = '' }: StressChartProps) {
  const { points, averageScore, trend, trendPercentage } = data;
  const trendConfig = getTrendConfig(trend);

  // Calculate chart dimensions
  const chartHeight = 120;
  const maxScore = 100; // Stress score max

  // Generate path for line chart
  const linePath = useMemo(() => {
    if (points.length < 2) return '';

    const width = 100; // percentage
    const stepX = width / (points.length - 1);

    const pathPoints = points.map((point, i) => {
      const x = i * stepX;
      const y = chartHeight - (point.score / maxScore) * chartHeight;
      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
    });

    return pathPoints.join(' ');
  }, [points]);

  // Generate area path (filled below line)
  const areaPath = useMemo(() => {
    if (points.length < 2) return '';

    const width = 100;
    const stepX = width / (points.length - 1);

    let path = `M 0 ${chartHeight}`;

    points.forEach((point, i) => {
      const x = i * stepX;
      const y = chartHeight - (point.score / maxScore) * chartHeight;
      path += ` L ${x} ${y}`;
    });

    path += ` L ${width} ${chartHeight} Z`;
    return path;
  }, [points]);

  if (points.length === 0) {
    return (
      <Card className={className}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-900">Xu hướng căng thẳng</h3>
        </div>
        <div className="h-32 flex items-center justify-center text-gray-400">
          <p className="text-sm">Chưa có dữ liệu khảo sát</p>
        </div>
      </Card>
    );
  }

  return (
    <Card className={className}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-gray-900">Xu hướng căng thẳng</h3>
        <span
          className={`inline-flex items-center gap-1 text-xs px-2 py-1 rounded-full ${trendConfig.bgColor} ${trendConfig.textColor}`}
        >
          {trendConfig.icon} {trendConfig.label}
        </span>
      </div>

      {/* Chart */}
      <div className="relative h-32 mb-4">
        <svg
          viewBox={`0 0 100 ${chartHeight}`}
          className="w-full h-full"
          preserveAspectRatio="none"
        >
          {/* Grid lines */}
          <line
            x1="0"
            y1={chartHeight * 0.25}
            x2="100"
            y2={chartHeight * 0.25}
            stroke="#E5E7EB"
            strokeWidth="0.5"
            strokeDasharray="2,2"
          />
          <line
            x1="0"
            y1={chartHeight * 0.5}
            x2="100"
            y2={chartHeight * 0.5}
            stroke="#E5E7EB"
            strokeWidth="0.5"
            strokeDasharray="2,2"
          />
          <line
            x1="0"
            y1={chartHeight * 0.75}
            x2="100"
            y2={chartHeight * 0.75}
            stroke="#E5E7EB"
            strokeWidth="0.5"
            strokeDasharray="2,2"
          />

          {/* Area fill */}
          <path
            d={areaPath}
            fill="url(#stressGradient)"
            opacity="0.3"
          />

          {/* Line */}
          <path
            d={linePath}
            fill="none"
            stroke="#10B981"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-all duration-500"
          />

          {/* Data points */}
          {points.map((point, i) => {
            const width = 100;
            const stepX = width / (points.length - 1);
            const x = i * stepX;
            const y = chartHeight - (point.score / maxScore) * chartHeight;

            return (
              <circle
                key={i}
                cx={x}
                cy={y}
                r="3"
                fill={getStressColor(point.score)}
                className="transition-all duration-300"
              />
            );
          })}

          {/* Gradient definition */}
          <defs>
            <linearGradient id="stressGradient" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#10B981" />
              <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>

        {/* Y-axis labels */}
        <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between text-xs text-gray-400 -ml-1">
          <span>Cao</span>
          <span>Thấp</span>
        </div>
      </div>

      {/* Date labels */}
      <div className="flex justify-between text-xs text-gray-400">
        {points.length > 0 && (
          <>
            <span>{formatChartDate(points[0].date)}</span>
            <span>{formatChartDate(points[points.length - 1].date)}</span>
          </>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-gray-100">
        <div>
          <p className="text-xs text-gray-500">Điểm trung bình</p>
          <p className="font-semibold text-gray-900">{Math.round(averageScore)}/100</p>
        </div>
        <div>
          <p className="text-xs text-gray-500">Thay đổi</p>
          <p className={`font-semibold ${trendConfig.textColor}`}>
            {trendPercentage > 0 ? '↓' : trendPercentage < 0 ? '↑' : '→'}{' '}
            {Math.abs(Math.round(trendPercentage))}%
          </p>
        </div>
      </div>
    </Card>
  );
}
