'use client';

import { Info, AlertTriangle, AlertCircle, CheckCircle } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import type { ReactNode } from 'react';

interface SafeBannerProps {
  variant?: 'info' | 'warning' | 'danger' | 'success';
  title?: string;
  children: ReactNode;
  icon?: ReactNode;
  className?: string;
}

const VARIANT_CONFIG = {
  info: {
    containerClass: 'bg-accent-blue-50 border-accent-blue-400 text-accent-blue-800',
    IconComponent: Info,
  },
  warning: {
    containerClass: 'bg-accent-yellow-50 border-accent-yellow-400 text-accent-yellow-800',
    IconComponent: AlertTriangle,
  },
  danger: {
    containerClass: 'bg-red-50 border-red-400 text-red-800',
    IconComponent: AlertCircle,
  },
  success: {
    containerClass: 'bg-primary-50 border-primary-400 text-primary-800',
    IconComponent: CheckCircle,
  },
};

export function SafeBanner({
  variant = 'info',
  title,
  children,
  icon,
  className,
}: SafeBannerProps) {
  const config = VARIANT_CONFIG[variant];
  const IconComponent = config.IconComponent;

  return (
    <div
      className={cn(
        'p-4 rounded-playful border-l-4',
        config.containerClass,
        className
      )}
      role="alert"
    >
      <div className="flex gap-3">
        <span className="flex-shrink-0" aria-hidden="true">
          {icon || <IconComponent className="w-5 h-5" />}
        </span>
        <div>
          {title && (
            <h4 className="font-semibold mb-1">{title}</h4>
          )}
          <div className="text-sm">{children}</div>
        </div>
      </div>
    </div>
  );
}
