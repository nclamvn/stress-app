'use client';

import { cn } from '@/lib/utils/cn';
import type { AssessmentQuestion, LikertOption } from '@/lib/assessment/types';

interface QuestionCardProps {
  question: AssessmentQuestion;
  questionNumber: number;
  totalQuestions: number;
  selectedValue?: number;
  onSelect: (value: number) => void;
}

export function QuestionCard({
  question,
  questionNumber,
  totalQuestions,
  selectedValue,
  onSelect,
}: QuestionCardProps) {
  return (
    <div className="bg-white rounded-playful-lg shadow-soft p-6 space-y-6">
      {/* Question Number */}
      <div className="flex items-center gap-2 text-sm text-gray-500">
        <span className="bg-primary-100 text-primary-600 px-2 py-0.5 rounded-full font-medium">
          {questionNumber}/{totalQuestions}
        </span>
        {question.category && (
          <span className="text-gray-400">
            {question.category === 'stress' && 'Căng thẳng'}
            {question.category === 'anxiety' && 'Lo âu'}
            {question.category === 'sleep' && 'Giấc ngủ'}
            {question.category === 'mood' && 'Tâm trạng'}
            {question.category === 'general' && 'Tổng quan'}
          </span>
        )}
      </div>

      {/* Question Text */}
      <h2 className="text-lg font-medium text-gray-900 leading-relaxed">
        {question.text}
      </h2>

      {/* Options */}
      <div className="space-y-3">
        {question.options.map((option: LikertOption) => (
          <button
            key={option.value}
            onClick={() => onSelect(option.value)}
            className={cn(
              'w-full p-4 rounded-playful border-2 text-left transition-all',
              'hover:border-primary-300 hover:bg-primary-50',
              'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2',
              selectedValue === option.value
                ? 'border-primary-500 bg-primary-50'
                : 'border-gray-200 bg-white'
            )}
            role="radio"
            aria-checked={selectedValue === option.value}
          >
            <div className="flex items-center gap-3">
              {/* Radio indicator */}
              <div
                className={cn(
                  'w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0',
                  selectedValue === option.value
                    ? 'border-primary-500 bg-primary-500'
                    : 'border-gray-300'
                )}
              >
                {selectedValue === option.value && (
                  <div className="w-2 h-2 rounded-full bg-white" />
                )}
              </div>

              {/* Option content */}
              <div>
                <div className={cn(
                  'font-medium',
                  selectedValue === option.value ? 'text-primary-700' : 'text-gray-700'
                )}>
                  {option.label}
                </div>
                {option.description && (
                  <div className="text-sm text-gray-500 mt-0.5">
                    {option.description}
                  </div>
                )}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
