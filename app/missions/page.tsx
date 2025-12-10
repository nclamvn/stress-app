'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Stethoscope, Phone, BarChart3, Heart, Wind, Flame } from 'lucide-react';
import { Button, SafeBanner, Card } from '@/components/ui';
import { RecommendedMissions, LevelSection } from '@/components/missions';
import { StreakDisplay, NearbyBadges } from '@/components/gamification';
import { MISSION_LEVELS_ORDERED, type MissionLevelId } from '@/lib/gamification/levels';
import type { MissionRecommendation } from '@/lib/engine/mission-recommender';
import type { StressSeverity } from '@/lib/db/types';

// Mock data for demo - in production, this comes from API/DB
const MOCK_RECOMMENDATIONS: MissionRecommendation[] = [
  {
    mission: {
      id: '1',
      code: 'SOS_478_BREATHING',
      title: 'Thở 4-7-8',
      short_description: 'Kỹ thuật thở giúp bình tĩnh trong vài phút',
      detailed_instructions: '',
      level_id: 'SOS',
      tags: ['breathing', 'grounding'],
      estimated_duration_min: 3,
      stress_min: 60,
      stress_max: 100,
      safety_notes: null,
      contraindications: null,
      unlock_condition_type: 'none',
      unlock_condition_payload: {},
      is_active: true,
      created_at: '',
      updated_at: '',
    },
    score: 95,
    reason: 'Bài tập thở giúp làm dịu hệ thần kinh của bạn',
    priority: 'high',
    tags: ['breathing', 'grounding'],
  },
  {
    mission: {
      id: '2',
      code: 'EASY_MORNING_GRATITUDE',
      title: 'Ba Điều Biết Ơn Buổi Sáng',
      short_description: 'Bắt đầu ngày mới bằng lòng biết ơn',
      detailed_instructions: '',
      level_id: 'EASY',
      tags: ['gratitude', 'journaling', 'mindfulness'],
      estimated_duration_min: 5,
      stress_min: 0,
      stress_max: 80,
      safety_notes: null,
      contraindications: null,
      unlock_condition_type: 'none',
      unlock_condition_payload: {},
      is_active: true,
      created_at: '',
      updated_at: '',
    },
    score: 85,
    reason: 'Thời điểm phù hợp để bắt đầu ngày mới với lòng biết ơn',
    priority: 'medium',
    tags: ['gratitude', 'journaling', 'mindfulness'],
  },
  {
    mission: {
      id: '3',
      code: 'EASY_BODY_SCAN_SHORT',
      title: 'Body Scan Ngắn',
      short_description: 'Quét qua cơ thể để nhận biết cảm giác',
      detailed_instructions: '',
      level_id: 'EASY',
      tags: ['body', 'mindfulness', 'grounding'],
      estimated_duration_min: 7,
      stress_min: 0,
      stress_max: 80,
      safety_notes: null,
      contraindications: null,
      unlock_condition_type: 'none',
      unlock_condition_payload: {},
      is_active: true,
      created_at: '',
      updated_at: '',
    },
    score: 80,
    reason: 'Nhiệm vụ nhẹ nhàng phù hợp với trạng thái hiện tại của bạn',
    priority: 'medium',
    tags: ['body', 'mindfulness', 'grounding'],
  },
];

const MOCK_NEARBY_BADGES = [
  {
    id: 'breathing_beginner',
    Icon: Wind,
    label: 'Người Tập Thở',
    description: 'Hoàn thành 3 bài tập hơi thở',
    level: 'bronze' as const,
    encouragement: 'Chỉ còn 1 bài tập thở nữa thôi!',
    progress: { current: 2, target: 3, percentage: 67 },
  },
  {
    id: 'three_day_streak',
    Icon: Flame,
    label: 'Ba Ngày Kiên Trì',
    description: 'Làm nhiệm vụ 3 ngày liên tiếp',
    level: 'bronze' as const,
    encouragement: 'Tiếp tục streak để đạt 3 ngày!',
    progress: { current: 2, target: 3, percentage: 67 },
  },
];

const MOCK_MISSION_COUNTS: Record<MissionLevelId, number> = {
  SOS: 5,
  EASY: 8,
  MEDIUM: 6,
  HARD: 4,
  COMMUNITY: 3,
};

// Mock stress profile data
interface StressProfile {
  id: string;
  severity: StressSeverity;
  assessedAt: Date;
}

const MOCK_STRESS_PROFILE: StressProfile | null = {
  id: 'profile-1',
  severity: 'moderate',
  assessedAt: new Date('2024-12-05'),
};

