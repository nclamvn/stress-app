import { NextResponse } from 'next/server';
import type { MissionLevelId } from '@/lib/gamification/levels';

interface MissionHistoryEntry {
  id: string;
  missionId: string;
  missionCode: string;
  missionTitle: string;
  levelId: MissionLevelId;
  durationMin: number;
  completedAt: string;
  rating?: number; // 1-5 stars
  notes?: string;
  tags: string[];
}

// Mock mission history
const MOCK_HISTORY: MissionHistoryEntry[] = [
  {
    id: 'h1',
    missionId: 'm1',
    missionCode: 'SOS_478_BREATHING',
    missionTitle: 'Thở 4-7-8',
    levelId: 'SOS',
    durationMin: 3,
    completedAt: new Date().toISOString(),
    rating: 5,
    tags: ['breathing', 'grounding'],
  },
  {
    id: 'h2',
    missionId: 'm2',
    missionCode: 'EASY_MORNING_GRATITUDE',
    missionTitle: 'Ba Điều Biết Ơn Buổi Sáng',
    levelId: 'EASY',
    durationMin: 5,
    completedAt: new Date(Date.now() - 86400000).toISOString(),
    rating: 4,
    notes: 'Cảm thấy nhẹ nhàng hơn sau khi làm',
    tags: ['gratitude', 'journaling', 'mindfulness'],
  },
  {
    id: 'h3',
    missionId: 'm3',
    missionCode: 'EASY_BODY_SCAN_SHORT',
    missionTitle: 'Body Scan Ngắn',
    levelId: 'EASY',
    durationMin: 7,
    completedAt: new Date(Date.now() - 2 * 86400000).toISOString(),
    tags: ['body', 'mindfulness', 'grounding'],
  },
  {
    id: 'h4',
    missionId: 'm4',
    missionCode: 'MEDIUM_JOURNAL_EMOTION',
    missionTitle: 'Nhật Ký Cảm Xúc',
    levelId: 'MEDIUM',
    durationMin: 10,
    completedAt: new Date(Date.now() - 3 * 86400000).toISOString(),
    rating: 5,
    notes: 'Hiểu rõ hơn về cảm xúc của mình',
    tags: ['journaling', 'self-reflection'],
  },
  {
    id: 'h5',
    missionId: 'm5',
    missionCode: 'SOS_GROUNDING_54321',
    missionTitle: 'Grounding 5-4-3-2-1',
    levelId: 'SOS',
    durationMin: 3,
    completedAt: new Date(Date.now() - 5 * 86400000).toISOString(),
    rating: 4,
    tags: ['grounding', 'anxiety'],
  },
  {
    id: 'h6',
    missionId: 'm6',
    missionCode: 'EASY_DEEP_BREATHING',
    missionTitle: 'Thở Sâu Cơ Bản',
    levelId: 'EASY',
    durationMin: 5,
    completedAt: new Date(Date.now() - 7 * 86400000).toISOString(),
    tags: ['breathing'],
  },
];

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const levelFilter = searchParams.get('level');
    const tagFilter = searchParams.get('tag');
    const limit = parseInt(searchParams.get('limit') || '20');
    const offset = parseInt(searchParams.get('offset') || '0');

    // In production: fetch from database
    // const user = await getAuthenticatedUser();
    // let history = await getMissionHistory(user.id);

    let history = [...MOCK_HISTORY];

    // Apply filters
    if (levelFilter && levelFilter !== 'all') {
      history = history.filter(h => h.levelId === levelFilter);
    }
    if (tagFilter && tagFilter !== 'all') {
      history = history.filter(h => h.tags.includes(tagFilter));
    }

    // Sort by completedAt descending
    history.sort((a, b) =>
      new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime()
    );

    // Pagination
    const total = history.length;
    const paginatedHistory = history.slice(offset, offset + limit);

    // Stats
    const totalMissions = MOCK_HISTORY.length;
    const totalMinutes = MOCK_HISTORY.reduce((sum, h) => sum + h.durationMin, 0);
    const averageRating =
      MOCK_HISTORY.filter(h => h.rating).reduce((sum, h) => sum + (h.rating || 0), 0) /
      MOCK_HISTORY.filter(h => h.rating).length || 0;

    // Group by level
    const byLevel: Record<string, number> = {};
    for (const entry of MOCK_HISTORY) {
      byLevel[entry.levelId] = (byLevel[entry.levelId] || 0) + 1;
    }

    // Top tags
    const tagCounts: Record<string, number> = {};
    for (const entry of MOCK_HISTORY) {
      for (const tag of entry.tags) {
        tagCounts[tag] = (tagCounts[tag] || 0) + 1;
      }
    }
    const topTags = Object.entries(tagCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([tag, count]) => ({ tag, count }));

    return NextResponse.json({
      history: paginatedHistory,
      pagination: {
        total,
        limit,
        offset,
        hasMore: offset + limit < total,
      },
      stats: {
        totalMissions,
        totalMinutes,
        averageRating: Math.round(averageRating * 10) / 10,
        byLevel,
        topTags,
      },
    });
  } catch (error) {
    console.error('Mission history API error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch mission history' },
      { status: 500 }
    );
  }
}
