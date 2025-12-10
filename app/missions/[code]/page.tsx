'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { Search, Wind, Play, Pause, PartyPopper, Heart } from 'lucide-react';
import { Button, LevelChip, TagChip, SafeBanner, Card } from '@/components/ui';
import { StressSlider, MoodSelector, HelpfulFeedback } from '@/components/feedback';
import { CelebrationModal } from '@/components/gamification';
import { MISSION_LEVELS, type MissionLevelId, type MissionTagId } from '@/lib/gamification/levels';

// Mission states
type MissionState = 'before_start' | 'in_progress' | 'completed';

// Mock mission data - in production, fetch from API
interface MissionDetail {
  code: string;
  title: string;
  shortDescription: string;
  detailedInstructions: string;
  levelId: MissionLevelId;
  tags: MissionTagId[];
  durationMin: number;
  stressMin: number;
  stressMax: number;
  safetyNotes: string | null;
  contraindications: string[] | null;
  timesCompleted: number;
  lastCompletedAt: string | null;
}

const MOCK_MISSIONS: Record<string, MissionDetail> = {
  'SOS_478_BREATHING': {
    code: 'SOS_478_BREATHING',
    title: 'Thở 4-7-8',
    shortDescription: 'Kỹ thuật thở giúp bình tĩnh trong vài phút',
    detailedInstructions: `## Hướng dẫn thực hiện

Kỹ thuật thở 4-7-8 được phát triển bởi Dr. Andrew Weil, giúp kích hoạt hệ thần kinh phó giao cảm để bạn bình tĩnh hơn.

### Các bước thực hiện:

1. **Chuẩn bị**: Ngồi hoặc nằm thoải mái, thả lỏng vai.

2. **Thở ra hoàn toàn**: Đẩy hết không khí ra khỏi phổi qua miệng.

3. **Hít vào** (đếm 4): Hít vào bằng mũi, đếm thầm từ 1 đến 4.

4. **Nín thở** (đếm 7): Giữ hơi thở, đếm thầm từ 1 đến 7.

5. **Thở ra** (đếm 8): Thở ra chậm qua miệng, đếm thầm từ 1 đến 8.

6. **Lặp lại**: Thực hiện chu kỳ này 4 lần.

### Mẹo:
- Không cần đếm theo giây, quan trọng là tỉ lệ 4:7:8
- Nếu thấy khó, có thể bắt đầu với tỉ lệ 2:3.5:4
- Thực hiện khi ngồi nếu mới bắt đầu`,
    levelId: 'SOS',
    tags: ['breathing', 'grounding'],
    durationMin: 3,
    stressMin: 60,
    stressMax: 100,
    safetyNotes: 'Nếu cảm thấy chóng mặt, hãy dừng lại và thở bình thường. Không ép bản thân.',
    contraindications: null,
    timesCompleted: 5,
    lastCompletedAt: '2024-12-08',
  },
  'SOS_BOX_BREATHING': {
    code: 'SOS_BOX_BREATHING',
    title: 'Thở Vuông (Box Breathing)',
    shortDescription: 'Kỹ thuật thở đều 4 nhịp giúp cân bằng',
    detailedInstructions: `## Hướng dẫn thực hiện

Box Breathing (Thở Vuông) là kỹ thuật được Navy SEALs sử dụng để giữ bình tĩnh trong tình huống căng thẳng.

### Các bước thực hiện:

1. **Hít vào** (4 giây): Hít vào từ từ qua mũi, đếm 1-2-3-4.

2. **Nín thở** (4 giây): Giữ hơi thở, đếm 1-2-3-4.

3. **Thở ra** (4 giây): Thở ra từ từ qua miệng, đếm 1-2-3-4.

4. **Nín thở** (4 giây): Giữ phổi trống, đếm 1-2-3-4.

5. **Lặp lại**: Thực hiện 4-6 chu kỳ.

### Hình dung:
Tưởng tượng bạn đang vẽ một hình vuông:
- Cạnh 1: Hít vào (lên)
- Cạnh 2: Giữ (sang phải)
- Cạnh 3: Thở ra (xuống)
- Cạnh 4: Giữ (sang trái)`,
    levelId: 'SOS',
    tags: ['breathing', 'grounding'],
    durationMin: 4,
    stressMin: 50,
    stressMax: 100,
    safetyNotes: 'Nếu cảm thấy không thoải mái khi nín thở, hãy giảm thời gian xuống 2-3 giây.',
    contraindications: null,
    timesCompleted: 2,
    lastCompletedAt: '2024-12-07',
  },
  'EASY_MORNING_GRATITUDE': {
    code: 'EASY_MORNING_GRATITUDE',
    title: 'Ba Điều Biết Ơn Buổi Sáng',
    shortDescription: 'Bắt đầu ngày mới bằng lòng biết ơn',
    detailedInstructions: `## Hướng dẫn thực hiện

Thực hành lòng biết ơn giúp não bộ tập trung vào những điều tích cực và cải thiện tâm trạng.

### Các bước thực hiện:

1. **Chuẩn bị** (1 phút):
   - Tìm một chỗ yên tĩnh
   - Chuẩn bị giấy bút hoặc ghi chú trên điện thoại
   - Hít thở sâu 3 lần

2. **Suy nghĩ** (3 phút):
   Nghĩ về 3 điều bạn biết ơn trong cuộc sống. Có thể là:
   - Điều nhỏ nhặt: ly cà phê ngon, nắng ấm
   - Người thân: gia đình, bạn bè
   - Bản thân: sức khỏe, khả năng
   - Cơ hội: công việc, học hành

3. **Ghi lại** (1 phút):
   Viết ra 3 điều đó và lý do bạn biết ơn.

### Ví dụ:
- "Mình biết ơn vì đêm qua ngủ được 7 tiếng"
- "Mình biết ơn vì có mẹ luôn ủng hộ mình"
- "Mình biết ơn vì hôm nay trời đẹp"`,
    levelId: 'EASY',
    tags: ['gratitude', 'journaling', 'mindfulness'],
    durationMin: 5,
    stressMin: 0,
    stressMax: 80,
    safetyNotes: null,
    contraindications: null,
    timesCompleted: 3,
    lastCompletedAt: '2024-12-09',
  },
  'MEDIUM_JOURNAL_EMOTIONS': {
    code: 'MEDIUM_JOURNAL_EMOTIONS',
    title: 'Nhật Ký Cảm Xúc',
    shortDescription: 'Viết ra và khám phá cảm xúc hiện tại',
    detailedInstructions: `## Hướng dẫn thực hiện

Viết nhật ký cảm xúc giúp bạn hiểu rõ hơn về bản thân và xử lý những cảm xúc khó khăn.

### Các bước thực hiện:

1. **Chuẩn bị** (2 phút):
   - Tìm không gian riêng tư, yên tĩnh
   - Chuẩn bị giấy bút hoặc ứng dụng ghi chú
   - Tắt thông báo điện thoại

2. **Nhận diện cảm xúc** (5 phút):
   Trả lời câu hỏi: "Mình đang cảm thấy gì?"
   - Đặt tên cho cảm xúc: buồn, lo lắng, tức giận, cô đơn...
   - Mô tả cảm giác trong cơ thể: ngực nặng, vai căng...

3. **Khám phá nguồn gốc** (8 phút):
   - Điều gì đã gây ra cảm xúc này?
   - Đây có phải lần đầu không?
   - Có suy nghĩ nào đi kèm?

4. **Chấp nhận** (5 phút):
   - Viết một câu tự trấn an bản thân
   - Nhắc nhở rằng cảm xúc sẽ qua đi
   - Ghi lại điều bạn cần lúc này

### Lưu ý:
Không có câu trả lời đúng hay sai. Đây là không gian an toàn của riêng bạn.`,
    levelId: 'MEDIUM',
    tags: ['journaling', 'cognitive', 'self_compassion'],
    durationMin: 20,
    stressMin: 20,
    stressMax: 80,
    safetyNotes: 'Nếu cảm xúc trở nên quá mạnh, bạn có thể dừng lại và quay lại sau. Không cần ép bản thân.',
    contraindications: ['Không khuyến khích khi đang trong trạng thái khủng hoảng cấp tính'],
    timesCompleted: 1,
    lastCompletedAt: '2024-12-04',
  },
  'EASY_BODY_SCAN_SHORT': {
    code: 'EASY_BODY_SCAN_SHORT',
    title: 'Body Scan Ngắn',
    shortDescription: 'Quét cơ thể nhanh để nhận biết căng thẳng',
    detailedInstructions: `## Hướng dẫn thực hiện

Body Scan là kỹ thuật giúp bạn nhận biết và thả lỏng những vùng căng thẳng trong cơ thể.

### Các bước thực hiện:

1. **Chuẩn bị** (1 phút):
   - Ngồi hoặc nằm thoải mái
   - Nhắm mắt nhẹ nhàng
   - Hít thở sâu 3 lần

2. **Quét từ đầu xuống** (4 phút):
   - **Đầu và mặt**: Nhận biết cảm giác ở trán, mắt, hàm. Thả lỏng nếu thấy căng.
   - **Cổ và vai**: Chú ý vùng thường hay căng cứng nhất. Hạ vai xuống nhẹ nhàng.
   - **Ngực và bụng**: Cảm nhận nhịp thở. Để bụng phồng lên tự nhiên.
   - **Lưng**: Nhận biết điểm tiếp xúc với ghế/sàn.
   - **Tay**: Từ vai xuống ngón tay. Thả lỏng từng phần.
   - **Chân**: Từ hông xuống ngón chân. Cảm nhận trọng lượng.

3. **Kết thúc** (1 phút):
   - Cảm nhận toàn bộ cơ thể như một thể thống nhất
   - Hít thở sâu 3 lần
   - Mở mắt từ từ

### Mẹo:
- Không cần ép thả lỏng, chỉ cần nhận biết
- Nếu thấy căng ở đâu, hít thở vào vùng đó
- Thực hiện trước khi ngủ rất hiệu quả`,
    levelId: 'EASY',
    tags: ['body_based', 'mindfulness', 'grounding'],
    durationMin: 6,
    stressMin: 20,
    stressMax: 80,
    safetyNotes: 'Nếu cảm thấy khó chịu khi tập trung vào cơ thể, hãy mở mắt và nhìn xung quanh.',
    contraindications: null,
    timesCompleted: 0,
    lastCompletedAt: null,
  },
};

