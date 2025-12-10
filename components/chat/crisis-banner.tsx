'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Heart, X } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { Button } from '@/components/ui';

interface CrisisBannerProps {
  variant?: 'inline' | 'sticky';
  onDismiss?: () => void;
}

export function CrisisBanner({ variant = 'sticky', onDismiss }: CrisisBannerProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const resources = [
    {
      name: 'Đường dây nóng hỗ trợ tâm lý',
      contact: '1800 599 920',
      description: 'Miễn phí, 24/7, bảo mật',
      href: 'tel:1800599920',
      primary: true,
    },
    {
      name: 'Tổng đài sức khỏe tâm thần',
      contact: '1800 599 913',
      description: 'Tư vấn miễn phí',
      href: 'tel:1800599913',
    },
    {
      name: 'Cấp cứu',
      contact: '115',
      description: 'Khi đang trong nguy hiểm',
      href: 'tel:115',
    },
  ];

  if (variant === 'inline') {
    return (
      <div className="bg-red-50 border border-red-200 rounded-playful p-4 my-3">
        <div className="flex items-start gap-3">
          <Heart className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm text-red-800 font-medium mb-2">
              Nếu bạn đang cảm thấy không an toàn, hãy liên hệ ngay:
            </p>
            <div className="space-y-1">
              {resources.slice(0, 2).map((resource) => (
                <a
                  key={resource.contact}
                  href={resource.href}
                  className="flex items-center gap-2 text-sm text-red-700 hover:text-red-900"
                >
                  <span className="font-medium">{resource.name}:</span>
                  <span className="font-bold">{resource.contact}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={cn(
      'bg-red-50 border-b border-red-200',
      'transition-all duration-300'
    )}>
      <div className="max-w-4xl mx-auto px-4 py-3">
        {/* Collapsed view */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Heart className="w-5 h-5 text-blue-500 flex-shrink-0" />
            <div>
              <p className="text-sm text-red-800 font-medium">
                Bạn không đơn độc. Hỗ trợ luôn sẵn sàng.
              </p>
              <a
                href="tel:1800599920"
                className="text-sm text-red-700 hover:text-red-900 font-bold"
              >
                Gọi ngay: 1800 599 920
              </a>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-sm text-red-600 hover:text-red-800 underline"
            >
              {isExpanded ? 'Thu gọn' : 'Xem thêm'}
            </button>
            {onDismiss && (
              <button
                onClick={onDismiss}
                className="text-red-400 hover:text-red-600 p-1"
                aria-label="Đóng"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Expanded view */}
        {isExpanded && (
          <div className="mt-4 pt-4 border-t border-red-200">
            <p className="text-sm text-red-700 mb-3">
              Các nguồn hỗ trợ sẵn sàng giúp bạn:
            </p>
            <div className="grid gap-3 md:grid-cols-3">
              {resources.map((resource) => (
                <a
                  key={resource.contact}
                  href={resource.href}
                  className={cn(
                    'block p-3 rounded-playful transition-all',
                    resource.primary
                      ? 'bg-red-100 hover:bg-red-200'
                      : 'bg-white hover:bg-red-50 border border-red-100'
                  )}
                >
                  <div className="font-medium text-red-800 text-sm">
                    {resource.name}
                  </div>
                  <div className="font-bold text-red-900 text-lg">
                    {resource.contact}
                  </div>
                  <div className="text-xs text-red-600">
                    {resource.description}
                  </div>
                </a>
              ))}
            </div>

            <div className="mt-4 flex gap-3">
              <Link href="/experts">
                <Button variant="danger" size="sm">
                  Kết nối chuyên gia
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
