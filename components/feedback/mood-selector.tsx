'use client';

import { Frown, Meh, Smile, SmilePlus, type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

interface MoodSelectorProps {
  value: number | null;
  onChange: (value: number) => void;
  label?: string;
  className?: string;
}

const MOODS: { value: number; Icon: LucideIcon; label: string; color: string }[] = [
  { value: 1, Icon: Frown, label: 'Rất tệ', color: 'text-red-500' },
  { value: 2, Icon: Frown, label: 'Không tốt', color: 'text-orange-500' },
  { value: 3, Icon: Meh, label: 'Bình thường', color: 'text-yellow-500' },
  { value: 4, Icon: Smile, label: 'Khá tốt', color: 'text-primary-400' },
  { value: 5, Icon: SmilePlus, label: 'Rất tốt', color: 'text-primary-500' },
];

export function MoodSelector({
  value,
  onChange,
  label = 'Cảm xúc hiện tại của bạn',
  className,
}: MoodSelectorProps) {
  return (
    <div className={cn('w-full', className)}>
      <label className="block text-sm font-medium text-gray-700 mb-3">
        {label}
      </label>

      <div className="flex justify-between gap-2">
        {MOODS.map((mood) => (
          <button
            key={mood.value}
            type="button"
            onClick={() => onChange(mood.value)}
            className={cn(
              'flex flex-col items-center gap-1 p-3 rounded-playful transition-all flex-1',
              value === mood.value
                ? 'bg-primary-100 border-2 border-primary-400 scale-105'
                : 'bg-gray-50 border-2 border-transparent hover:bg-gray-100'
            )}
          >
            <mood.Icon className={cn('w-7 h-7 md:w-8 md:h-8', mood.color)} />
            <span className="text-xs text-gray-600 hidden md:block">{mood.label}</span>
          </button>
        ))}
      </div>

      {/* Current selection label on mobile */}
      {value && (
        <p className="text-center text-sm text-gray-600 mt-2 md:hidden">
          {MOODS.find(m => m.value === value)?.label}
        </p>
      )}
    </div>
  );
}
