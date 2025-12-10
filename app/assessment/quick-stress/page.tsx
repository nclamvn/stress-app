'use client';

import { useState, useCallback } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ClipboardList, Loader2 } from 'lucide-react';
import { Button, SafeBanner, Card } from '@/components/ui';
import { QuestionCard, ProgressBar, SeverityIndicator } from '@/components/assessment';
import {
  QUICK_STRESS_CHECK,
  calculateQuickStressScore,
  getSeverityFromScore,
  getMaxPossibleScore,
} from '@/lib/assessment';

type AssessmentStep = 'intro' | 'questions' | 'processing' | 'result';

export default function QuickStressAssessmentPage() {
  const router = useRouter();

  // State
  const [step, setStep] = useState<AssessmentStep>('intro');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<{
    score: number;
    maxScore: number;
    severity: string;
    label: string;
    description: string;
    recommendations: string[];
  } | null>(null);

  const questions = QUICK_STRESS_CHECK.questions;
  const currentQuestion = questions[currentQuestionIndex];
  const answeredCount = Object.keys(answers).length;

  // Handle answer selection
  const handleAnswer = useCallback((value: number) => {
    const newAnswers = {
      ...answers,
      [currentQuestion.id]: value,
    };
    setAnswers(newAnswers);

    // Auto advance after short delay
    setTimeout(() => {
      if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
      } else {
        // All questions answered - calculate result
        setStep('processing');

        // Simulate processing delay
        setTimeout(() => {
          const score = calculateQuickStressScore(newAnswers);
          const severityResult = getSeverityFromScore(score);
          const maxScore = getMaxPossibleScore();

          setResult({
            score,
            maxScore: Math.round(maxScore),
            severity: severityResult.severity,
            label: severityResult.label,
            description: severityResult.description,
            recommendations: severityResult.recommendations,
          });

          setStep('result');

          // In production: save to database here
          console.log('Assessment completed:', {
            assessmentCode: QUICK_STRESS_CHECK.code,
            answers: newAnswers,
            score,
            severity: severityResult.severity,
          });
        }, 1500);
      }
    }, 300);
  }, [answers, currentQuestion, currentQuestionIndex, questions.length]);

  // Go to previous question
  const handlePrevious = useCallback(() => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  }, [currentQuestionIndex]);

  // Start assessment
  const handleStart = useCallback(() => {
    setStep('questions');
  }, []);

  // View full result
  const handleViewResult = useCallback(() => {
    // In production: navigate to saved result
    router.push('/assessment/result/latest');
  }, [router]);

  // STEP: Intro
  if (step === 'intro') {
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
          <h1 className="font-heading text-2xl font-bold text-gray-900 mb-2">
            {QUICK_STRESS_CHECK.title}
          </h1>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <span>{QUICK_STRESS_CHECK.durationMin} phút</span>
            <span>•</span>
            <span>{QUICK_STRESS_CHECK.questions.length} câu hỏi</span>
          </div>
        </div>

        {/* Description Card */}
        <Card className="bg-primary-50 border-primary-100">
          <ClipboardList className="w-10 h-10 text-primary-500 mx-auto mb-3" />
          <p className="text-gray-700 whitespace-pre-line">
            {QUICK_STRESS_CHECK.longDescription}
          </p>
        </Card>

        {/* Disclaimer */}
        <SafeBanner variant="info">
          <p className="text-sm">
            {QUICK_STRESS_CHECK.disclaimer}
          </p>
        </SafeBanner>

        {/* Start Button */}
        <div className="pt-4">
          <Button
            onClick={handleStart}
            className="w-full"
            size="lg"
          >
            Bắt đầu khảo sát
          </Button>
          <p className="text-center text-sm text-gray-500 mt-2">
            Bạn có thể dừng bất cứ lúc nào
          </p>
        </div>
      </div>
    );
  }

  // STEP: Questions
  if (step === 'questions') {
    return (
      <div className="space-y-6 animate-in">
        {/* Progress */}
        <ProgressBar
          current={answeredCount}
          total={questions.length}
        />

        {/* Question Card */}
        <QuestionCard
          question={currentQuestion}
          questionNumber={currentQuestionIndex + 1}
          totalQuestions={questions.length}
          selectedValue={answers[currentQuestion.id]}
          onSelect={handleAnswer}
        />

        {/* Navigation */}
        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentQuestionIndex === 0}
            className="flex-1"
          >
            ← Câu trước
          </Button>

          <Link href="/assessment" className="flex-1">
            <Button variant="ghost" className="w-full">
              Dừng lại
            </Button>
          </Link>
        </div>

        {/* Encouragement */}
        <p className="text-center text-sm text-gray-500 italic">
          {currentQuestionIndex < questions.length / 2
            ? 'Không có câu trả lời đúng hay sai'
            : currentQuestionIndex < questions.length - 1
              ? 'Sắp xong rồi!'
              : 'Câu cuối cùng!'}
        </p>
      </div>
    );
  }

  // STEP: Processing
  if (step === 'processing') {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] animate-in">
        <Loader2 className="w-12 h-12 text-primary-500 mb-4 animate-spin" />
        <h2 className="font-heading text-xl font-semibold text-gray-900 mb-2">
          Đang phân tích...
        </h2>
        <p className="text-gray-500 text-center">
          Mình đang xem xét câu trả lời của bạn
        </p>
      </div>
    );
  }

  // STEP: Result Summary
  if (step === 'result' && result) {
    const isCrisis = result.severity === 'crisis_risk';

    return (
      <div className="space-y-6 animate-in">
        {/* Header */}
        <div className="text-center">
          <h1 className="font-heading text-2xl font-bold text-gray-900 mb-2">
            Kết quả khảo sát
          </h1>
          <p className="text-gray-500">
            Dựa trên câu trả lời của bạn
          </p>
        </div>

        {/* Severity Card */}
        <SeverityIndicator
          severity={result.severity as any}
          label={result.label}
          score={result.score}
          maxScore={result.maxScore}
          size="lg"
          showScore
        />

        {/* Description */}
        <Card>
          <p className="text-gray-700">
            {result.description}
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
          </SafeBanner>
        )}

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

        {/* Actions */}
        <div className="space-y-3 pt-4">
          <Link href="/missions">
            <Button className="w-full" size="lg">
              Xem nhiệm vụ phù hợp
            </Button>
          </Link>

          <Button
            variant="outline"
            onClick={handleViewResult}
            className="w-full"
          >
            Xem chi tiết kết quả
          </Button>

          <Link href="/assessment">
            <Button variant="ghost" className="w-full">
              Quay lại trang khảo sát
            </Button>
          </Link>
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

  return null;
}
