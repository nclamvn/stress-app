/**
 * Quick Stress Check Assessment
 * Khảo sát nhanh mức độ căng thẳng & lo âu (5-7 câu)
 *
 * Lưu ý: Đây là bộ câu hỏi tham khảo, không phải công cụ chẩn đoán y khoa.
 * Các câu hỏi được thiết kế để đánh giá sơ bộ mức độ căng thẳng.
 */

import type { AssessmentDefinition, LikertOption } from './types';

// Standard Likert options for frequency questions
const FREQUENCY_OPTIONS: LikertOption[] = [
  { value: 0, label: 'Hiếm khi', description: 'Hầu như không bao giờ' },
  { value: 1, label: 'Thỉnh thoảng', description: 'Vài lần trong tháng' },
  { value: 2, label: 'Thường xuyên', description: 'Vài lần trong tuần' },
  { value: 3, label: 'Gần như luôn luôn', description: 'Hầu như mỗi ngày' },
];

// Intensity options
const INTENSITY_OPTIONS: LikertOption[] = [
  { value: 0, label: 'Không', description: 'Không gặp vấn đề này' },
  { value: 1, label: 'Nhẹ', description: 'Có nhưng không ảnh hưởng nhiều' },
  { value: 2, label: 'Trung bình', description: 'Ảnh hưởng đến sinh hoạt' },
  { value: 3, label: 'Nghiêm trọng', description: 'Ảnh hưởng rất nhiều' },
];

