'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Button, LevelChip, SafeBanner } from '@/components/ui';
import { MissionCard } from '@/components/missions';
import { MISSION_LEVELS, type MissionLevelId, type MissionTagId, MISSION_TAGS } from '@/lib/gamification/levels';

// Mock missions data
const MOCK_MISSIONS: Record<MissionLevelId, Array<{
  code: string;
  title: string;
  shortDescription: string;
  tags: MissionTagId[];
  durationMin: number;
  timesCompleted: number;
  lastCompletedAt: string | null;
}>> = {
  SOS: [
    {
      code: 'SOS_478_BREATHING',
      title: 'Thở 4-7-8',
      shortDescription: 'Kỹ thuật thở giúp bình tĩnh trong vài phút',
      tags: ['breathing', 'grounding'],
      durationMin: 3,
      timesCompleted: 5,
      lastCompletedAt: '2024-12-08',
    },
    {
      code: 'SOS_BOX_BREATHING',
      title: 'Thở Vuông (Box Breathing)',
      shortDescription: 'Kỹ thuật thở đều 4 nhịp giúp cân bằng',
      tags: ['breathing', 'grounding'],
      durationMin: 4,
      timesCompleted: 2,
      lastCompletedAt: '2024-12-07',
    },
    {
      code: 'SOS_54321_GROUNDING',
      title: 'Grounding 5-4-3-2-1',
      shortDescription: 'Kỹ thuật neo mình vào hiện tại qua giác quan',
      tags: ['grounding', 'mindfulness'],
      durationMin: 5,
      timesCompleted: 0,
      lastCompletedAt: null,
    },
    {
      code: 'SOS_COLD_WATER',
      title: 'Nước Lạnh & Diving Reflex',
      shortDescription: 'Kích hoạt phản xạ lặn để làm chậm nhịp tim',
      tags: ['body', 'grounding'],
      durationMin: 2,
      timesCompleted: 1,
      lastCompletedAt: '2024-12-05',
    },
  ],
  EASY: [
    {
      code: 'EASY_MORNING_GRATITUDE',
      title: 'Ba Điều Biết Ơn Buổi Sáng',
      shortDescription: 'Bắt đầu ngày mới bằng lòng biết ơn',
      tags: ['gratitude', 'journaling', 'mindfulness'],
      durationMin: 5,
      timesCompleted: 3,
      lastCompletedAt: '2024-12-09',
    },
    {
      code: 'EASY_MINDFUL_BREATHING',
      title: 'Thở Chánh Niệm 5 Phút',
      shortDescription: 'Dành 5 phút chỉ tập trung vào hơi thở',
      tags: ['breathing', 'mindfulness'],
      durationMin: 5,
      timesCompleted: 8,
      lastCompletedAt: '2024-12-08',
    },
    {
      code: 'EASY_BODY_SCAN_SHORT',
      title: 'Body Scan Ngắn',
      shortDescription: 'Quét qua cơ thể để nhận biết cảm giác',
      tags: ['body', 'mindfulness', 'grounding'],
      durationMin: 7,
      timesCompleted: 2,
      lastCompletedAt: '2024-12-06',
    },
    {
      code: 'EASY_GLASS_WATER',
      title: 'Uống Nước Chánh Niệm',
      shortDescription: 'Thực hành chánh niệm qua việc uống nước',
      tags: ['mindfulness', 'nutrition', 'gratitude'],
      durationMin: 3,
      timesCompleted: 0,
      lastCompletedAt: null,
    },
    {
      code: 'EASY_STRETCH_BREAK',
      title: 'Giãn Cơ 5 Phút',
      shortDescription: 'Những động tác giãn cơ đơn giản tại chỗ',
      tags: ['body', 'grounding'],
      durationMin: 5,
      timesCompleted: 4,
      lastCompletedAt: '2024-12-07',
    },
  ],
  MEDIUM: [
    {
      code: 'MEDIUM_JOURNAL_EMOTIONS',
      title: 'Nhật Ký Cảm Xúc',
      shortDescription: 'Viết ra và khám phá cảm xúc hiện tại',
      tags: ['journaling', 'cognitive', 'self_compassion'],
      durationMin: 20,
      timesCompleted: 1,
      lastCompletedAt: '2024-12-04',
    },
    {
      code: 'MEDIUM_THOUGHT_CHALLENGE',
      title: 'Thách Thức Suy Nghĩ Tiêu Cực',
      shortDescription: 'Học cách nhìn nhận suy nghĩ khách quan hơn',
      tags: ['cognitive', 'journaling', 'self_compassion'],
      durationMin: 15,
      timesCompleted: 0,
      lastCompletedAt: null,
    },
    {
      code: 'MEDIUM_SELF_COMPASSION_LETTER',
      title: 'Viết Thư Cho Bản Thân',
      shortDescription: 'Viết một bức thư từ bi với chính mình',
      tags: ['self_compassion', 'journaling', 'cognitive'],
      durationMin: 20,
      timesCompleted: 0,
      lastCompletedAt: null,
    },
    {
      code: 'MEDIUM_NATURE_WALK',
      title: 'Đi Bộ Trong Thiên Nhiên',
      shortDescription: 'Kết nối với thiên nhiên qua đi bộ chánh niệm',
      tags: ['nature', 'body', 'mindfulness', 'grounding'],
      durationMin: 25,
      timesCompleted: 2,
      lastCompletedAt: '2024-12-03',
    },
  ],
  HARD: [
    {
      code: 'HARD_FORGIVENESS_REFLECTION',
      title: 'Suy Ngẫm Về Tha Thứ',
      shortDescription: 'Bắt đầu hành trình tha thứ cho bản thân hoặc người khác',
      tags: ['meaning', 'self_compassion', 'cognitive', 'journaling'],
      durationMin: 40,
      timesCompleted: 0,
      lastCompletedAt: null,
    },
    {
      code: 'HARD_VALUES_EXPLORATION',
      title: 'Khám Phá Giá Trị Cốt Lõi',
      shortDescription: 'Tìm hiểu những gì thực sự quan trọng với bạn',
      tags: ['meaning', 'cognitive', 'journaling'],
      durationMin: 45,
      timesCompleted: 0,
      lastCompletedAt: null,
    },
  ],
  COMMUNITY: [
    {
      code: 'COMMUNITY_RANDOM_KINDNESS',
      title: 'Hành Động Tử Tế Ngẫu Nhiên',
      shortDescription: 'Làm một điều tốt cho người lạ',
      tags: ['social', 'meaning', 'gratitude'],
      durationMin: 30,
      timesCompleted: 1,
      lastCompletedAt: '2024-12-01',
    },
    {
      code: 'COMMUNITY_RECONNECT_OLD_FRIEND',
      title: 'Kết Nối Lại Với Bạn Cũ',
      shortDescription: 'Liên hệ với một người bạn đã lâu không gặp',
      tags: ['social', 'gratitude'],
      durationMin: 45,
      timesCompleted: 0,
      lastCompletedAt: null,
    },
  ],
};

