'use client';

import { AlertCircle, Battery, Moon, MessageCircle, type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

interface QuickAction {
  label: string;
  message: string;
  Icon: LucideIcon;
}

const QUICK_ACTIONS: QuickAction[] = [
  {
    label: 'Mình đang lo lắng',
    message: 'Mình đang cảm thấy lo lắng và không biết phải làm gì.',
    Icon: AlertCircle,
  },
  {
    label: 'Mình rất mệt mỏi',
    message: 'Mình cảm thấy rất mệt mỏi và kiệt sức.',
    Icon: Battery,
  },
  {
    label: 'Mình khó ngủ',
    message: 'Gần đây mình rất khó ngủ, hay thức giấc giữa đêm.',
    Icon: Moon,
  },
  {
    label: 'Mình cần ai đó lắng nghe',
    message: 'Mình chỉ cần ai đó lắng nghe mình thôi.',
    Icon: MessageCircle,
  },
];

interface QuickActionsProps {
  onSelect: (message: string) => void;
  disabled?: boolean;
}

export function QuickActions({ onSelect, disabled }: QuickActionsProps) {
  return (
    <div className="space-y-2">
      <p className="text-xs text-gray-500 text-center">
        Hoặc chọn một câu gợi ý:
      </p>
      <div className="flex flex-wrap justify-center gap-2">
        {QUICK_ACTIONS.map((action) => (
          <button
            key={action.label}
            onClick={() => onSelect(action.message)}
            disabled={disabled}
            className={cn(
              'px-3 py-2 rounded-playful text-sm transition-all',
              'border border-gray-200 bg-white',
              'hover:border-primary-300 hover:bg-primary-50',
              'disabled:opacity-50 disabled:cursor-not-allowed',
              'flex items-center gap-1.5'
            )}
          >
            <action.Icon className="w-4 h-4 text-gray-500" />
            <span className="text-gray-700">{action.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
