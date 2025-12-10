'use client';

import { Smile, Meh, Frown, AlertTriangle, type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

interface StressSliderProps {
  value: number;
  onChange: (value: number) => void;
  label?: string;
  showLabels?: boolean;
  className?: string;
}

const STRESS_LEVELS: { value: number; label: string; Icon: LucideIcon; iconColor: string; color: string }[] = [
  { value: 0, label: 'Rất bình tĩnh', Icon: Smile, iconColor: 'text-primary-500', color: 'bg-primary-400' },
  { value: 1, label: 'Bình tĩnh', Icon: Smile, iconColor: 'text-primary-500', color: 'bg-primary-400' },
  { value: 2, label: 'Khá ổn', Icon: Smile, iconColor: 'text-primary-400', color: 'bg-primary-300' },
  { value: 3, label: 'Bình thường', Icon: Meh, iconColor: 'text-primary-300', color: 'bg-primary-200' },
  { value: 4, label: 'Hơi căng', Icon: Meh, iconColor: 'text-yellow-500', color: 'bg-accent-yellow-300' },
  { value: 5, label: 'Căng thẳng', Icon: Meh, iconColor: 'text-yellow-600', color: 'bg-accent-yellow-400' },
  { value: 6, label: 'Khá căng', Icon: Frown, iconColor: 'text-orange-400', color: 'bg-accent-yellow-500' },
  { value: 7, label: 'Rất căng', Icon: Frown, iconColor: 'text-orange-500', color: 'bg-orange-400' },
  { value: 8, label: 'Quá tải', Icon: Frown, iconColor: 'text-orange-600', color: 'bg-orange-500' },
  { value: 9, label: 'Rất quá tải', Icon: AlertTriangle, iconColor: 'text-red-500', color: 'bg-red-400' },
  { value: 10, label: 'Cực kỳ căng', Icon: AlertTriangle, iconColor: 'text-red-600', color: 'bg-red-500' },
];

export function StressSlider({
  value,
  onChange,
  label = 'Mức căng thẳng hiện tại',
  showLabels = true,
  className,
}: StressSliderProps) {
  const currentLevel = STRESS_LEVELS[value] || STRESS_LEVELS[5];

  return (
    <div className={cn('w-full', className)}>
      {/* Label */}
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {label}
      </label>

      {/* Current Value Display */}
      <div className="text-center mb-4">
        <currentLevel.Icon className={cn('w-10 h-10 mx-auto', currentLevel.iconColor)} />
        <p className="text-sm text-gray-600 mt-1">{currentLevel.label}</p>
        <p className="text-2xl font-bold text-gray-900">{value}/10</p>
      </div>

      {/* Slider */}
      <div className="relative">
        <input
          type="range"
          min="0"
          max="10"
          value={value}
          onChange={(e) => onChange(parseInt(e.target.value))}
          className="w-full h-3 bg-gray-200 rounded-full appearance-none cursor-pointer
            [&::-webkit-slider-thumb]:appearance-none
            [&::-webkit-slider-thumb]:w-6
            [&::-webkit-slider-thumb]:h-6
            [&::-webkit-slider-thumb]:rounded-full
            [&::-webkit-slider-thumb]:bg-white
            [&::-webkit-slider-thumb]:border-4
            [&::-webkit-slider-thumb]:border-primary-500
            [&::-webkit-slider-thumb]:shadow-md
            [&::-webkit-slider-thumb]:cursor-pointer
            [&::-webkit-slider-thumb]:transition-transform
            [&::-webkit-slider-thumb]:hover:scale-110"
          style={{
            background: `linear-gradient(to right,
              #34D399 0%,
              #34D399 30%,
              #FACC15 50%,
              #F59E0B 70%,
              #EF4444 100%)`
          }}
        />

        {/* Scale Labels */}
        {showLabels && (
          <div className="flex justify-between mt-2 px-1">
            <span className="text-xs text-gray-400">0</span>
            <span className="text-xs text-gray-400">5</span>
            <span className="text-xs text-gray-400">10</span>
          </div>
        )}
      </div>

      {/* Min/Max Labels */}
      <div className="flex justify-between mt-1 text-xs text-gray-500">
        <span>Rất bình tĩnh</span>
        <span>Cực kỳ căng thẳng</span>
      </div>
    </div>
  );
}