export const QUICK_STRESS_CHECK: AssessmentDefinition = {
  id: 'quick-stress-check',
  code: 'QUICK_STRESS',
  title: 'Khảo sát nhanh mức độ căng thẳng',
  shortDescription: 'Đánh giá sơ bộ mức độ căng thẳng và lo âu của bạn trong 2 tuần gần đây',
  longDescription: `Bài khảo sát này giúp bạn và ứng dụng hiểu rõ hơn trạng thái tinh thần hiện tại của bạn.

Kết quả sẽ được sử dụng để gợi ý những nhiệm vụ chăm sóc tinh thần phù hợp nhất với bạn.

Không có câu trả lời đúng hay sai. Hãy trả lời theo cảm nhận thật của bạn trong 2 tuần gần nhất.`,
  durationMin: 3,
  disclaimer: `Kết quả này không phải chẩn đoán y khoa, mà là một gợi ý để bạn hiểu thêm về trạng thái của mình hôm nay.

Nếu bạn cảm thấy căng thẳng kéo dài hoặc khó chịu nhiều, hãy cân nhắc tìm đến chuyên gia tâm lý hoặc bác sĩ để được hỗ trợ trực tiếp.`,

  questions: [
    {
      id: 'q1_stress_feeling',
      text: 'Trong 2 tuần qua, bạn cảm thấy căng thẳng, lo lắng hoặc bồn chồn ở mức nào?',
      type: 'likert',
      category: 'stress',
      options: FREQUENCY_OPTIONS,
      weight: 1.5, // Core stress question, weighted higher
    },
    {
      id: 'q2_worry_control',
      text: 'Bạn có khó kiểm soát được những suy nghĩ lo lắng không?',
      type: 'likert',
      category: 'anxiety',
      options: FREQUENCY_OPTIONS,
    },
    {
      id: 'q3_sleep_quality',
      text: 'Bạn có gặp khó khăn khi đi ngủ, hay thức giấc giữa đêm, hoặc ngủ quá nhiều không?',
      type: 'likert',
      category: 'sleep',
      options: FREQUENCY_OPTIONS,
    },
    {
      id: 'q4_concentration',
      text: 'Bạn có khó tập trung vào công việc, học tập hoặc các hoạt động hàng ngày không?',
      type: 'likert',
      category: 'stress',
      options: FREQUENCY_OPTIONS,
    },
    {
      id: 'q5_physical_symptoms',
      text: 'Bạn có gặp các triệu chứng cơ thể như đau đầu, đau vai/cổ, tim đập nhanh, hoặc khó thở không?',
      type: 'likert',
      category: 'stress',
      options: INTENSITY_OPTIONS,
    },
    {
      id: 'q6_daily_impact',
      text: 'Căng thẳng hoặc lo âu ảnh hưởng đến cuộc sống hàng ngày của bạn (công việc, gia đình, xã hội) như thế nào?',
      type: 'likert',
      category: 'general',
      options: INTENSITY_OPTIONS,
      weight: 1.5, // Impact question, weighted higher
    },
    {
      id: 'q7_self_care',
      text: 'Bạn có dành thời gian để chăm sóc bản thân (thư giãn, vận động, sở thích) không?',
      type: 'likert',
      category: 'general',
      options: [
        { value: 3, label: 'Hiếm khi', description: 'Hầu như không bao giờ' },
        { value: 2, label: 'Thỉnh thoảng', description: 'Vài lần trong tháng' },
        { value: 1, label: 'Thường xuyên', description: 'Vài lần trong tuần' },
        { value: 0, label: 'Rất thường xuyên', description: 'Hầu như mỗi ngày' },
      ], // Reverse scored - more self-care = less stress
    },
  ],

  scoringRanges: [
    {
      min: 0,
      max: 6,
      severity: 'low',
      label: 'Ổn định',
      description: 'Bạn đang ở trạng thái tương đối ổn định. Mức căng thẳng của bạn nằm trong ngưỡng bình thường.',
      recommendations: [
        'Tiếp tục duy trì thói quen chăm sóc bản thân',
        'Thử các nhiệm vụ ở mức EASY hoặc MEDIUM để nâng cao sức khỏe tinh thần',
        'Có thể khám phá các nhiệm vụ COMMUNITY để kết nối xã hội',
      ],
    },
    {
      min: 7,
      max: 12,
      severity: 'moderate',
      label: 'Căng thẳng nhẹ',
      description: 'Căng thẳng đang xuất hiện thường xuyên hơn. Đây là thời điểm tốt để bạn chủ động chăm sóc mình.',
      recommendations: [
        'Ưu tiên các nhiệm vụ EASY về hít thở và chánh niệm',
        'Dành thời gian nghỉ ngơi và thư giãn mỗi ngày',
        'Thử viết nhật ký cảm xúc để hiểu bản thân hơn',
        'Cân nhắc chia sẻ với người thân nếu cần hỗ trợ',
      ],
    },
    {
      min: 13,
      max: 18,
      severity: 'high',
      label: 'Căng thẳng cao',
      description: 'Căng thẳng đang ảnh hưởng rõ rệt đến cuộc sống của bạn. Hãy ưu tiên chăm sóc bản thân.',
      recommendations: [
        'Tập trung vào các nhiệm vụ SOS và EASY nhẹ nhàng',
        'Các kỹ thuật thở và grounding sẽ giúp bạn nhiều nhất lúc này',
        'Hạn chế các nhiệm vụ đòi hỏi nỗ lực cao',
        'Cân nhắc chia sẻ với người thân hoặc bạn bè tin tưởng',
        'Nếu căng thẳng kéo dài, hãy cân nhắc nói chuyện với chuyên gia',
      ],
    },
    {
      min: 19,
      max: 100, // Max possible with weights
      severity: 'crisis_risk',
      label: 'Cần hỗ trợ',
      description: 'Bạn đang trải qua mức căng thẳng cao. Ứng dụng sẽ chỉ gợi ý những nhiệm vụ thật nhẹ nhàng, và mình khuyến khích bạn tìm kiếm hỗ trợ.',
      recommendations: [
        'Chỉ làm các nhiệm vụ SOS ngắn gọn khi bạn sẵn sàng',
        'Không cần ép bản thân phải hoàn thành bất cứ điều gì',
        'Hãy liên hệ người thân hoặc bạn bè tin tưởng',
        'Cân nhắc liên hệ chuyên gia tâm lý hoặc bác sĩ',
        'Đường dây hỗ trợ tâm lý: 1800 599 920 (miễn phí, 24/7)',
      ],
    },
  ],
};

/**
 * Calculate total score from answers
 */
export function calculateQuickStressScore(answers: Record<string, number>): number {
  let totalScore = 0;

  for (const question of QUICK_STRESS_CHECK.questions) {
    const answer = answers[question.id];
    if (answer !== undefined) {
      const weight = question.weight || 1;
      totalScore += answer * weight;
    }
  }

  return Math.round(totalScore);
}

/**
 * Get severity from score
 */
export function getSeverityFromScore(score: number): {
  severity: import('@/lib/db/types').StressSeverity;
  label: string;
  description: string;
  recommendations: string[];
} {
  for (const range of QUICK_STRESS_CHECK.scoringRanges) {
    if (score >= range.min && score <= range.max) {
      return {
        severity: range.severity,
        label: range.label,
        description: range.description,
        recommendations: range.recommendations,
      };
    }
  }

  // Default to moderate if somehow out of range
  return QUICK_STRESS_CHECK.scoringRanges[1];
}

/**
 * Get max possible score
 */
export function getMaxPossibleScore(): number {
  return QUICK_STRESS_CHECK.questions.reduce((total, q) => {
    const maxOptionValue = Math.max(...q.options.map(o => o.value));
    const weight = q.weight || 1;
    return total + maxOptionValue * weight;
  }, 0);
}
