/**
 * AI Therapist Chat API Route
 * Pipeline: Pre-safety → Build prompt → Model → Post-safety → Response
 */

import { NextRequest, NextResponse } from 'next/server';
import {
  type ChatRequest,
  type ChatResponse,
  type ChatMessage,
  type ChatContext,
  type SuggestedMission,
  type SafetyFlag,
  analyzeRisk,
  filterDangerousOutput,
  getCrisisResponse,
  getConcernResponse,
  buildSystemPrompt,
  formatChatHistory,
  buildCrisisPrompt,
  extractMissionSuggestionHook,
  removeMissionHooks,
} from '@/lib/chat';

// Mock mission suggestions based on category
const MISSION_SUGGESTIONS: Record<string, SuggestedMission[]> = {
  BREATHING: [
    {
      code: 'SOS_478_BREATHING',
      title: 'Thở 4-7-8',
      shortDescription: 'Kỹ thuật thở giúp bình tĩnh trong vài phút',
      levelId: 'SOS',
      durationMin: 3,
      tags: ['breathing', 'grounding'],
    },
    {
      code: 'SOS_BOX_BREATHING',
      title: 'Thở Vuông (Box Breathing)',
      shortDescription: 'Kỹ thuật thở đều 4 nhịp giúp cân bằng',
      levelId: 'SOS',
      durationMin: 4,
      tags: ['breathing', 'grounding'],
    },
  ],
  GROUNDING: [
    {
      code: 'SOS_54321_GROUNDING',
      title: 'Grounding 5-4-3-2-1',
      shortDescription: 'Kỹ thuật neo mình vào hiện tại qua giác quan',
      levelId: 'SOS',
      durationMin: 5,
      tags: ['grounding', 'mindfulness'],
    },
  ],
  JOURNALING: [
    {
      code: 'EASY_MORNING_GRATITUDE',
      title: 'Ba Điều Biết Ơn',
      shortDescription: 'Viết ra 3 điều bạn biết ơn',
      levelId: 'EASY',
      durationMin: 5,
      tags: ['gratitude', 'journaling'],
    },
    {
      code: 'MEDIUM_JOURNAL_EMOTIONS',
      title: 'Nhật Ký Cảm Xúc',
      shortDescription: 'Viết ra và khám phá cảm xúc hiện tại',
      levelId: 'MEDIUM',
      durationMin: 20,
      tags: ['journaling', 'cognitive'],
    },
  ],
  BODY: [
    {
      code: 'EASY_BODY_SCAN_SHORT',
      title: 'Body Scan Ngắn',
      shortDescription: 'Quét qua cơ thể để nhận biết cảm giác',
      levelId: 'EASY',
      durationMin: 7,
      tags: ['body', 'mindfulness'],
    },
    {
      code: 'EASY_STRETCH_BREAK',
      title: 'Giãn Cơ 5 Phút',
      shortDescription: 'Những động tác giãn cơ đơn giản',
      levelId: 'EASY',
      durationMin: 5,
      tags: ['body', 'grounding'],
    },
  ],
};

/**
 * Generate unique message ID
 */
