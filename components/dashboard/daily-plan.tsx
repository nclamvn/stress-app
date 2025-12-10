'use client';

import Link from 'next/link';
import { Check, ChevronRight, ClipboardList, Sparkles } from 'lucide-react';
import { Card, Button } from '@/components/ui';
import { MISSION_LEVELS } from '@/lib/gamification/levels';

interface PlanItem {
  missionId: string;
  missionTitle: string;
  levelId: string;
  isCompleted: boolean;
}

interface DailyPlanProps {
  items: PlanItem[];
  className?: string;
}

export function DailyPlan({ items, className = '' }: DailyPlanProps) {
  const completedCount = items.filter(i => i.isCompleted).length;
  const totalCount = items.length;
  const allCompleted = completedCount === totalCount && totalCount > 0;

  return (
    <Card className={className}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-gray-900">Kế hoạch hôm nay</h3>
        <span className="text-sm text-gray-500">
          {completedCount}/{totalCount}
        </span>
      </div>

      {/* Progress bar */}
      <div className="w-full bg-gray-100 rounded-full h-2 mb-5 overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ${
            allCompleted ? 'bg-green-500' : 'bg-primary-500'
          }`}
          style={{ width: `${totalCount > 0 ? (completedCount / totalCount) * 100 : 0}%` }}
        />
      </div>

      {/* Mission list */}
      {items.length === 0 ? (
        <div className="text-center py-8">
          <ClipboardList className="w-10 h-10 text-gray-300 mx-auto mb-3" />
          <p className="text-sm text-gray-500 mb-4">
            Chưa có nhiệm vụ nào trong kế hoạch
          </p>
          <Link href="/missions">
            <Button size="sm">Chọn nhiệm vụ</Button>
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((item) => {
            const levelInfo = MISSION_LEVELS[item.levelId as keyof typeof MISSION_LEVELS];

            return (
              <Link
                key={item.missionId}
                href={`/missions/${item.missionId}`}
                className={`flex items-center gap-3 p-3 rounded-playful transition-all ${
                  item.isCompleted
                    ? 'bg-green-50 hover:bg-green-100'
                    : 'bg-gray-50 hover:bg-gray-100'
                }`}
              >
                {/* Checkbox */}
                <div
                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                    item.isCompleted
                      ? 'bg-green-500 border-green-500 text-white'
                      : 'border-gray-300'
                  }`}
                >
                  {item.isCompleted && <Check className="w-4 h-4" />}
                </div>

                {/* Mission info */}
                <div className="flex-1 min-w-0">
                  <p
                    className={`font-medium truncate ${
                      item.isCompleted
                        ? 'text-green-700 line-through'
                        : 'text-gray-900'
                    }`}
                  >
                    {item.missionTitle}
                  </p>
                  <p className="text-xs text-gray-500">
                    {levelInfo?.labelShort || item.levelId}
                  </p>
                </div>

                {/* Arrow */}
                {!item.isCompleted && (
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                )}
              </Link>
            );
          })}
        </div>
      )}

      {/* All completed celebration */}
      {allCompleted && (
        <div className="mt-5 p-4 bg-green-50 rounded-playful text-center">
          <Sparkles className="w-6 h-6 text-green-500 mx-auto mb-2" />
          <p className="text-green-700 font-medium">
            Tuyệt vời! Bạn đã hoàn thành kế hoạch hôm nay!
          </p>
          <Link href="/missions" className="block mt-3">
            <Button variant="outline" size="sm">
              Làm thêm nhiệm vụ bonus?
            </Button>
          </Link>
        </div>
      )}

      {/* Not all completed - encouragement */}
      {!allCompleted && items.length > 0 && completedCount > 0 && (
        <p className="text-sm text-primary-600 text-center mt-5">
          Còn {totalCount - completedCount} nhiệm vụ nữa. Bạn làm được!
        </p>
      )}
    </Card>
  );
}
