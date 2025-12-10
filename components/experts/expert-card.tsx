'use client';

import Link from 'next/link';
import { Phone, MapPin } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { Button } from '@/components/ui';
import {
  type Expert,
  SPECIALTY_LABELS,
  MODE_ICONS,
  MODE_LABELS,
} from '@/lib/experts';

interface ExpertCardProps {
  expert: Expert;
  variant?: 'default' | 'compact';
}

export function ExpertCard({ expert, variant = 'default' }: ExpertCardProps) {
  const isHotline = expert.role === 'hotline';
  const isCompact = variant === 'compact';

  // Get initials for avatar
  const initials = expert.fullName
    .split(' ')
    .map(n => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  // Avatar background based on role
  const avatarBg = isHotline
    ? 'bg-red-100 text-red-600'
    : expert.role === 'organization'
      ? 'bg-blue-100 text-blue-600'
      : 'bg-primary-100 text-primary-600';

  return (
    <div
      className={cn(
        'bg-white rounded-playful-lg border-2 transition-all',
        isHotline
          ? 'border-red-200 hover:border-red-300'
          : 'border-gray-200 hover:border-primary-200 hover:shadow-soft'
      )}
    >
      <div className={cn('p-4', isCompact ? 'p-3' : 'p-4')}>
        {/* Header */}
        <div className="flex items-start gap-3">
          {/* Avatar */}
          <div
            className={cn(
              'rounded-full flex items-center justify-center font-semibold flex-shrink-0',
              avatarBg,
              isCompact ? 'w-10 h-10 text-sm' : 'w-12 h-12'
            )}
          >
            {isHotline ? <Phone className="w-5 h-5" /> : initials}
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <h3 className={cn(
              'font-semibold text-gray-900 truncate',
              isCompact ? 'text-sm' : 'text-base'
            )}>
              {expert.fullName}
            </h3>
            <p className="text-sm text-gray-500 truncate">
              {expert.roleLabel}
            </p>
            {expert.organization && (
              <p className="text-xs text-gray-400 truncate">
                {expert.organization}
              </p>
            )}
          </div>

          {/* Hotline badge */}
          {isHotline && (
            <span className="bg-red-100 text-red-700 text-xs px-2 py-1 rounded-full font-medium">
              24/7
            </span>
          )}
        </div>

        {/* Modes */}
        {!isCompact && (
          <div className="flex items-center gap-2 mt-3">
            {expert.modes.map(mode => (
              <span
                key={mode}
                className="inline-flex items-center gap-1 text-xs text-gray-600 bg-gray-100 px-2 py-1 rounded-full"
              >
                {MODE_ICONS[mode]} {MODE_LABELS[mode]}
              </span>
            ))}
            {expert.locationCity && (
              <span className="text-xs text-gray-500 inline-flex items-center gap-0.5">
                <MapPin className="w-3 h-3" /> {expert.locationCity}
              </span>
            )}
          </div>
        )}

        {/* Specialties */}
        {!isCompact && (
          <div className="flex flex-wrap gap-1 mt-3">
            {expert.specialties.slice(0, 4).map(specialty => (
              <span
                key={specialty}
                className="text-xs text-gray-600 bg-gray-50 px-2 py-0.5 rounded"
              >
                {SPECIALTY_LABELS[specialty]}
              </span>
            ))}
            {expert.specialties.length > 4 && (
              <span className="text-xs text-gray-400">
                +{expert.specialties.length - 4}
              </span>
            )}
          </div>
        )}

        {/* Actions */}
        <div className={cn('flex gap-2', isCompact ? 'mt-3' : 'mt-4')}>
          {isHotline && expert.contactPhone ? (
            <a href={`tel:${expert.contactPhone.replace(/\s/g, '')}`} className="flex-1">
              <Button variant="danger" className="w-full" size={isCompact ? 'sm' : 'md'}>
                <Phone className="w-4 h-4 mr-1" /> Gọi ngay: {expert.contactPhone}
              </Button>
            </a>
          ) : (
            <>
              <Link href={`/experts/${expert.id}`} className="flex-1">
                <Button variant="outline" className="w-full" size={isCompact ? 'sm' : 'md'}>
                  Xem chi tiết
                </Button>
              </Link>
              <Link href={`/experts/request?expertId=${expert.id}`}>
                <Button variant="primary" size={isCompact ? 'sm' : 'md'}>
                  Gửi yêu cầu
                </Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