function generateMessageId(): string {
  return `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Mock AI response - In production, replace with actual OpenAI/Claude API call
 */
async function generateAIResponse(
  systemPrompt: string,
  messages: { role: 'user' | 'assistant'; content: string }[],
  userMessage: string,
  safetyFlag: SafetyFlag
): Promise<string> {
  // In production, this would call OpenAI or Claude API
  // For now, return contextual mock responses

  const lowerMessage = userMessage.toLowerCase();

  // Crisis mode - always return empathetic response
  if (safetyFlag === 'crisis') {
    return `Mình nghe thấy bạn đang trải qua thời điểm rất khó khăn. Cảm ơn bạn đã tin tưởng chia sẻ với mình.

Mình lo lắng cho bạn và muốn nói thật: mình chỉ là AI, không thể hỗ trợ bạn đúng cách trong tình huống này.

**Bạn xứng đáng được giúp đỡ từ người thật.** Hãy liên hệ:
- Đường dây nóng: **1800 599 920** (miễn phí, 24/7)
- Hoặc nói chuyện với người thân mà bạn tin tưởng

Mình vẫn ở đây nếu bạn muốn nói chuyện, nhưng xin bạn hãy tìm kiếm hỗ trợ từ người thật ngay nhé.`;
  }

  // Concern mode - gentle and careful
  if (safetyFlag === 'concern') {
    return `Mình cảm nhận được bạn đang mang trong lòng nhiều điều nặng nề. Cảm ơn bạn đã chia sẻ với mình.

Mình muốn nhắc nhẹ: nếu những cảm xúc này kéo dài hoặc trở nên quá sức chịu đựng, mình khuyến khích bạn nói chuyện với một người thật - có thể là bạn bè, người thân, hoặc chuyên gia tâm lý.

Bây giờ, mình vẫn ở đây lắng nghe bạn. Bạn có muốn kể thêm về điều gì đang làm bạn nặng nhất không?`;
  }

  // Normal responses based on content
  if (lowerMessage.includes('căng thẳng') || lowerMessage.includes('stress')) {
    return `Mình hiểu, căng thẳng có thể rất mệt mỏi. Cảm giác này là bình thường khi cuộc sống có nhiều áp lực.

Bạn có muốn chia sẻ thêm về điều gì đang gây ra căng thẳng cho bạn không? Hoặc nếu bạn muốn, mình có thể gợi ý một bài tập thở ngắn để giúp cơ thể bớt căng một chút.

<<SUGGEST_MISSION:BREATHING>>`;
  }

  if (lowerMessage.includes('lo lắng') || lowerMessage.includes('lo âu')) {
    return `Mình nghe thấy bạn đang lo lắng. Cảm giác lo âu đôi khi như một vòng xoáy khó thoát ra, đúng không?

Nhiều người cũng trải qua cảm giác này. Bạn không đơn độc đâu.

Nếu bạn muốn, có một kỹ thuật đơn giản gọi là "Grounding 5-4-3-2-1" có thể giúp bạn neo mình vào hiện tại khi lo âu tràn ngập. Bạn có muốn thử không?

<<SUGGEST_MISSION:GROUNDING>>`;
  }

  if (lowerMessage.includes('buồn') || lowerMessage.includes('tệ')) {
    return `Mình cảm nhận được sự buồn bã trong lời bạn. Cảm xúc này là thật và quan trọng.

Đôi khi, chỉ cần được lắng nghe cũng đã là một điều ý nghĩa. Mình ở đây với bạn.

Bạn có muốn chia sẻ thêm về điều gì đang làm bạn buồn không? Hoặc nếu bạn chưa sẵn sàng nói, mình vẫn ở đây.`;
  }

  if (lowerMessage.includes('mệt') || lowerMessage.includes('kiệt sức')) {
    return `Mình hiểu cảm giác mệt mỏi, kiệt sức đó. Khi cơ thể và tâm trí đều cần nghỉ ngơi, mọi thứ đều trở nên nặng nề hơn.

Bạn đã cho phép mình nghỉ ngơi gần đây chưa? Đôi khi một giấc ngủ ngắn, một ly nước, hay chỉ vài phút ngồi yên cũng có thể giúp một chút.

Nếu bạn muốn, mình có thể gợi ý một bài scan cơ thể ngắn để giúp bạn thư giãn?

<<SUGGEST_MISSION:BODY>>`;
  }

  if (lowerMessage.includes('ngủ') || lowerMessage.includes('insomnia')) {
    return `Khó ngủ thật sự ảnh hưởng nhiều đến cuộc sống, mình hiểu.

Có một số thói quen nhỏ có thể giúp cải thiện giấc ngủ, như thở sâu trước khi ngủ, tránh màn hình 30 phút trước giờ đi ngủ, hoặc viết ra những lo lắng để "bỏ chúng xuống" trước khi ngủ.

Bạn có muốn thử bài tập thở 4-7-8 không? Nhiều người thấy nó giúp dễ ngủ hơn.

<<SUGGEST_MISSION:BREATHING>>`;
  }

  // Default empathetic response
  return `Cảm ơn bạn đã chia sẻ với mình. Mình đang lắng nghe bạn.

Bạn có muốn kể thêm về những gì đang diễn ra không? Mình ở đây để nghe bạn, không vội vàng gì cả.`;
}

/**
 * Main POST handler
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json() as ChatRequest;
    const { message, history, context: userContext } = body;

    // Default context
    const context: ChatContext = {
      stressSeverity: userContext?.stressSeverity || 'moderate',
      hasCompletedAssessment: userContext?.hasCompletedAssessment ?? false,
      recentMissions: userContext?.recentMissions || [],
      currentStreak: userContext?.currentStreak || 0,
    };

    // STEP 1: Pre-safety check
    const safetyFlag = analyzeRisk(message, history);
    const shouldShowCrisisBanner = safetyFlag === 'crisis';

    // STEP 2: Build system prompt
    const systemPrompt = safetyFlag === 'crisis'
      ? buildCrisisPrompt()
      : buildSystemPrompt(context, safetyFlag);

    // STEP 3: Format history (limit to recent messages)
    const formattedHistory = formatChatHistory(history, 8);

    // STEP 4: Generate AI response
    let aiResponse = await generateAIResponse(
      systemPrompt,
      formattedHistory,
      message,
      safetyFlag
    );

    // STEP 5: Post-safety check
    const filterResult = filterDangerousOutput(aiResponse);
    if (filterResult.wasFiltered) {
      console.warn('Dangerous output filtered:', filterResult.reason);
      aiResponse = filterResult.filtered;
    }

    // STEP 6: Extract mission suggestions
    let suggestedMissions: SuggestedMission[] | undefined;
    const missionHook = extractMissionSuggestionHook(aiResponse);

    if (missionHook && MISSION_SUGGESTIONS[missionHook]) {
      suggestedMissions = MISSION_SUGGESTIONS[missionHook].slice(0, 2);
      aiResponse = removeMissionHooks(aiResponse);
    }

    // Build response message
    const responseMessage: ChatMessage = {
      id: generateMessageId(),
      role: 'assistant',
      content: aiResponse,
      timestamp: new Date(),
      metadata: {
        safetyFlag,
        suggestedMissions,
      },
    };

    // Prepare response
    const response: ChatResponse = {
      message: responseMessage,
      suggestedMissions,
      safetyFlag,
      shouldShowCrisisBanner,
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error('Chat API error:', error);
    return NextResponse.json(
      { error: 'Có lỗi xảy ra. Vui lòng thử lại.' },
      { status: 500 }
    );
  }
}

/**
 * GET handler - Return starter message
 */
export async function GET() {
  const { getStarterMessage } = await import('@/lib/chat');

  const starterMessage: ChatMessage = {
    id: generateMessageId(),
    role: 'assistant',
    content: getStarterMessage(),
    timestamp: new Date(),
  };

  return NextResponse.json({ message: starterMessage });
}
