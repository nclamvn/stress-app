'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { CheckCircle } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { Button, Card, SafeBanner } from '@/components/ui';
import {
  type CreateExpertRequestPayload,
  type RequestMode,
  REQUEST_MODE_LABELS,
} from '@/lib/experts';

interface RequestFormProps {
  expertId?: string;
  expertName?: string;
  onSuccess?: () => void;
  onCancel?: () => void;
}

export function RequestForm({
  expertId,
  expertName,
  onSuccess,
  onCancel,
}: RequestFormProps) {
  const router = useRouter();

  // Form state
  const [preferredMode, setPreferredMode] = useState<RequestMode>('online_call');
  const [preferredTimeSlot, setPreferredTimeSlot] = useState('');
  const [message, setMessage] = useState('');
  const [allowContact, setAllowContact] = useState(true);
  const [isAnonymous, setIsAnonymous] = useState(false);

  // Submission state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const payload: CreateExpertRequestPayload = {
        expertId,
        preferredMode,
        preferredTimeSlot: preferredTimeSlot || undefined,
        message: message || undefined,
        allowContact,
        isAnonymous,
      };

      const response = await fetch('/api/experts/request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Có lỗi xảy ra');
      }

      setIsSuccess(true);
      onSuccess?.();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Có lỗi xảy ra');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Success state
  if (isSuccess) {
    return (
      <Card className="text-center">
        <CheckCircle className="w-12 h-12 text-primary-500 mx-auto mb-4" />
        <h3 className="font-heading font-bold text-xl text-gray-900 mb-2">
          Yêu cầu đã được gửi!
        </h3>
        <p className="text-gray-600 mb-4">
          {expertName
            ? `Chúng tôi đã ghi nhận yêu cầu của bạn với ${expertName}. `
            : 'Chúng tôi đã ghi nhận yêu cầu của bạn. '}
          Thời gian phản hồi có thể khác nhau tùy vào từng chuyên gia/tổ chức.
        </p>

        <SafeBanner variant="info">
          <p className="text-sm">
            Nếu bạn đang trong tình huống khẩn cấp, hãy gọi ngay{' '}
            <a href="tel:1800599920" className="font-bold underline">
              1800 599 920
            </a>{' '}
            (miễn phí, 24/7).
          </p>
        </SafeBanner>

        <div className="mt-6 space-y-3">
          <Button onClick={() => router.push('/missions')} className="w-full">
            Quay lại nhiệm vụ
          </Button>
          <Button
            variant="outline"
            onClick={() => router.push('/experts')}
            className="w-full"
          >
            Xem thêm chuyên gia
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Expert info (if selected) */}
      {expertName && (
        <div className="bg-primary-50 border border-primary-100 rounded-playful p-3">
          <p className="text-sm text-gray-600">Gửi yêu cầu đến:</p>
          <p className="font-semibold text-gray-900">{expertName}</p>
        </div>
      )}

      {/* Preferred Mode */}
      <div>
        <label className="text-sm font-medium text-gray-700 mb-2 block">
          Hình thức liên hệ mong muốn <span className="text-red-500">*</span>
        </label>
        <div className="grid grid-cols-2 gap-2">
          {(Object.entries(REQUEST_MODE_LABELS) as [RequestMode, string][]).map(
            ([value, label]) => (
              <button
                key={value}
                type="button"
                onClick={() => setPreferredMode(value)}
                className={cn(
                  'p-3 rounded-playful border-2 text-sm transition-all text-left',
                  preferredMode === value
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-gray-200 hover:border-primary-200'
                )}
              >
                {label}
              </button>
            )
          )}
        </div>
      </div>

      {/* Preferred Time */}
      <div>
        <label className="text-sm font-medium text-gray-700 mb-2 block">
          Thời gian mong muốn
        </label>
        <input
          type="text"
          value={preferredTimeSlot}
          onChange={(e) => setPreferredTimeSlot(e.target.value)}
          placeholder="Ví dụ: Buổi tối trong tuần, khoảng 20-22h"
          className="w-full px-3 py-2 border border-gray-200 rounded-playful focus:outline-none focus:ring-2 focus:ring-primary-500"
        />
      </div>

      {/* Message */}
      <div>
        <label className="text-sm font-medium text-gray-700 mb-2 block">
          Lời nhắn
        </label>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Chia sẻ ngắn gọn về điều bạn đang quan tâm (không bắt buộc chi tiết)"
          rows={4}
          maxLength={500}
          className="w-full px-3 py-2 border border-gray-200 rounded-playful focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
        />
        <p className="text-xs text-gray-400 mt-1 text-right">
          {message.length}/500
        </p>
      </div>

      {/* Privacy info */}
      <SafeBanner variant="info">
        <p className="text-sm">
          <strong>Lưu ý về quyền riêng tư:</strong> Nội dung trò chuyện với AI
          sẽ không tự động được gửi cho chuyên gia. Bạn chỉ chia sẻ những gì
          bạn muốn trong phần "Lời nhắn".
        </p>
      </SafeBanner>

      {/* Options */}
      <div className="space-y-3">
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={allowContact}
            onChange={(e) => setAllowContact(e.target.checked)}
            className="mt-1 w-4 h-4 text-primary-500 rounded focus:ring-primary-500"
          />
          <span className="text-sm text-gray-700">
            Tôi cho phép chuyên gia/tổ chức liên hệ lại với tôi qua email hoặc
            điện thoại tôi đã đăng ký trong ứng dụng.
          </span>
        </label>

        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={isAnonymous}
            onChange={(e) => setIsAnonymous(e.target.checked)}
            className="mt-1 w-4 h-4 text-primary-500 rounded focus:ring-primary-500"
          />
          <span className="text-sm text-gray-700">
            Tôi muốn gửi yêu cầu dưới dạng ẩn danh (chỉ dùng email hoặc thông
            tin liên hệ tối thiểu).
          </span>
        </label>
      </div>

      {/* Error */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-playful p-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-3 pt-4">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel || (() => router.back())}
          className="flex-1"
          disabled={isSubmitting}
        >
          Hủy
        </Button>
        <Button
          type="submit"
          className="flex-1"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Đang gửi...' : 'Gửi yêu cầu'}
        </Button>
      </div>
    </form>
  );
}
