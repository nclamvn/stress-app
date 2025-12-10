'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Search, UserRound, ChevronDown, ChevronRight } from 'lucide-react';
import { Button, SafeBanner, Card } from '@/components/ui';
import { SeverityIndicator, ProgressBar } from '@/components/assessment';
import { QUICK_STRESS_CHECK } from '@/lib/assessment';
import type { StressSeverity } from '@/lib/db/types';

// Mock result data - in production, fetch from API
interface AssessmentResultData {
  id: string;
  assessmentCode: string;
  assessmentTitle: string;
  completedAt: Date;
  totalScore: number;
  maxScore: number;
  severity: StressSeverity;
  severityLabel: string;
  severityDescription: string;
  recommendations: string[];
  breakdown: {
    category: string;
    categoryLabel: string;
    score: number;
    maxScore: number;
  }[];
  answers: {
    questionId: string;
    questionText: string;
    answerLabel: string;
    answerValue: number;
  }[];
}

const MOCK_RESULT: AssessmentResultData = {
  id: 'result-1',
  assessmentCode: 'QUICK_STRESS',
  assessmentTitle: 'Khảo sát nhanh mức độ căng thẳng',
  completedAt: new Date('2024-12-05T14:30:00'),
  totalScore: 10,
  maxScore: 24,
  severity: 'moderate',
  severityLabel: 'Căng thẳng nhẹ',
  severityDescription: 'Căng thẳng đang xuất hiện thường xuyên hơn. Đây là thời điểm tốt để bạn chủ động chăm sóc mình.',
  recommendations: [
    'Ưu tiên các nhiệm vụ EASY về hít thở và chánh niệm',
    'Dành thời gian nghỉ ngơi và thư giãn mỗi ngày',
    'Thử viết nhật ký cảm xúc để hiểu bản thân hơn',
    'Cân nhắc chia sẻ với người thân nếu cần hỗ trợ',
  ],
  breakdown: [
    { category: 'stress', categoryLabel: 'Căng thẳng', score: 4, maxScore: 9 },
    { category: 'anxiety', categoryLabel: 'Lo âu', score: 2, maxScore: 3 },
    { category: 'sleep', categoryLabel: 'Giấc ngủ', score: 2, maxScore: 3 },
    { category: 'general', categoryLabel: 'Tổng quan', score: 2, maxScore: 9 },
  ],
  answers: [
    {
      questionId: 'q1_stress_feeling',
      questionText: 'Trong 2 tuần qua, bạn cảm thấy căng thẳng, lo lắng hoặc bồn chồn ở mức nào?',
      answerLabel: 'Thỉnh thoảng',
      answerValue: 1,
    },
    {
      questionId: 'q2_worry_control',
      questionText: 'Bạn có khó kiểm soát được những suy nghĩ lo lắng không?',
      answerLabel: 'Thường xuyên',
      answerValue: 2,
    },
    {
      questionId: 'q3_sleep_quality',
      questionText: 'Bạn có gặp khó khăn khi đi ngủ, hay thức giấc giữa đêm?',
      answerLabel: 'Thường xuyên',
      answerValue: 2,
    },
    {
      questionId: 'q4_concentration',
      questionText: 'Bạn có khó tập trung vào công việc?',
      answerLabel: 'Thỉnh thoảng',
      answerValue: 1,
    },
    {
      questionId: 'q5_physical_symptoms',
      questionText: 'Bạn có gặp các triệu chứng cơ thể như đau đầu, tim đập nhanh?',
      answerLabel: 'Nhẹ',
      answerValue: 1,
    },
    {
      questionId: 'q6_daily_impact',
      questionText: 'Căng thẳng ảnh hưởng đến cuộc sống hàng ngày như thế nào?',
      answerLabel: 'Nhẹ',
      answerValue: 1,
    },
    {
      questionId: 'q7_self_care',
      questionText: 'Bạn có dành thời gian để chăm sóc bản thân không?',
      answerLabel: 'Thường xuyên',
      answerValue: 1,
    },
  ],
};

