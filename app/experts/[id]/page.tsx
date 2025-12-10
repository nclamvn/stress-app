'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Phone, Search, MapPin, Globe } from 'lucide-react';
import { Button, SafeBanner, Card } from '@/components/ui';
import { ExpertCard } from '@/components/experts';
import {
  type Expert,
  SPECIALTY_LABELS,
  MODE_LABELS,
  MODE_ICONS,
} from '@/lib/experts';

export default function ExpertDetailPage() {
  const params = useParams();
  const id = params.id as string;

  // State
  const [expert, setExpert] = useState<Expert | null>(null);
  const [relatedExperts, setRelatedExperts] = useState<Expert[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch expert
  useEffect(() => {
    const fetchExpert = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const response = await fetch(`/api/experts/${id}`);
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || 'Có lỗi xảy ra');
        }

        setExpert(data.expert);
        setRelatedExperts(data.relatedExperts || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Có lỗi xảy ra');
      } finally {
        setIsLoading(false);
      }
    };

    if (id) {
      fetchExpert();
    }
  }, [id]);

  // Loading state
  if (isLoading) {
    return (
      <div className="space-y-6 animate-in">
        <div className="h-8 w-32 bg-gray-100 rounded animate-pulse" />
        <div className="h-48 bg-gray-100 rounded-playful-lg animate-pulse" />
        <div className="h-64 bg-gray-100 rounded-playful-lg animate-pulse" />
      </div>
    );
  }

  // Error state
  if (error || !expert) {
    return (
      <div className="text-center py-12">
        <Search className="w-12 h-12 text-gray-400 mx-auto mb-4" />
        <p className="text-gray-500 mb-4">{error || 'Không tìm thấy chuyên gia'}</p>
        <Link href="/experts">
          <Button>← Quay lại danh sách</Button>
        </Link>
      </div>
    );
  }

  const isHotline = expert.role === 'hotline';

  // Get initials for avatar
  const initials = expert.fullName
    .split(' ')
    .map(n => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="space-y-6 animate-in">
      {/* Back Button */}
      <Link
        href="/experts"
        className="inline-flex items-center text-gray-500 hover:text-gray-700"
      >
        ← Quay lại danh sách
      </Link>

      {/* Profile Header */}
      <Card>
        <div className="flex items-start gap-4">
          {/* Avatar */}
          <div
            className={`w-16 h-16 rounded-full flex items-center justify-center font-semibold text-xl flex-shrink-0 ${
              isHotline
                ? 'bg-red-100 text-red-600'
                : expert.role === 'organization'
                  ? 'bg-blue-100 text-blue-600'
                  : 'bg-primary-100 text-primary-600'
            }`}
          >
            {isHotline ? <Phone className="w-6 h-6" /> : initials}
          </div>

          {/* Info */}
          <div className="flex-1">
            <h1 className="font-heading text-xl font-bold text-gray-900">
              {expert.fullName}
            </h1>
            <p className="text-gray-600">{expert.roleLabel}</p>
            {expert.organization && (
              <p className="text-sm text-gray-500">{expert.organization}</p>
            )}

            {/* Hotline badge */}
            {isHotline && (
              <span className="inline-block mt-2 bg-red-100 text-red-700 text-xs px-2 py-1 rounded-full font-medium">
                Miễn phí 24/7
              </span>
            )}
          </div>
        </div>

        {/* Modes & Location */}
        <div className="flex flex-wrap items-center gap-3 mt-4 pt-4 border-t border-gray-100">
          {expert.modes.map(mode => (
            <span
              key={mode}
              className="inline-flex items-center gap-1 text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded-full"
            >
              {MODE_ICONS[mode]} {MODE_LABELS[mode]}
            </span>
          ))}
          {expert.locationCity && (
            <span className="text-sm text-gray-500 inline-flex items-center gap-1">
              <MapPin className="w-4 h-4" /> {expert.locationCity}
            </span>
          )}
          {expert.languages && expert.languages.length > 0 && (
            <span className="text-sm text-gray-500 inline-flex items-center gap-1">
              <Globe className="w-4 h-4" /> {expert.languages.map(l => l === 'vi' ? 'Tiếng Việt' : 'English').join(', ')}
            </span>
          )}
        </div>
      </Card>

      {/* Bio */}
      <Card>
        <h2 className="font-semibold text-gray-900 mb-3">Giới thiệu</h2>
        <p className="text-gray-600 whitespace-pre-line">
          {expert.bio}
        </p>
      </Card>

      {/* Specialties */}
      <Card>
        <h2 className="font-semibold text-gray-900 mb-3">Chuyên môn</h2>
        <div className="flex flex-wrap gap-2">
          {expert.specialties.map(specialty => (
            <span
              key={specialty}
              className="bg-primary-50 text-primary-700 px-3 py-1 rounded-full text-sm"
            >
              {SPECIALTY_LABELS[specialty]}
            </span>
          ))}
        </div>
      </Card>

      {/* Contact & Actions */}
      <Card className="bg-primary-50 border-primary-100">
        <h2 className="font-semibold text-gray-900 mb-4">Liên hệ</h2>

        {isHotline && expert.contactPhone ? (
          <a href={`tel:${expert.contactPhone.replace(/\s/g, '')}`}>
            <Button variant="danger" size="lg" className="w-full">
              <Phone className="w-4 h-4 mr-1" /> Gọi ngay: {expert.contactPhone}
            </Button>
          </a>
        ) : (
          <div className="space-y-3">
            <Link href={`/experts/request?expertId=${expert.id}`}>
              <Button size="lg" className="w-full">
                Gửi yêu cầu hỗ trợ
              </Button>
            </Link>

            {expert.websiteUrl && (
              <a
                href={expert.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="outline" className="w-full">
                  Xem thêm trên website →
                </Button>
              </a>
            )}

            {expert.contactPhone && (
              <a href={`tel:${expert.contactPhone.replace(/\s/g, '')}`}>
                <Button variant="outline" className="w-full">
                  <Phone className="w-4 h-4 mr-1" /> Gọi: {expert.contactPhone}
                </Button>
              </a>
            )}
          </div>
        )}
      </Card>

      {/* When to seek help */}
      <SafeBanner variant="info" title="Khi nào nên cân nhắc tìm đến chuyên gia?">
        <ul className="text-sm space-y-1 mt-2">
          <li>• Khi căng thẳng hoặc lo âu kéo dài nhiều tuần</li>
          <li>• Khi cảm xúc ảnh hưởng đến cuộc sống hàng ngày</li>
          <li>• Khi bạn cần ai đó chuyên nghiệp để nói chuyện</li>
        </ul>
        <p className="text-sm mt-3 italic text-gray-600">
          "Bạn không cần chờ đến lúc 'rất tệ' mới đi tìm hỗ trợ."
        </p>
      </SafeBanner>

      {/* Related Experts */}
      {relatedExperts.length > 0 && (
        <section>
          <h2 className="font-heading font-semibold text-lg text-gray-900 mb-4">
            Chuyên gia khác có thể phù hợp
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {relatedExperts.map(related => (
              <ExpertCard key={related.id} expert={related} variant="compact" />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
