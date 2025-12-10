'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { PartyPopper, Flame, Trophy, Star } from 'lucide-react';
import { Button, Card, LevelChip } from '@/components/ui';
import { MISSION_LEVELS, type MissionLevelId } from '@/lib/gamification/levels';
import type { Badge } from '@/lib/gamification/badges';
import { BADGES } from '@/lib/gamification/badges';

interface MissionCompleteModalProps {
  isOpen: boolean;
  onClose: () => void;
  mission: {
    id: string;
    title: string;
    levelId: MissionLevelId;
    durationMin: number;
  };
  result: {
    streakUpdate?: {
      previousStreak: number;
      currentStreak: number;
      isNewMilestone: boolean;
      milestoneLabel?: string;
    };
    badgesEarned?: string[];
    xpEarned?: number;
    encouragement: string;
  };
  onRateAndNote?: (rating: number, note: string) => void;
}

export function MissionCompleteModal({
  isOpen,
  onClose,
  mission,
  result,
  onRateAndNote,
}: MissionCompleteModalProps) {
  const [selectedRating, setSelectedRating] = useState<number>(0);
  const [note, setNote] = useState('');
  const [showConfetti, setShowConfetti] = useState(false);

  const levelInfo = MISSION_LEVELS[mission.levelId];
  const earnedBadges = (result.badgesEarned || [])
    .map(id => BADGES.find(b => b.id === id))
    .filter((b): b is Badge => b !== null);

  useEffect(() => {
    if (isOpen) {
      setShowConfetti(true);
      // Hide confetti after animation
      const timer = setTimeout(() => setShowConfetti(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const handleSubmit = () => {
    if (onRateAndNote && selectedRating > 0) {
      onRateAndNote(selectedRating, note);
    }
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Confetti effect */}
      {showConfetti && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {Array.from({ length: 50 }).map((_, i) => (
            <div
              key={i}
              className="absolute animate-confetti"
              style={{
                left: `${Math.random() * 100}%`,
                top: '-10%',
                animationDelay: `${Math.random() * 2}s`,
                backgroundColor: ['#10B981', '#F59E0B', '#EF4444', '#3B82F6', '#8B5CF6'][
                  Math.floor(Math.random() * 5)
                ],
                width: `${6 + Math.random() * 6}px`,
                height: `${6 + Math.random() * 6}px`,
                borderRadius: Math.random() > 0.5 ? '50%' : '0',
              }}
            />
          ))}
        </div>
      )}

      {/* Modal */}
      <Card className="relative z-10 w-full max-w-md animate-in zoom-in-95 duration-300">
        {/* Header celebration */}
        <div className="text-center mb-6">
          <div className="w-16 h-16 mx-auto mb-3 bg-primary-100 rounded-full flex items-center justify-center animate-bounce">
            <PartyPopper className="w-8 h-8 text-primary-600" />
          </div>
          <h2 className="font-heading text-2xl font-bold text-gray-900">
            Tuyệt vời!
          </h2>
          <p className="text-gray-500 mt-1">
            Bạn đã hoàn thành nhiệm vụ
          </p>
        </div>

        {/* Mission info */}
        <div className="flex items-center gap-3 p-3 bg-primary-50 rounded-playful mb-4">
          <LevelChip level={mission.levelId} size="sm" />
          <div className="flex-1">
            <p className="font-medium text-gray-900">{mission.title}</p>
            <p className="text-sm text-gray-500">
              {mission.durationMin} phút
            </p>
          </div>
        </div>

        {/* Streak update */}
        {result.streakUpdate && (
          <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-playful p-4 mb-4">
            <div className="flex items-center gap-3">
              <Flame className="w-8 h-8 text-orange-500" />
              <div>
                <p className="font-semibold text-gray-900">
                  Streak {result.streakUpdate.currentStreak} ngày!
                </p>
                {result.streakUpdate.isNewMilestone && (
                  <p className="text-sm text-amber-600 flex items-center gap-1">
                    <Trophy className="w-4 h-4" /> Mốc mới: {result.streakUpdate.milestoneLabel}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Badges earned */}
        {earnedBadges.length > 0 && (
          <div className="mb-4">
            <p className="text-sm text-gray-500 mb-2">Huy hiệu mới!</p>
            <div className="flex gap-3 justify-center">
              {earnedBadges.map(badge => (
                <div key={badge.id} className="text-center">
                  <div className="w-14 h-14 bg-white shadow-md rounded-full flex items-center justify-center text-2xl mb-1">
                    {badge.icon}
                  </div>
                  <p className="text-xs text-gray-600">{badge.label}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Encouragement */}
        <p className="text-center text-gray-600 italic mb-6">
          "{result.encouragement}"
        </p>

        {/* Rating section */}
        <div className="border-t border-gray-100 pt-4 mb-4">
          <p className="text-sm text-gray-500 mb-2 text-center">
            Bạn cảm thấy thế nào sau nhiệm vụ này?
          </p>
          <div className="flex justify-center gap-2">
            {[1, 2, 3, 4, 5].map(star => (
              <button
                key={star}
                onClick={() => setSelectedRating(star)}
                className={`transition-transform ${
                  star <= selectedRating
                    ? 'scale-110'
                    : 'opacity-30 hover:opacity-60'
                }`}
              >
                <Star className={`w-6 h-6 ${star <= selectedRating ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300'}`} />
              </button>
            ))}
          </div>
        </div>

        {/* Note input */}
        <div className="mb-6">
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Ghi chú ngắn về trải nghiệm (tùy chọn)..."
            className="w-full px-3 py-2 border border-gray-200 rounded-playful text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary-500"
            rows={2}
          />
        </div>

        {/* Actions */}
        <div className="space-y-2">
          <Button onClick={handleSubmit} className="w-full" size="lg">
            Hoàn tất
          </Button>
          <Link href="/missions" className="block">
            <Button variant="ghost" className="w-full">
              Làm nhiệm vụ khác
            </Button>
          </Link>
        </div>
      </Card>

      {/* CSS for confetti animation */}
      <style jsx>{`
        @keyframes confetti-fall {
          0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
          }
        }
        .animate-confetti {
          animation: confetti-fall 3s ease-out forwards;
        }
      `}</style>
    </div>
  );
}