export default function AssessmentResultPage() {
  const params = useParams();
  const id = params.id as string;

  const [result, setResult] = useState<AssessmentResultData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showAnswers, setShowAnswers] = useState(false);

  useEffect(() => {
    // Simulate API call
    const timer = setTimeout(() => {
      setResult(MOCK_RESULT);
      setIsLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, [id]);

  // Format date
  const formatDate = (date: Date) => {
    return date.toLocaleDateString('vi-VN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  // Loading state
  if (isLoading) {
    return (
      <div className="space-y-6 animate-in">
        <div className="h-8 w-32 bg-gray-100 rounded animate-pulse" />
        <div className="h-12 bg-gray-100 rounded-playful-lg animate-pulse" />
        <div className="h-40 bg-gray-100 rounded-playful-lg animate-pulse" />
        <div className="h-60 bg-gray-100 rounded-playful-lg animate-pulse" />
      </div>
    );
  }

  // Not found
  if (!result) {
    return (
      <div className="text-center py-12">
        <Search className="w-12 h-12 text-gray-400 mx-auto mb-4" />
        <p className="text-gray-500 mb-4">Không tìm thấy kết quả này</p>
        <Link href="/assessment">
          <Button>← Quay lại</Button>
        </Link>
      </div>
    );
  }

  const isCrisis = result.severity === 'crisis_risk';
  const isHighStress = result.severity === 'high' || isCrisis;

  return (
    <div className="space-y-6 animate-in">
      {/* Back Button */}
      <Link
        href="/assessment"
        className="inline-flex items-center text-gray-500 hover:text-gray-700"
      >
        ← Quay lại
      </Link>

      {/* Header */}
      <div>
        <h1 className="font-heading text-2xl font-bold text-gray-900">
          Kết quả chi tiết
        </h1>
        <p className="text-gray-500 mt-1">
          {result.assessmentTitle}
        </p>
        <p className="text-sm text-gray-400 mt-1">
          Hoàn thành lúc {formatDate(result.completedAt)}
        </p>
      </div>

      {/* Main Severity Card */}
      <SeverityIndicator
        severity={result.severity}
        label={result.severityLabel}
        score={result.totalScore}
        maxScore={result.maxScore}
        size="lg"
        showScore
      />

      {/* Description */}
      <Card>
        <h3 className="font-semibold text-gray-900 mb-2">
          Ý nghĩa kết quả
        </h3>
        <p className="text-gray-600">
          {result.severityDescription}
        </p>
      </Card>

      {/* Crisis Banner */}
      {isCrisis && (
        <SafeBanner variant="danger" title="Bạn không đơn độc">
          <p className="mb-3">
            Nếu bạn có ý nghĩ tự làm đau bản thân hoặc cảm thấy không an toàn,
            hãy liên hệ ngay:
          </p>
          <ul className="space-y-2 text-sm">
            <li>
              <strong>Đường dây nóng tâm lý:</strong>{' '}
              <a href="tel:1800599920" className="underline">1800 599 920</a>{' '}
              (miễn phí, 24/7)
            </li>
            <li>
              <strong>Người thân tin tưởng:</strong> Chia sẻ với ai đó bạn tin tưởng
            </li>
          </ul>
          <div className="mt-4">
            <Link href="/experts">
              <Button variant="danger" size="sm">
                Kết nối chuyên gia
              </Button>
            </Link>
          </div>
        </SafeBanner>
      )}

      {/* Breakdown by Category */}
      <Card>
        <h3 className="font-semibold text-gray-900 mb-4">
          Phân tích theo danh mục
        </h3>
        <div className="space-y-4">
          {result.breakdown.map((item) => (
            <div key={item.category}>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-700">{item.categoryLabel}</span>
                <span className="text-gray-500">
                  {item.score}/{item.maxScore}
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${
                    item.score / item.maxScore > 0.66
                      ? 'bg-orange-400'
                      : item.score / item.maxScore > 0.33
                        ? 'bg-yellow-400'
                        : 'bg-green-400'
                  }`}
                  style={{ width: `${(item.score / item.maxScore) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Recommendations */}
      <Card>
        <h3 className="font-semibold text-gray-900 mb-3">
          Gợi ý cho bạn
        </h3>
        <ul className="space-y-2">
          {result.recommendations.map((rec, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
              <span className="text-primary-500 mt-0.5">•</span>
              <span>{rec}</span>
            </li>
          ))}
        </ul>
      </Card>

      {/* Show/Hide Answers */}
      <div>
        <button
          onClick={() => setShowAnswers(!showAnswers)}
          className="text-sm text-primary-600 hover:text-primary-700 font-medium flex items-center gap-1"
        >
          {showAnswers ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
          {showAnswers ? 'Ẩn câu trả lời' : 'Xem câu trả lời của bạn'}
        </button>

        {showAnswers && (
          <Card className="mt-3 bg-gray-50">
            <h3 className="font-semibold text-gray-900 mb-4">
              Câu trả lời của bạn
            </h3>
            <div className="space-y-4">
              {result.answers.map((answer, i) => (
                <div
                  key={answer.questionId}
                  className="border-b border-gray-200 pb-3 last:border-0 last:pb-0"
                >
                  <p className="text-sm text-gray-600 mb-1">
                    {i + 1}. {answer.questionText}
                  </p>
                  <p className="font-medium text-gray-800">
                    → {answer.answerLabel}
                  </p>
                </div>
              ))}
            </div>
          </Card>
        )}
      </div>

      {/* Expert suggestion for high stress */}
      {isHighStress && !isCrisis && (
        <Card className="bg-blue-50 border-blue-100">
          <div className="flex items-start gap-3">
            <UserRound className="w-8 h-8 text-blue-500 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">
                Cân nhắc nói chuyện với chuyên gia
              </h3>
              <p className="text-sm text-gray-600 mb-3">
                Nếu căng thẳng đang ảnh hưởng nhiều đến cuộc sống, bạn có thể
                cân nhắc trò chuyện trực tiếp với một chuyên gia tâm lý.
              </p>
              <Link href="/experts">
                <Button variant="secondary" size="sm">
                  Xem danh sách chuyên gia
                </Button>
              </Link>
            </div>
          </div>
        </Card>
      )}

      {/* Actions */}
      <div className="space-y-3 pt-4">
        <Link href="/missions">
          <Button className="w-full" size="lg">
            Xem nhiệm vụ phù hợp
          </Button>
        </Link>

        <Link href="/assessment/quick-stress">
          <Button variant="outline" className="w-full">
            Làm lại khảo sát
          </Button>
        </Link>

        {!isCrisis && (
          <Link href="/chat">
            <Button variant="ghost" className="w-full">
              Trò chuyện với AI đồng hành
            </Button>
          </Link>
        )}
      </div>

      {/* Disclaimer */}
      <div className="text-center py-4">
        <p className="text-xs text-gray-400">
          {QUICK_STRESS_CHECK.disclaimer.split('\n')[0]}
        </p>
      </div>
    </div>
  );
}
