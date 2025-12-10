'use client';

import { Suspense, useState, useEffect } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Card, SafeBanner } from '@/components/ui';
import { RequestForm } from '@/components/experts';
import type { Expert } from '@/lib/experts';

function ExpertRequestContent() {
  const searchParams = useSearchParams();
  const expertId = searchParams.get('expertId');

  const [expert, setExpert] = useState<Expert | null>(null);
  const [isLoading, setIsLoading] = useState(!!expertId);

  // Fetch expert details if ID provided
  useEffect(() => {
    if (expertId) {
      const fetchExpert = async () => {
        try {
          const response = await fetch(`/api/experts/${expertId}`);
          const data = await response.json();
          if (response.ok) {
            setExpert(data.expert);
          }
        } catch (error) {
          console.error('Failed to fetch expert:', error);
        } finally {
          setIsLoading(false);
        }
      };
      fetchExpert();
    }
  }, [expertId]);

  return (
    <div className="space-y-6 animate-in max-w-xl mx-auto">
      {/* Back Button */}
      <Link
        href="/experts"
        className="inline-flex items-center text-gray-500 hover:text-gray-700"
      >
        ← Quay lại danh sách
      </Link>

      {/* Page Header */}
      <div>
        <h1 className="font-heading text-2xl font-bold text-gray-900">
          Gửi yêu cầu hỗ trợ
        </h1>
        <p className="text-gray-500 mt-1">
          Điền thông tin để chúng tôi kết nối bạn với chuyên gia
        </p>
      </div>

      {/* Loading */}
      {isLoading && (
        <Card className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-1/2 mb-2" />
          <div className="h-4 bg-gray-200 rounded w-1/3" />
        </Card>
      )}

      {/* Form */}
      {!isLoading && (
        <Card>
          <RequestForm
            expertId={expertId || undefined}
            expertName={expert?.fullName}
          />
        </Card>
      )}

      {/* Emergency reminder */}
      <SafeBanner variant="warning">
        <p className="text-sm">
          <strong>Trong trường hợp khẩn cấp</strong>, vui lòng gọi ngay{' '}
          <a href="tel:1800599920" className="font-bold underline">
            1800 599 920
          </a>{' '}
          (miễn phí, 24/7) hoặc liên hệ người thân.
        </p>
      </SafeBanner>
    </div>
  );
}

export default function ExpertRequestPage() {
  return (
    <Suspense
      fallback={
        <div className="space-y-6 animate-in max-w-xl mx-auto">
          <div className="h-6 bg-gray-200 rounded w-1/4 animate-pulse" />
          <Card className="animate-pulse">
            <div className="h-6 bg-gray-200 rounded w-1/2 mb-2" />
            <div className="h-4 bg-gray-200 rounded w-1/3" />
          </Card>
        </div>
      }
    >
      <ExpertRequestContent />
    </Suspense>
  );
}
