/**
 * Expert Detail API Route
 * GET /api/experts/[id] - Get expert by ID with related experts
 */

import { NextRequest, NextResponse } from 'next/server';
import { getExpertById, getRelatedExperts, type ExpertDetailResponse } from '@/lib/experts';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const expert = getExpertById(id);

    if (!expert) {
      return NextResponse.json(
        { error: 'Không tìm thấy chuyên gia' },
        { status: 404 }
      );
    }

    const relatedExperts = getRelatedExperts(id, 3);

    const response: ExpertDetailResponse = {
      expert,
      relatedExperts,
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error('Expert detail API error:', error);
    return NextResponse.json(
      { error: 'Có lỗi xảy ra. Vui lòng thử lại.' },
      { status: 500 }
    );
  }
}
