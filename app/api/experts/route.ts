/**
 * Expert List API Route
 * GET /api/experts - List all active experts with optional filters
 */

import { NextRequest, NextResponse } from 'next/server';
import { filterExperts, getActiveExperts, type ExpertListResponse } from '@/lib/experts';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    const filters = {
      specialty: searchParams.get('specialty') || undefined,
      mode: searchParams.get('mode') || undefined,
      city: searchParams.get('city') || undefined,
    };

    // Filter experts based on query params
    const hasFilters = Object.values(filters).some(v => v);
    const experts = hasFilters ? filterExperts(filters) : getActiveExperts();

    const response: ExpertListResponse = {
      experts,
      total: experts.length,
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error('Expert list API error:', error);
    return NextResponse.json(
      { error: 'Có lỗi xảy ra. Vui lòng thử lại.' },
      { status: 500 }
    );
  }
}
