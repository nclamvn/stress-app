'use client';

import type { ReactNode } from 'react';

interface StatsCardProps {
  icon: ReactNode;
  label: string;
  value: string | number;
  subValue?: string;
  trend?: {
    direction: 'up' | 'down' | 'same';
    label: string;
  };
  color?: 'primary' | 'success' | 'warning' | 'danger';
  className?: string;
}

const colorClasses = {
  primary: 'bg-primary-50 text-primary-600',
  success: 'bg-green-50 text-green-600',
  warning: 'bg-amber-50 text-amber-600',
  danger: 'bg-red-50 text-red-600',
};

export function StatsCard({
  icon,
  label,
  value,
  subValue,
  trend,
  color = 'primary',
  className = '',
}: StatsCardProps) {
  return (
    <div
      className={`rounded-playful-lg border border-gray-100 bg-white p-4 ${className}`}
    >
      <div className="flex items-start gap-3">
        {/* Icon */}
        <div
          className={`w-10 h-10 rounded-playful flex items-center justify-center ${colorClasses[color]}`}
        >
          {icon}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <p className="text-xs text-gray-500 truncate">{label}</p>
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-bold text-gray-900">{value}</span>
            {subValue && (
              <span className="text-sm text-gray-500">{subValue}</span>
            )}
          </div>

          {/* Trend */}
          {trend && (
            <p
              className={`text-xs mt-1 ${
                trend.direction === 'up'
                  ? 'text-green-600'
                  : trend.direction === 'down'
                    ? 'text-amber-600'
                    : 'text-gray-500'
              }`}
            >
              {trend.direction === 'up' && '↑ '}
              {trend.direction === 'down' && '↓ '}
              {trend.label}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
