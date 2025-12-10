'use client';

import { Sprout, Heart } from 'lucide-react';
import { MissionCard } from './mission-card';
import type { MissionRecommendation } from '@/lib/engine/mission-recommender';

interface RecommendedMissionsProps {
  recommendations: MissionRecommendation[];
  title?: string;
  subtitle?: string;
}

export function RecommendedMissions({
  recommendations,
  title = 'Nhiệm vụ được gợi ý cho bạn',
  subtitle = 'Dựa trên trạng thái hiện tại của bạn',
}: RecommendedMissionsProps) {
  if (recommendations.length === 0) {
    return (
      <div className="bg-primary-50 rounded-playful-lg p-6 text-center">
        <Sprout className="w-10 h-10 text-primary-500 mx-auto mb-3" />
        <h3 className="font-heading font-semibold text-gray-900 mb-2">
          Hôm nay bạn muốn bắt đầu từ đâu?
        </h3>
        <p className="text-sm text-gray-600 mb-4">
          Thở, vận động nhẹ hay viết nhật ký? Hãy chọn một nhiệm vụ phù hợp với bạn.
        </p>
      </div>
    );
  }

  return (
    <section>
      <div className="mb-4">
        <h2 className="font-heading font-semibold text-lg text-gray-900">
          {title}
        </h2>
        <p className="text-sm text-gray-500">{subtitle}</p>
      </div>

      {/* Encouraging message */}
      <div className="bg-primary-50 rounded-playful p-3 mb-4 text-sm text-primary-700 flex items-center gap-2">
        <Heart className="w-4 h-4 text-primary-500 flex-shrink-0" />
        <span>Bạn không cần làm tất cả. Chỉ một nhiệm vụ nhỏ hôm nay cũng là yêu bản thân rồi.</span>
      </div>

      {/* Mission Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {recommendations.map((rec) => (
          <MissionCard
            key={rec.mission.code}
            code={rec.mission.code}
            title={rec.mission.title}
            shortDescription={rec.mission.short_description}
            levelId={rec.mission.level_id}
            tags={rec.tags}
            durationMin={rec.mission.estimated_duration_min}
            reason={rec.reason}
          />
        ))}
      </div>
    </section>
  );
}