export default function MissionHubPage() {
  const [stressProfile, setStressProfile] = useState<StressProfile | null>(MOCK_STRESS_PROFILE);
  const [recommendations] = useState<MissionRecommendation[]>(MOCK_RECOMMENDATIONS);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  // Derived states
  const hasStressProfile = !!stressProfile;
  const stressSeverity = stressProfile?.severity || 'moderate';

  // Check if profile is old (> 14 days)
  const isProfileOld = stressProfile
    ? (Date.now() - stressProfile.assessedAt.getTime()) > 14 * 24 * 60 * 60 * 1000
    : false;

  // Days since last assessment
  const daysSinceAssessment = stressProfile
    ? Math.floor((Date.now() - stressProfile.assessedAt.getTime()) / (24 * 60 * 60 * 1000))
    : null;

  // Check if user is in crisis (would come from stress profile)
  const isCrisis = stressSeverity === 'crisis_risk';
  const isHighStress = stressSeverity === 'high' || isCrisis;

  return (
    <div className="space-y-8 animate-in">
      {/* Page Header */}
      <div>
        <h1 className="font-heading text-2xl font-bold text-gray-900">
          Nhiệm vụ hôm nay
        </h1>
        <p className="text-gray-500 mt-1">
          Chọn một nhiệm vụ phù hợp với bạn
        </p>
      </div>

      {/* Crisis Banner */}
      {isCrisis && (
        <SafeBanner variant="danger" title="Bạn đang ở trạng thái căng thẳng cao">
          <p className="mb-2">
            Ứng dụng chỉ hỗ trợ một phần. Hãy cân nhắc liên hệ người thân hoặc chuyên gia.
          </p>
          <div className="flex flex-wrap gap-2 mt-3">
            <Link href="/experts">
              <Button size="sm" variant="danger">
                <Stethoscope className="w-4 h-4 mr-1" /> Kết nối chuyên gia
              </Button>
            </Link>
            <a href="tel:1800599920">
              <Button size="sm" variant="outline">
                <Phone className="w-4 h-4 mr-1" /> Đường dây nóng: 1800 599 920
              </Button>
            </a>
          </div>
        </SafeBanner>
      )}

      {/* No Stress Profile Banner */}
      {!hasStressProfile && (
        <Card className="bg-primary-50 border-primary-100">
          <div className="flex items-start gap-4">
            <BarChart3 className="w-8 h-8 text-primary-500 flex-shrink-0" />
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900 mb-1">
                Để mình hiểu bạn hơn
              </h3>
              <p className="text-sm text-gray-600 mb-3">
                Hãy làm một khảo sát nhanh về mức độ căng thẳng (chỉ 3-5 phút)
                để nhận gợi ý nhiệm vụ phù hợp với bạn hơn.
              </p>
              <Link href="/assessment/quick-stress">
                <Button size="sm">
                  Bắt đầu khảo sát
                </Button>
              </Link>
            </div>
          </div>
        </Card>
      )}

      {/* Old Profile Reminder */}
      {hasStressProfile && isProfileOld && (
        <SafeBanner variant="info">
          <p className="text-sm">
            Đã {daysSinceAssessment} ngày từ lần cuối bạn làm khảo sát.
            Nếu cuộc sống đã có nhiều thay đổi, có thể{' '}
            <Link href="/assessment/quick-stress" className="underline font-medium">
              cập nhật lại
            </Link>
            {' '}để nhận gợi ý chính xác hơn.
          </p>
        </SafeBanner>
      )}

      {/* Streak & Stats */}
      <StreakDisplay
        currentStreak={2}
        isActive={true}
        minutesThisWeek={45}
      />

      {/* Recommended Missions */}
      <RecommendedMissions
        recommendations={recommendations}
        subtitle={
          isHighStress
            ? 'Những nhiệm vụ nhẹ nhàng giúp bạn bình tĩnh hơn'
            : 'Dựa trên trạng thái hiện tại của bạn'
        }
      />

      {/* Explore by Level */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-heading font-semibold text-lg text-gray-900">
            Khám phá theo cấp độ
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {MISSION_LEVELS_ORDERED.map((level) => {
            // Block HARD and COMMUNITY for high stress
            const isLocked = isHighStress && (level.id === 'HARD' || level.id === 'COMMUNITY');
            const lockedReason = isLocked
              ? 'Chưa phù hợp với trạng thái hiện tại'
              : undefined;

            return (
              <LevelSection
                key={level.id}
                levelId={level.id}
                missionCount={MOCK_MISSION_COUNTS[level.id]}
                isLocked={isLocked}
                lockedReason={lockedReason}
              />
            );
          })}
        </div>
      </section>

      {/* Nearby Badges */}
      <NearbyBadges badges={MOCK_NEARBY_BADGES} />

      {/* Expert Connect Block */}
      <div className="bg-gray-50 rounded-playful-lg p-4 text-center">
        <p className="text-sm text-gray-600 mb-2">
          Ứng dụng & các nhiệm vụ chỉ là một phần. Nếu bạn muốn có một người
          đồng hành thật ngoài đời:
        </p>
        <Link href="/experts">
          <Button variant="outline" size="sm">
            <Stethoscope className="w-4 h-4 mr-1" /> Tìm chuyên gia
          </Button>
        </Link>
      </div>

      {/* Encouraging Footer */}
      <div className="text-center py-6">
        <p className="text-sm text-gray-500 italic flex items-center justify-center gap-1">
          "Mỗi bước nhỏ đều đáng quý. Bạn đang làm rất tốt."
          <Heart className="w-4 h-4 text-primary-500" />
        </p>
      </div>
    </div>
  );
}
