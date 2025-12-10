'use client';

import type { LucideIcon } from 'lucide-react';
import { BadgeCard } from './badge-card';
import type { BadgeLevel } from '@/lib/gamification/badges';

interface NearbyBadge {
  id: string;
  icon?: string;
  Icon?: LucideIcon;
  label: string;
  description: string;
  level: BadgeLevel;
  encouragement?: string;
  progress: {
    current: number;
    target: number;
    percentage: number;
  };
}

interface NearbyBadgesProps {
  badges: NearbyBadge[];
  title?: string;
}

export function NearbyBadges({
  badges,
  title = 'Huy hiệu sắp đạt được',
}: NearbyBadgesProps) {
  if (badges.length === 0) return null;

  return (
    <section>
      <h3 className="font-heading font-semibold text-gray-900 mb-3">
        {title}
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {badges.slice(0, 4).map((badge) => (
          <BadgeCard
            key={badge.id}
            icon={badge.icon}
            Icon={badge.Icon}
            label={badge.label}
            description={badge.description}
            level={badge.level}
            isEarned={false}
            progress={badge.progress}
            encouragement={badge.encouragement}
          />
        ))}
      </div>
    </section>
  );
}
