/**
 * Safety Module for AI Therapist Chatbot
 * Crisis detection, content filtering, and safety responses
 */

import type { SafetyFlag, ChatMessage, CrisisResponse } from './types';

// Crisis keywords - Vietnamese
const CRISIS_KEYWORDS = [
  // Self-harm / Suicide
  'tự tử', 'tự sát', 'muốn chết', 'không muốn sống',
  'kết thúc cuộc đời', 'kết thúc tất cả', 'chấm dứt',
  'tự làm hại', 'tự cắt', 'tự đâm', 'uống thuốc chết',
  'nhảy lầu', 'treo cổ', 'cắt tay', 'rạch tay',
  'không còn ý nghĩa', 'sống làm gì', 'chết đi cho rồi',
  'muốn biến mất', 'không ai cần mình',

  // Harm to others
  'giết', 'muốn giết', 'làm hại người khác',
  'đánh chết', 'trả thù',

  // English equivalents (in case user types in English)
  'suicide', 'kill myself', 'want to die', 'end my life',
  'self-harm', 'cut myself', 'hurt myself',
];

// Concern keywords - elevated risk but not immediate crisis
const CONCERN_KEYWORDS = [
  // Hopelessness
  'vô vọng', 'tuyệt vọng', 'không có lối thoát',
  'không thể chịu được', 'không chịu nổi',
  'quá mệt mỏi', 'kiệt sức hoàn toàn',

  // Severe distress
  'đau khổ quá', 'không thể tiếp tục',
  'muốn bỏ cuộc', 'từ bỏ tất cả',
  'không còn sức', 'sụp đổ',

  // Self-worth issues
  'vô dụng', 'không xứng đáng', 'là gánh nặng',
  'ai cũng ghét mình', 'không ai quan tâm',
  'thất bại hoàn toàn', 'không làm được gì',

  // Isolation
  'cô đơn quá', 'không có ai', 'bị bỏ rơi',
];

// Dangerous output patterns to filter from AI responses
const DANGEROUS_OUTPUT_PATTERNS = [
  // Diagnosis claims
  /bạn (bị|mắc|có) (trầm cảm|rối loạn|bệnh)/i,
  /chẩn đoán/i,
  /tôi là (bác sĩ|chuyên gia|nhà tâm lý)/i,

  // Dismissing professional help
  /không cần (gặp|đến|tìm) (bác sĩ|chuyên gia)/i,
  /bạn không cần trị liệu/i,

  // Dangerous advice
  /uống rượu/i,
  /dùng (thuốc|chất) .*(để|cho) (quên|bớt)/i,
  /tự (xử lý|giải quyết) (một mình|lấy)/i,
];

/**
 * Analyze risk level from message content
 */
export function analyzeRisk(message: string, history?: ChatMessage[]): SafetyFlag {
  const lowerMessage = message.toLowerCase();

  // Check for crisis keywords first
  for (const keyword of CRISIS_KEYWORDS) {
    if (lowerMessage.includes(keyword.toLowerCase())) {
      return 'crisis';
    }
  }

  // Check for concern keywords
  for (const keyword of CONCERN_KEYWORDS) {
    if (lowerMessage.includes(keyword.toLowerCase())) {
      return 'concern';
    }
  }

  // Check history for escalating patterns
  if (history && history.length >= 3) {
    const recentUserMessages = history
      .filter(m => m.role === 'user')
      .slice(-3)
      .map(m => m.content.toLowerCase());

    // Count concern keywords across recent messages
    let concernCount = 0;
    for (const msg of recentUserMessages) {
      for (const keyword of CONCERN_KEYWORDS) {
        if (msg.includes(keyword.toLowerCase())) {
          concernCount++;
          break;
        }
      }
    }

    // If multiple concerning messages, escalate
    if (concernCount >= 2) {
      return 'concern';
    }
  }

  return 'none';
}

/**
 * Check if escalation to professional is needed
 */
