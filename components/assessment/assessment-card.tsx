'use client';

import Link from 'next/link';
import { cn } from '@/lib/utils/cn';
import { Button } from '@/components/ui/button';
import { SeverityIndicator } from './severity-indicator';
import type { StressSeverity } from '@/lib/db/types';

interface AssessmentCardProps {
  code: string;
  title: string;
  shortDescription: string;
  durationMin: number;
  questionCount: number;
  lastCompletedAt?: Date | string | null;
  lastSeverity?: StressSeverity | null;
  lastSeverityLabel?: string | null;
  href: string;
  isPrimary?: boolean;
}

export function AssessmentCard({
  code,
  title,
  shortDescription,
  durationMin,
  questionCount,
  lastCompletedAt,
  lastSeverity,
  lastSeverityLabel,
  href,
  isPrimary = false,
}: AssessmentCardProps) {
  const hasCompleted = !!lastCompletedAt;

  // Format date
  const formatDate = (date: Date | string) => {
    const d = typeof date === 'string' ? new Date(date) : date;
    return d.toLocaleDateString('vi-VN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <div
      className={cn(
        'rounded-playful-lg border-2 p-5 transition-all',
        isPrimary
          ? 'border-primary-200 bg-primary-50'
          : 'border-gray-200 bg-white hover:border-primary-200 hover:shadow-soft'
      )}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-4 mb-3">
        <div>
          <h3 className="font-semibold text-gray-900">
            {title}
          </h3>
          <div className="flex items-center gap-2 mt-1 text-sm text-gray-500">
            <span>{durationMin} phút</span>
            <span>•</span>
            <span>{questionCount} câu hỏi</span>
          </div>
        </div>

        {isPrimary && (
          <span className="bg-primary-500 text-white text-xs px-2 py-1 rounded-full font-medium">
            Gợi ý
          </span>
        )}
      </div>

      {/* Description */}
      <p className="text-sm text-gray-600 mb-4">
        {shortDescription}
      </p>

      {/* Last result */}
      {hasCompleted && lastSeverity && (
        <div className="mb-4 p-3 bg-white rounded-playful border border-gray-100">
          <div className="text-xs text-gray-500 mb-2">
            Kết quả gần nhất ({formatDate(lastCompletedAt!)})
          </div>
          <SeverityIndicator
            severity={lastSeverity}
            label={lastSeverityLabel || ''}
            size="sm"
          />
        </div>
      )}

      {/* CTA */}
      <Link href={href}>
        <Button
          variant={isPrimary ? 'primary' : 'secondary'}
          className="w-full"
        >
          {hasCompleted ? 'Làm lại khảo sát' : 'Bắt đầu khảo sát'}
        </Button>
      </Link>
    </div>
  );
}
