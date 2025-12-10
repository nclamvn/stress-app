'use client';

import { ThumbsUp, HelpCircle } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

interface HelpfulFeedbackProps {
  value: boolean | null;
  onChange: (value: boolean) => void;
  label?: string;
  className?: string;
}

export function HelpfulFeedback({
  value,
  onChange,
  label = 'Nhiệm vụ này có giúp bạn thấy nhẹ hơn không?',
  className,
}: HelpfulFeedbackProps) {
  return (
    <div className={cn('w-full', className)}>
      <label className="block text-sm font-medium text-gray-700 mb-3">
        {label}
      </label>

      <div className="flex gap-3">
        <button
          type="button"
          onClick={() => onChange(true)}
          className={cn(
            'flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-playful transition-all',
            value === true
              ? 'bg-primary-100 border-2 border-primary-400'
              : 'bg-gray-50 border-2 border-transparent hover:bg-gray-100'
          )}
        >
          <ThumbsUp className={cn('w-5 h-5', value === true ? 'text-primary-600' : 'text-gray-500')} />
          <span className="font-medium text-gray-700">Có, giúp ích</span>
        </button>

        <button
          type="button"
          onClick={() => onChange(false)}
          className={cn(
            'flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-playful transition-all',
            value === false
              ? 'bg-gray-200 border-2 border-gray-400'
              : 'bg-gray-50 border-2 border-transparent hover:bg-gray-100'
          )}
        >
          <HelpCircle className={cn('w-5 h-5', value === false ? 'text-gray-600' : 'text-gray-500')} />
          <span className="font-medium text-gray-700">Chưa thật sự</span>
        </button>
      </div>

      {/* Encouraging message */}
      {value === false && (
        <p className="text-sm text-gray-500 mt-3 text-center">
          Không sao cả. Không phải nhiệm vụ nào cũng phù hợp với mọi lúc.
          Bạn có thể thử nhiệm vụ khác hoặc quay lại lúc khác.
        </p>
      )}
    </div>
  );
}
