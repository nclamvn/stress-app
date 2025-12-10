'use client';

import { useEffect, useState } from 'react';
import { PartyPopper, Trophy, Heart } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { Button } from '@/components/ui/button';
import type { BadgeLevel } from '@/lib/gamification/badges';

interface CelebrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'mission_complete' | 'badge_earned';
  data?: {
    missionTitle?: string;
    stressReduction?: number;
    badgeIcon?: string;
    badgeLabel?: string;
    badgeLevel?: BadgeLevel;
  };
}

export function CelebrationModal({
  isOpen,
  onClose,
  type,
  data,
}: CelebrationModalProps) {
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setShowConfetti(true);
      const timer = setTimeout(() => setShowConfetti(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-playful-lg p-6 max-w-sm w-full shadow-strong animate-in">
        {/* Confetti Effect */}
        {showConfetti && (
          <div className="absolute inset-0 overflow-hidden rounded-playful-lg pointer-events-none">
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className={cn(
                  'absolute w-2 h-2 rounded-full animate-[fall_3s_ease-out_forwards]',
                  i % 4 === 0 ? 'bg-primary-400' :
                  i % 4 === 1 ? 'bg-accent-yellow-400' :
                  i % 4 === 2 ? 'bg-accent-blue-400' : 'bg-purple-400'
                )}
                style={{
                  left: `${Math.random() * 100}%`,
                  top: '-10px',
                  animationDelay: `${Math.random() * 1}s`,
                }}
              />
            ))}
          </div>
        )}

        {/* Content */}
        <div className="text-center relative z-10">
          {type === 'mission_complete' ? (
            <>
              <div className="w-16 h-16 mx-auto mb-4 bg-primary-100 rounded-full flex items-center justify-center">
                <PartyPopper className="w-8 h-8 text-primary-600" />
              </div>
              <h2 className="font-heading font-bold text-xl text-gray-900 mb-2">
                Tuyệt vời!
              </h2>
              <p className="text-gray-600 mb-2">
                Bạn đã hoàn thành nhiệm vụ
              </p>
              {data?.missionTitle && (
                <p className="font-medium text-primary-600 mb-4">
                  "{data.missionTitle}"
                </p>
              )}
              {data?.stressReduction !== undefined && data.stressReduction > 0 && (
                <div className="bg-primary-50 rounded-playful p-3 mb-4 flex items-center justify-center gap-2">
                  <Heart className="w-4 h-4 text-green-500" />
                  <p className="text-sm text-primary-700">
                    Mức căng thẳng của bạn đã giảm{' '}
                    <span className="font-bold">{data.stressReduction} điểm</span>
                  </p>
                </div>
              )}
            </>
          ) : (
            <>
              <div
                className={cn(
                  'w-20 h-20 mx-auto mb-4 rounded-full flex items-center justify-center',
                  data?.badgeLevel === 'gold' ? 'bg-gradient-to-br from-yellow-500 to-yellow-300' :
                  data?.badgeLevel === 'silver' ? 'bg-gradient-to-br from-gray-400 to-gray-300' :
                  'bg-gradient-to-br from-amber-600 to-amber-400'
                )}
              >
                {data?.badgeIcon ? (
                  <span className="text-4xl">{data.badgeIcon}</span>
                ) : (
                  <Trophy className="w-10 h-10 text-white" />
                )}
              </div>
              <h2 className="font-heading font-bold text-xl text-gray-900 mb-2">
                Huy hiệu mới!
              </h2>
              <p className="text-gray-600 mb-2">
                Bạn vừa mở khóa huy hiệu
              </p>
              {data?.badgeLabel && (
                <p className="font-semibold text-lg text-primary-600 mb-4">
                  {data.badgeLabel}
                </p>
              )}
            </>
          )}

          <Button onClick={onClose} className="w-full">
            Tiếp tục
          </Button>
        </div>
      </div>

      {/* CSS for confetti animation */}
      <style jsx>{`
        @keyframes fall {
          0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(400px) rotate(720deg);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}
