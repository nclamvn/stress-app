'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Lock, BarChart3, Smile, Meh, Frown, Heart } from 'lucide-react';
import { Button, SafeBanner, Card } from '@/components/ui';
import { AssessmentCard, SeverityIndicator } from '@/components/assessment';
import { QUICK_STRESS_CHECK } from '@/lib/assessment';
import type { StressSeverity } from '@/lib/db/types';

// Mock data - in production, fetch from API
interface LatestProfile {
  id: string;
  assessedAt: Date;
  severity: StressSeverity;
  severityLabel: string;
  totalScore: number;
  maxScore: number;
}

const MOCK_LATEST_PROFILE: LatestProfile | null = {
  id: 'profile-1',
  assessedAt: new Date('2024-12-05'),
  severity: 'moderate',
  severityLabel: 'Căng thẳng nhẹ',
  totalScore: 10,
  maxScore: 24,
};

export default function AssessmentHomePage() {
  const [latestProfile, setLatestProfile] = useState<LatestProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    const timer = setTimeout(() => {
      setLatestProfile(MOCK_LATEST_PROFILE);
      setIsLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  // Check if profile is old (> 14 days)
  const isProfileOld = latestProfile
    ? (Date.now() - latestProfile.assessedAt.getTime()) > 14 * 24 * 60 * 60 * 1000
    : false;

  // Format date
  const formatDate = (date: Date) => {
    return date.toLocaleDateString('vi-VN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  // Days since last assessment
  const daysSinceAssessment = latestProfile
    ? Math.floor((Date.now() - latestProfile.assessedAt.getTime()) / (24 * 60 * 60 * 1000))
    : null;

  return (
    <div className="space-y-6 animate-in">
      {/* Page Header */}
      <div>
        <h1 className="font-heading text-2xl font-bold text-gray-900">
          Khảo sát & Đánh giá
        </h1>
        <p className="text-gray-500 mt-1">
          Hiểu rõ hơn về trạng thái tinh thần của bạn
        </p>
      </div>

      {/* Disclaimer Banner */}
      <SafeBanner variant="info">
        <p>
          <strong>Lưu ý quan trọng:</strong> Đây không phải công cụ chẩn đoán y khoa.
          Các bài khảo sát chỉ giúp bạn và ứng dụng hiểu rõ hơn trạng thái hiện tại
          để gợi ý nhiệm vụ phù hợp.
        </p>
      </SafeBanner>

      {/* Loading State */}
      {isLoading && (
        <div className="space-y-4">
          <div className="h-40 bg-gray-100 rounded-playful-lg animate-pulse" />
          <div className="h-60 bg-gray-100 rounded-playful-lg animate-pulse" />
        </div>
      )}

      {/* Content */}
      {!isLoading && (
        <>
          {/* Latest Profile Summary */}
          {latestProfile && (
            <Card className="bg-gradient-to-br from-primary-50 to-white">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-gray-900">
                  Kết quả gần nhất của bạn
                </h2>
                <span className="text-sm text-gray-500">
                  {formatDate(latestProfile.assessedAt)}
                </span>
              </div>

              <SeverityIndicator
                severity={latestProfile.severity}
                label={latestProfile.severityLabel}
                score={latestProfile.totalScore}
                maxScore={latestProfile.maxScore}
                size="lg"
                showScore
              />

              <div className="mt-4 flex gap-3">
                <Link href={`/assessment/result/${latestProfile.id}`} className="flex-1">
                  <Button variant="outline" className="w-full">
                    Xem chi tiết
                  </Button>
                </Link>
                <Link href="/missions" className="flex-1">
                  <Button className="w-full">
                    Gợi ý nhiệm vụ
                  </Button>
                </Link>
              </div>
            </Card>
          )}

          {/* Old Profile Reminder */}
          {isProfileOld && (
            <SafeBanner variant="warning">
              <p>
                Đã {daysSinceAssessment} ngày từ lần cuối bạn làm khảo sát.
                Nếu cuộc sống của bạn đã có nhiều thay đổi, có thể cân nhắc cập nhật lại
                để nhận gợi ý nhiệm vụ chính xác hơn.
              </p>
            </SafeBanner>
          )}

          {/* Available Assessments */}
          <section>
            <h2 className="font-heading font-semibold text-lg text-gray-900 mb-4">
              Bài khảo sát có sẵn
            </h2>

            <div className="space-y-4">
              {/* Quick Stress Check - Primary */}
              <AssessmentCard
                code={QUICK_STRESS_CHECK.code}
                title={QUICK_STRESS_CHECK.title}
                shortDescription={QUICK_STRESS_CHECK.shortDescription}
                durationMin={QUICK_STRESS_CHECK.durationMin}
                questionCount={QUICK_STRESS_CHECK.questions.length}
                lastCompletedAt={latestProfile?.assessedAt}
                lastSeverity={latestProfile?.severity}
                lastSeverityLabel={latestProfile?.severityLabel}
                href="/assessment/quick-stress"
                isPrimary
              />

              {/* Placeholder for future assessments */}
              <Card className="border-dashed border-2 border-gray-200 bg-gray-50">
                <div className="text-center py-4">
                  <Lock className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-500 text-sm">
                    Sẽ có thêm các bài khảo sát khác trong tương lai
                  </p>
                  <p className="text-gray-400 text-xs mt-1">
                    GAD-7, PHQ-9, Sleep Quality...
                  </p>
                </div>
              </Card>
            </div>
          </section>

          {/* No Profile - First Time */}
          {!latestProfile && (
            <Card className="bg-primary-50 border-primary-100 text-center">
              <BarChart3 className="w-10 h-10 text-primary-500 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 mb-2">
                Chào mừng bạn!
              </h3>
              <p className="text-gray-600 text-sm mb-4">
                Hãy bắt đầu với một bài khảo sát nhanh để mình hiểu bạn hơn
                và gợi ý những nhiệm vụ phù hợp nhất.
              </p>
              <Link href="/assessment/quick-stress">
                <Button size="lg">
                  Bắt đầu khảo sát
                </Button>
              </Link>
            </Card>
          )}

          {/* Understanding Section */}
          <section className="pt-4">
            <h2 className="font-heading font-semibold text-lg text-gray-900 mb-4">
              Hiểu về các mức độ
            </h2>

            <div className="grid grid-cols-2 gap-3">
              {[
                { severity: 'low' as const, label: 'Ổn định', Icon: Smile, iconColor: 'text-green-500', desc: 'Bạn đang khỏe' },
                { severity: 'moderate' as const, label: 'Căng thẳng nhẹ', Icon: Meh, iconColor: 'text-yellow-500', desc: 'Cần chăm sóc' },
                { severity: 'high' as const, label: 'Căng thẳng cao', Icon: Frown, iconColor: 'text-orange-500', desc: 'Ưu tiên nghỉ ngơi' },
                { severity: 'crisis_risk' as const, label: 'Cần hỗ trợ', Icon: Heart, iconColor: 'text-red-500', desc: 'Tìm kiếm giúp đỡ' },
              ].map((item) => (
                <div
                  key={item.severity}
                  className="p-3 bg-white rounded-playful border border-gray-100 text-center"
                >
                  <item.Icon className={`w-6 h-6 mx-auto mb-1 ${item.iconColor}`} />
                  <div className="font-medium text-sm text-gray-700">{item.label}</div>
                  <div className="text-xs text-gray-500">{item.desc}</div>
                </div>
              ))}
            </div>
          </section>

          {/* Footer Note */}
          <div className="text-center py-4">
            <p className="text-sm text-gray-500 italic flex items-center justify-center gap-1">
              "Hiểu mình là bước đầu tiên của hành trình chăm sóc bản thân."
              <Heart className="w-4 h-4 text-primary-500" />
            </p>
          </div>
        </>
      )}
    </div>
  );
}