const DURATION_FILTERS = [
  { label: 'Tất cả', value: 'all' },
  { label: '≤10 phút', value: 'short' },
  { label: '10-20 phút', value: 'medium' },
  { label: '>20 phút', value: 'long' },
];

export default function MissionLevelPage() {
  const params = useParams();
  const levelId = params.levelId as MissionLevelId;

  const [selectedTag, setSelectedTag] = useState<MissionTagId | 'all'>('all');
  const [durationFilter, setDurationFilter] = useState('all');

  // Get level info
  const level = MISSION_LEVELS[levelId];
  if (!level) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Không tìm thấy cấp độ này</p>
        <Link href="/missions">
          <Button className="mt-4">← Quay lại</Button>
        </Link>
      </div>
    );
  }

  // Get missions for this level
  const allMissions = MOCK_MISSIONS[levelId] || [];

  // Get unique tags from missions
  const availableTags = Array.from(new Set(allMissions.flatMap(m => m.tags)));

  // Filter missions
  const filteredMissions = allMissions.filter(mission => {
    // Tag filter
    if (selectedTag !== 'all' && !mission.tags.includes(selectedTag)) {
      return false;
    }

    // Duration filter
    if (durationFilter === 'short' && mission.durationMin > 10) return false;
    if (durationFilter === 'medium' && (mission.durationMin <= 10 || mission.durationMin > 20)) return false;
    if (durationFilter === 'long' && mission.durationMin <= 20) return false;

    return true;
  });

  return (
    <div className="space-y-6 animate-in">
      {/* Back Button */}
      <Link href="/missions" className="inline-flex items-center text-gray-500 hover:text-gray-700">
        ← Quay lại
      </Link>

      {/* Header */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <LevelChip level={levelId} size="md" />
          <span className="text-gray-400">•</span>
          <span className="text-sm text-gray-500">{allMissions.length} nhiệm vụ</span>
        </div>
        <h1 className="font-heading text-2xl font-bold text-gray-900">
          {level.label}
        </h1>
        <p className="text-gray-500 mt-1">
          {level.description}
        </p>
      </div>

      {/* Level-specific Info */}
      <SafeBanner variant="info">
        <p><strong>Thời gian:</strong> {level.duration.min}-{level.duration.max} phút</p>
        <p className="mt-1"><strong>Phù hợp khi:</strong></p>
        <ul className="list-disc list-inside mt-1 text-xs">
          {level.typicalUseCases.slice(0, 3).map((useCase, i) => (
            <li key={i}>{useCase}</li>
          ))}
        </ul>
      </SafeBanner>

      {/* Filters */}
      <div className="space-y-3">
        {/* Tag Filter */}
        <div>
          <label className="text-sm font-medium text-gray-700 mb-2 block">
            Lọc theo loại
          </label>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedTag('all')}
              className={`px-3 py-1.5 rounded-full text-sm transition-colors ${
                selectedTag === 'all'
                  ? 'bg-primary-500 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Tất cả
            </button>
            {availableTags.map(tagId => (
              <button
                key={tagId}
                onClick={() => setSelectedTag(tagId)}
                className={`px-3 py-1.5 rounded-full text-sm transition-colors ${
                  selectedTag === tagId
                    ? 'bg-primary-500 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {MISSION_TAGS[tagId].icon} {MISSION_TAGS[tagId].label}
              </button>
            ))}
          </div>
        </div>

        {/* Duration Filter */}
        <div>
          <label className="text-sm font-medium text-gray-700 mb-2 block">
            Thời gian
          </label>
          <div className="flex flex-wrap gap-2">
            {DURATION_FILTERS.map(filter => (
              <button
                key={filter.value}
                onClick={() => setDurationFilter(filter.value)}
                className={`px-3 py-1.5 rounded-full text-sm transition-colors ${
                  durationFilter === filter.value
                    ? 'bg-primary-500 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Mission List */}
      {filteredMissions.length === 0 ? (
        <div className="text-center py-8 bg-gray-50 rounded-playful-lg">
          <p className="text-gray-500">Không có nhiệm vụ phù hợp với bộ lọc</p>
          <Button
            variant="ghost"
            className="mt-2"
            onClick={() => {
              setSelectedTag('all');
              setDurationFilter('all');
            }}
          >
            Xóa bộ lọc
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredMissions.map(mission => (
            <MissionCard
              key={mission.code}
              code={mission.code}
              title={mission.title}
              shortDescription={mission.shortDescription}
              levelId={levelId}
              tags={mission.tags}
              durationMin={mission.durationMin}
              timesCompleted={mission.timesCompleted}
              lastCompletedAt={mission.lastCompletedAt}
            />
          ))}
        </div>
      )}
    </div>
  );
}
