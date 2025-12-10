'use client';

interface MotivationalQuoteProps {
  message: string;
  className?: string;
}

export function MotivationalQuote({ message, className = '' }: MotivationalQuoteProps) {
  return (
    <div
      className={`text-center py-6 px-4 bg-gradient-to-r from-primary-50 via-white to-primary-50 rounded-playful-lg ${className}`}
    >
      <p className="text-gray-600 italic">"{message}"</p>
    </div>
  );
}