// Format time display
function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export default function MissionDetailPage() {
  const params = useParams();
  const router = useRouter();
  const code = params.code as string;

  // Mission state
  const [missionState, setMissionState] = useState<MissionState>('before_start');

  // Before start form
  const [stressBefore, setStressBefore] = useState(5);
  const [moodBefore, setMoodBefore] = useState(3);

  // Timer
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // After completion form
  const [stressAfter, setStressAfter] = useState(5);
  const [helpfulness, setHelpfulness] = useState<boolean | null>(null);
  const [notes, setNotes] = useState('');

  // Celebration
  const [showCelebration, setShowCelebration] = useState(false);
  const [earnedBadge, setEarnedBadge] = useState<{icon: string; label: string; Icon?: typeof Wind} | null>(null);

  // Get mission data
  const mission = MOCK_MISSIONS[code];
  const level = mission ? MISSION_LEVELS[mission.levelId] : null;

  // Timer logic
  useEffect(() => {
    if (missionState !== 'in_progress' || isPaused || timeRemaining <= 0) return;

    const timer = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [missionState, isPaused, timeRemaining]);

  // Start mission
  const handleStartMission = useCallback(() => {
    if (!mission) return;
    setTimeRemaining(mission.durationMin * 60);
    setMissionState('in_progress');
    setStressAfter(stressBefore); // Initialize with before value
  }, [mission, stressBefore]);

  // Complete mission
  const handleCompleteMission = useCallback(() => {
    setMissionState('completed');

    // Simulate badge check - in production, this would be an API call
    if (mission?.tags.includes('breathing') && Math.random() > 0.5) {
      setEarnedBadge({ icon: '', label: 'Người Tập Thở', Icon: Wind });
    }

    setShowCelebration(true);
  }, [mission]);

  // Stop mission
  const handleStopMission = useCallback(() => {
    setMissionState('before_start');
    setTimeRemaining(0);
    setIsPaused(false);
  }, []);

  // Save and continue
  const handleSaveAndContinue = useCallback(() => {
    // In production: save completion data to API
    console.log('Saving completion:', {
      missionCode: code,
      stressBefore,
      moodBefore,
      stressAfter,
      helpfulness,
      notes,
      stressReduction: stressBefore - stressAfter,
    });
    router.push('/missions');
  }, [code, stressBefore, moodBefore, stressAfter, helpfulness, notes, router]);

  // Mission not found
  if (!mission || !level) {
    return (
      <div className="text-center py-12">
        <Search className="w-12 h-12 text-gray-400 mx-auto mb-4" />
        <p className="text-gray-500 mb-4">Không tìm thấy nhiệm vụ này</p>
        <Link href="/missions">
          <Button>← Quay lại</Button>
        </Link>
      </div>
    );
  }

  const stressReduction = stressBefore - stressAfter;
  const progressPercent = mission.durationMin * 60 > 0
    ? ((mission.durationMin * 60 - timeRemaining) / (mission.durationMin * 60)) * 100
    : 0;

  return (
    <div className="space-y-6 animate-in">
      {/* Back Button */}
      <Link
        href={`/missions/level/${mission.levelId}`}
        className="inline-flex items-center text-gray-500 hover:text-gray-700"
      >
        ← Quay lại
      </Link>

      {/* Mission Header */}
      <div>
        <div className="flex items-center gap-2 mb-2 flex-wrap">
          <LevelChip level={mission.levelId} size="sm" />
          <span className="text-gray-300">•</span>
          <span className="text-sm text-gray-500">{mission.durationMin} phút</span>
          {mission.timesCompleted > 0 && (
            <>
              <span className="text-gray-300">•</span>
              <span className="text-sm text-gray-500">
                Đã làm {mission.timesCompleted} lần
              </span>
            </>
          )}
        </div>

        <h1 className="font-heading text-2xl font-bold text-gray-900 mb-2">
          {mission.title}
        </h1>

        <p className="text-gray-600">
          {mission.shortDescription}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-3">
          {mission.tags.map(tag => (
            <TagChip key={tag} tagId={tag} size="sm" />
          ))}
        </div>
      </div>

      {/* Safety Notes */}
      {mission.safetyNotes && (
        <SafeBanner variant="info" title="Lưu ý an toàn">
          <p>{mission.safetyNotes}</p>
        </SafeBanner>
      )}

      {/* Contraindications */}
      {mission.contraindications && mission.contraindications.length > 0 && (
        <SafeBanner variant="warning" title="Không phù hợp khi">
          <ul className="list-disc list-inside">
            {mission.contraindications.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </SafeBanner>
      )}

      {/* STATE 1: Before Start */}
      {missionState === 'before_start' && (
        <div className="space-y-6">
          {/* Instructions Preview */}
          <Card className="prose prose-sm max-w-none">
            <div
              className="text-gray-700"
              dangerouslySetInnerHTML={{
                __html: mission.detailedInstructions
                  .replace(/^## /gm, '<h3 class="text-lg font-semibold text-gray-900 mt-4 mb-2">')
                  .replace(/^### /gm, '<h4 class="font-medium text-gray-800 mt-3 mb-1">')
                  .replace(/\n/g, '<br/>')
                  .replace(/<br\/><br\/>/g, '</p><p>')
                  .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
              }}
            />
          </Card>

          {/* Pre-mission Check-in */}
          <Card className="bg-primary-50 border-primary-100">
            <h3 className="font-semibold text-gray-900 mb-4">
              Trước khi bắt đầu
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              Cho mình biết bạn đang cảm thấy thế nào nhé
            </p>

            <div className="space-y-6">
              <StressSlider
                value={stressBefore}
                onChange={setStressBefore}
                label="Mức căng thẳng hiện tại"
              />

              <MoodSelector
                value={moodBefore}
                onChange={setMoodBefore}
                label="Tâm trạng"
              />
            </div>

            <div className="mt-6">
              <Button
                onClick={handleStartMission}
                className="w-full"
                size="lg"
              >
                Bắt đầu nhiệm vụ
              </Button>
              <p className="text-xs text-gray-500 text-center mt-2">
                Bạn có thể dừng bất cứ lúc nào
              </p>
            </div>
          </Card>
        </div>
      )}

      {/* STATE 2: In Progress */}
      {missionState === 'in_progress' && (
        <div className="space-y-6">
          {/* Timer Card */}
          <Card className="text-center bg-gradient-to-br from-primary-50 to-primary-100">
            <div className="mb-4">
              <div className="text-5xl font-heading font-bold text-primary-600">
                {formatTime(timeRemaining)}
              </div>
              <p className="text-sm text-gray-500 mt-1">
                {isPaused ? 'Đang tạm dừng' : 'Thời gian còn lại'}
              </p>
            </div>

            {/* Progress bar */}
            <div className="w-full bg-white rounded-full h-2 mb-4">
              <div
                className="bg-primary-500 h-2 rounded-full transition-all duration-1000"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <div className="flex gap-3 justify-center">
              <Button
                variant="outline"
                onClick={() => setIsPaused(!isPaused)}
              >
                {isPaused ? <><Play className="w-4 h-4 mr-1" /> Tiếp tục</> : <><Pause className="w-4 h-4 mr-1" /> Tạm dừng</>}
              </Button>
              <Button
                variant="ghost"
                onClick={handleStopMission}
              >
                Dừng lại
              </Button>
            </div>
          </Card>

          {/* Instructions */}
          <Card>
            <h3 className="font-semibold text-gray-900 mb-3">
              Hướng dẫn
            </h3>
            <div
              className="text-gray-700 text-sm"
              dangerouslySetInnerHTML={{
                __html: mission.detailedInstructions
                  .replace(/^## /gm, '<h4 class="font-medium text-gray-800 mt-3 mb-1">')
                  .replace(/^### /gm, '<h5 class="font-medium text-gray-700 mt-2">')
                  .replace(/\n/g, '<br/>')
                  .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
              }}
            />
          </Card>

          {/* Complete Button */}
          <Button
            onClick={handleCompleteMission}
            className="w-full"
            size="lg"
          >
            Đã hoàn thành
          </Button>
        </div>
      )}

      {/* STATE 3: Completed */}
      {missionState === 'completed' && (
        <div className="space-y-6">
          {/* Completion Summary */}
          <Card className="bg-primary-50 border-primary-100 text-center">
            <PartyPopper className="w-10 h-10 text-primary-500 mx-auto mb-2" />
            <h3 className="font-heading font-bold text-xl text-gray-900 mb-1">
              Tuyệt vời!
            </h3>
            <p className="text-gray-600">
              Bạn đã hoàn thành "{mission.title}"
            </p>
          </Card>

          {/* Post-mission Check-in */}
          <Card>
            <h3 className="font-semibold text-gray-900 mb-4">
              Sau khi hoàn thành
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              Bạn cảm thấy thế nào bây giờ?
            </p>

            <div className="space-y-6">
              <StressSlider
                value={stressAfter}
                onChange={setStressAfter}
                label="Mức căng thẳng hiện tại"
              />

              {/* Stress change indicator */}
              {stressReduction !== 0 && (
                <div className={`text-center p-3 rounded-playful ${
                  stressReduction > 0
                    ? 'bg-green-50 text-green-700'
                    : 'bg-orange-50 text-orange-700'
                }`}>
                  {stressReduction > 0 ? (
                    <p className="flex items-center justify-center gap-1">
                      Mức căng thẳng giảm <strong>{stressReduction} điểm</strong> <Heart className="w-4 h-4 text-primary-500" />
                    </p>
                  ) : (
                    <p>
                      Mức căng thẳng tăng <strong>{Math.abs(stressReduction)} điểm</strong>.
                      Không sao cả, mỗi người khác nhau.
                    </p>
                  )}
                </div>
              )}

              <HelpfulFeedback
                value={helpfulness}
                onChange={setHelpfulness}
                label="Nhiệm vụ này có giúp ích không?"
              />

              {/* Notes */}
              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">
                  Ghi chú (không bắt buộc)
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Chia sẻ cảm nhận của bạn..."
                  className="w-full p-3 border border-gray-200 rounded-playful focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
                  rows={3}
                />
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <Button
                onClick={handleSaveAndContinue}
                className="w-full"
                size="lg"
              >
                Lưu và tiếp tục
              </Button>
              <Button
                variant="ghost"
                onClick={() => router.push('/missions')}
                className="w-full"
              >
                Bỏ qua phản hồi
              </Button>
            </div>
          </Card>

          {/* Encouragement */}
          <div className="text-center py-4">
            <p className="text-sm text-gray-500 italic flex items-center justify-center gap-1">
              "Mỗi bước nhỏ đều đáng quý. Bạn đã dành thời gian cho bản thân hôm nay." <Heart className="w-4 h-4 text-primary-500" />
            </p>
          </div>
        </div>
      )}

      {/* Celebration Modal */}
      <CelebrationModal
        isOpen={showCelebration}
        onClose={() => setShowCelebration(false)}
        type={earnedBadge ? 'badge_earned' : 'mission_complete'}
        data={{
          missionTitle: mission.title,
          stressReduction: stressReduction > 0 ? stressReduction : undefined,
          badgeIcon: earnedBadge?.icon,
          badgeLabel: earnedBadge?.label,
          badgeLevel: 'bronze',
        }}
      />
    </div>
  );
}
