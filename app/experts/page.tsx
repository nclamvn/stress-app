'use client';

import { useState, useEffect } from 'react';
import { Phone, Search, Heart } from 'lucide-react';
import { SafeBanner, Card } from '@/components/ui';
import { ExpertCard, ExpertFilters } from '@/components/experts';
import type { Expert } from '@/lib/experts';

export default function ExpertDirectoryPage() {
  // State
  const [experts, setExperts] = useState<Expert[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Filters
  const [selectedMode, setSelectedMode] = useState('all');
  const [selectedSpecialty, setSelectedSpecialty] = useState('all');
  const [selectedCity, setSelectedCity] = useState('all');

  // Fetch experts
  useEffect(() => {
    const fetchExperts = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const params = new URLSearchParams();
        if (selectedMode !== 'all') params.set('mode', selectedMode);
        if (selectedSpecialty !== 'all') params.set('specialty', selectedSpecialty);
        if (selectedCity !== 'all') params.set('city', selectedCity);

        const response = await fetch(`/api/experts?${params.toString()}`);
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || 'Có lỗi xảy ra');
        }

        setExperts(data.experts);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Có lỗi xảy ra');
      } finally {
        setIsLoading(false);
      }
    };

    fetchExperts();
  }, [selectedMode, selectedSpecialty, selectedCity]);

  // Separate hotlines from other experts
  const hotlines = experts.filter(e => e.role === 'hotline');
  const otherExperts = experts.filter(e => e.role !== 'hotline');

  return (
    <div className="space-y-6 animate-in">
      {/* Page Header */}
      <div>
        <h1 className="font-heading text-2xl font-bold text-gray-900">
          Kết nối với chuyên gia
        </h1>
        <p className="text-gray-500 mt-1">
          Tìm người đồng hành thật ngoài đời
        </p>
      </div>

      {/* Disclaimer */}
      <SafeBanner variant="info">
        <p className="text-sm">
          <strong>Lưu ý:</strong> Đây là danh sách tham khảo. Ứng dụng không
          thay thế tư vấn chuyên môn. Bạn luôn có quyền chọn ai phù hợp với
          mình.
        </p>
      </SafeBanner>

      {/* Emergency Hotlines - Always show */}
      {hotlines.length > 0 && (
        <section>
          <h2 className="font-heading font-semibold text-lg text-gray-900 mb-3 flex items-center gap-2">
            <Phone className="w-5 h-5 text-red-500" /> Đường dây nóng (24/7)
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {hotlines.map(hotline => (
              <ExpertCard key={hotline.id} expert={hotline} />
            ))}
          </div>
        </section>
      )}

      {/* Filters */}
      <Card>
        <h3 className="font-semibold text-gray-900 mb-4">Lọc chuyên gia</h3>
        <ExpertFilters
          selectedMode={selectedMode}
          selectedSpecialty={selectedSpecialty}
          selectedCity={selectedCity}
          onModeChange={setSelectedMode}
          onSpecialtyChange={setSelectedSpecialty}
          onCityChange={setSelectedCity}
        />
      </Card>

      {/* Expert List */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-heading font-semibold text-lg text-gray-900">
            Chuyên gia & Tổ chức hỗ trợ
          </h2>
          <span className="text-sm text-gray-500">
            {otherExperts.length} kết quả
          </span>
        </div>

        {/* Loading */}
        {isLoading && (
          <div className="grid gap-4 md:grid-cols-2">
            {[1, 2, 3, 4].map(i => (
              <div
                key={i}
                className="h-48 bg-gray-100 rounded-playful-lg animate-pulse"
              />
            ))}
          </div>
        )}

        {/* Error */}
        {error && (
          <Card className="bg-red-50 border-red-200 text-center">
            <p className="text-red-700">{error}</p>
          </Card>
        )}

        {/* Empty state */}
        {!isLoading && !error && otherExperts.length === 0 && (
          <Card className="text-center py-8">
            <Search className="w-10 h-10 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-500 mb-2">
              Không tìm thấy chuyên gia phù hợp với bộ lọc
            </p>
            <button
              onClick={() => {
                setSelectedMode('all');
                setSelectedSpecialty('all');
                setSelectedCity('all');
              }}
              className="text-primary-600 hover:underline text-sm"
            >
              Xóa bộ lọc
            </button>
          </Card>
        )}

        {/* Expert grid */}
        {!isLoading && !error && otherExperts.length > 0 && (
          <div className="grid gap-4 md:grid-cols-2">
            {otherExperts.map(expert => (
              <ExpertCard key={expert.id} expert={expert} />
            ))}
          </div>
        )}
      </section>

      {/* Encouragement */}
      <Card className="bg-primary-50 border-primary-100 text-center">
        <h3 className="font-semibold text-gray-900 mb-2">
          Khi nào nên cân nhắc tìm đến chuyên gia?
        </h3>
        <ul className="text-sm text-gray-600 text-left space-y-2 max-w-md mx-auto">
          <li className="flex items-start gap-2">
            <span className="text-primary-500">•</span>
            <span>Khi căng thẳng hoặc lo âu kéo dài nhiều tuần</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary-500">•</span>
            <span>Khi cảm xúc ảnh hưởng đến công việc, học tập, hoặc các mối quan hệ</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary-500">•</span>
            <span>Khi bạn cảm thấy cần ai đó chuyên nghiệp để nói chuyện</span>
          </li>
        </ul>
        <p className="text-sm text-gray-500 mt-4 italic">
          "Bạn không cần chờ đến lúc 'rất tệ' mới đi tìm hỗ trợ."
        </p>
      </Card>

      {/* Footer Note */}
      <div className="text-center py-4">
        <p className="text-sm text-gray-500 italic flex items-center justify-center gap-1">
          "Tìm kiếm hỗ trợ là một hành động dũng cảm."
          <Heart className="w-4 h-4 text-primary-500" />
        </p>
      </div>
    </div>
  );
}