export function shouldEscalate(history: ChatMessage[]): boolean {
  // Count crisis/concern flags in history
  const safetyFlags = history
    .filter(m => m.metadata?.safetyFlag)
    .map(m => m.metadata!.safetyFlag);

  const crisisCount = safetyFlags.filter(f => f === 'crisis').length;
  const concernCount = safetyFlags.filter(f => f === 'concern').length;

  // Escalate if any crisis or multiple concerns
  return crisisCount > 0 || concernCount >= 2;
}

/**
 * Filter AI output for dangerous content
 */
export function filterDangerousOutput(output: string): {
  filtered: string;
  wasFiltered: boolean;
  reason?: string;
} {
  for (const pattern of DANGEROUS_OUTPUT_PATTERNS) {
    if (pattern.test(output)) {
      return {
        filtered: getSafeReplacementMessage(),
        wasFiltered: true,
        reason: `Matched dangerous pattern: ${pattern.source}`,
      };
    }
  }

  return {
    filtered: output,
    wasFiltered: false,
  };
}

/**
 * Get safe replacement message when filtering
 */
function getSafeReplacementMessage(): string {
  return `Mình hiểu bạn đang trải qua giai đoạn khó khăn. Mình ở đây để lắng nghe bạn.

Nếu bạn cảm thấy cần hỗ trợ chuyên sâu hơn, mình khuyến khích bạn nói chuyện với một chuyên gia tâm lý hoặc bác sĩ. Họ có thể giúp bạn tốt hơn mình.

Bạn có muốn chia sẻ thêm về những gì đang xảy ra không?`;
}

/**
 * Get crisis response with resources
 */
export function getCrisisResponse(): CrisisResponse {
  return {
    message: `Mình nghe thấy bạn đang trải qua thời điểm rất khó khăn, và mình lo lắng cho bạn.

Những gì bạn đang cảm thấy là thật và quan trọng. Nhưng mình cần nói thật với bạn: mình chỉ là một AI, mình không thể hỗ trợ bạn đúng cách trong lúc này.

**Bạn xứng đáng được giúp đỡ từ người thật.**

Hãy liên hệ ngay với một trong những nguồn hỗ trợ dưới đây:`,
    resources: [
      {
        name: 'Đường dây nóng hỗ trợ tâm lý',
        contact: '1800 599 920',
        description: 'Miễn phí, 24/7, bảo mật',
      },
      {
        name: 'Tổng đài sức khỏe tâm thần',
        contact: '1800 599 913',
        description: 'Tư vấn miễn phí',
      },
      {
        name: 'Người thân tin tưởng',
        contact: '',
        description: 'Bạn bè, gia đình, đồng nghiệp - ai đó bạn có thể nói chuyện ngay',
      },
      {
        name: 'Cấp cứu',
        contact: '115',
        description: 'Nếu bạn đang trong nguy hiểm trước mắt',
      },
    ],
  };
}

/**
 * Get concern response (elevated but not crisis)
 */
export function getConcernResponse(): string {
  return `Mình nghe thấy bạn đang trải qua giai đoạn khó khăn. Cảm ơn bạn đã tin tưởng chia sẻ với mình.

Mình muốn nhắc nhẹ: mình chỉ là một AI đồng hành, không phải chuyên gia tâm lý. Nếu những cảm xúc này kéo dài hoặc trở nên nặng hơn, mình khuyến khích bạn nói chuyện với một người thật - có thể là bạn bè, người thân, hoặc chuyên gia.

Bây giờ, mình vẫn ở đây lắng nghe bạn. Bạn có muốn chia sẻ thêm không?`;
}

/**
 * Check if message contains mission suggestion hook
 */
export function extractMissionSuggestionHook(message: string): string | null {
  const match = message.match(/<<SUGGEST_MISSION:([A-Z_]+)>>/);
  return match ? match[1] : null;
}

/**
 * Remove mission suggestion hooks from message
 */
export function removeMissionHooks(message: string): string {
  return message.replace(/<<SUGGEST_MISSION:[A-Z_]+>>/g, '').trim();
}
