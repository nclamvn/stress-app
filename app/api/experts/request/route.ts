/**
 * Expert Request API Route
 * POST /api/experts/request - Create a new expert request
 */

import { NextRequest, NextResponse } from 'next/server';
import type { CreateExpertRequestPayload, CreateRequestResponse, ExpertRequest } from '@/lib/experts';

// In-memory storage for demo - in production, use Supabase
const requests: ExpertRequest[] = [];

/**
 * Generate unique request ID
 */
function generateRequestId(): string {
  return `req_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json() as CreateExpertRequestPayload;

    // Validate required fields
    if (!body.preferredMode) {
      return NextResponse.json(
        { error: 'Vui lòng chọn hình thức liên hệ mong muốn' },
        { status: 400 }
      );
    }

    // Create new request
    const newRequest: ExpertRequest = {
      id: generateRequestId(),
      userId: body.isAnonymous ? undefined : 'mock-user-id', // In production: get from auth
      expertId: body.expertId,
      preferredMode: body.preferredMode,
      preferredTimeSlot: body.preferredTimeSlot,
      message: body.message,
      allowContact: body.allowContact,
      isAnonymous: body.isAnonymous,
      status: 'new',
      createdAt: new Date(),
    };

    // Save to storage (in production: save to Supabase)
    requests.push(newRequest);

    // Log for demo
    console.log('New expert request created:', {
      id: newRequest.id,
      expertId: newRequest.expertId,
      preferredMode: newRequest.preferredMode,
      isAnonymous: newRequest.isAnonymous,
      status: newRequest.status,
    });

    // Build response message
    let responseMessage = 'Yêu cầu của bạn đã được ghi nhận. ';

    if (body.expertId) {
      responseMessage += 'Chuyên gia/tổ chức sẽ liên hệ với bạn trong thời gian sớm nhất. ';
    } else {
      responseMessage += 'Chúng tôi sẽ xem xét và gợi ý chuyên gia phù hợp với bạn. ';
    }

    if (body.allowContact) {
      responseMessage += 'Bạn sẽ nhận được phản hồi qua thông tin liên hệ đã đăng ký.';
    }

    const response: CreateRequestResponse = {
      requestId: newRequest.id,
      status: newRequest.status,
      message: responseMessage,
    };

    return NextResponse.json(response, { status: 201 });
  } catch (error) {
    console.error('Expert request API error:', error);
    return NextResponse.json(
      { error: 'Có lỗi xảy ra. Vui lòng thử lại.' },
      { status: 500 }
    );
  }
}

/**
 * GET - List requests (for admin, in production would need auth)
 */
export async function GET() {
  return NextResponse.json({
    requests: requests.slice(-10), // Last 10 requests
    total: requests.length,
  });
}
