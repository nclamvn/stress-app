'use client';

import { Monitor, Building2, Phone } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import {
  type ExpertMode,
  type ExpertSpecialty,
  MODE_LABELS,
  SPECIALTY_LABELS,
} from '@/lib/experts';

interface ExpertFiltersProps {
  selectedMode: string;
  selectedSpecialty: string;
  selectedCity: string;
  onModeChange: (mode: string) => void;
  onSpecialtyChange: (specialty: string) => void;
  onCityChange: (city: string) => void;
}

const CITIES = [
  { value: 'all', label: 'Tất cả' },
  { value: 'TP. Hồ Chí Minh', label: 'TP. HCM' },
  { value: 'Hà Nội', label: 'Hà Nội' },
  { value: 'Online', label: 'Online' },
];

const MODES: { value: string; label: string; Icon?: typeof Monitor }[] = [
  { value: 'all', label: 'Tất cả' },
  { value: 'online', label: 'Trực tuyến', Icon: Monitor },
  { value: 'offline', label: 'Trực tiếp', Icon: Building2 },
  { value: 'hotline', label: 'Đường dây nóng', Icon: Phone },
];

const SPECIALTIES: { value: string; label: string }[] = [
  { value: 'all', label: 'Tất cả' },
  { value: 'stress', label: 'Căng thẳng' },
  { value: 'anxiety', label: 'Lo âu' },
  { value: 'depression', label: 'Trầm cảm' },
  { value: 'sleep', label: 'Giấc ngủ' },
  { value: 'relationship', label: 'Mối quan hệ' },
  { value: 'work_life', label: 'Công việc' },
];

export function ExpertFilters({
  selectedMode,
  selectedSpecialty,
  selectedCity,
  onModeChange,
  onSpecialtyChange,
  onCityChange,
}: ExpertFiltersProps) {
  return (
    <div className="space-y-4">
      {/* Mode Filter */}
      <div>
        <label className="text-sm font-medium text-gray-700 mb-2 block">
          Hình thức
        </label>
        <div className="flex flex-wrap gap-2">
          {MODES.map(mode => (
            <button
              key={mode.value}
              onClick={() => onModeChange(mode.value)}
              className={cn(
                'px-3 py-1.5 rounded-full text-sm transition-colors inline-flex items-center gap-1',
                selectedMode === mode.value
                  ? 'bg-primary-500 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              )}
            >
              {mode.Icon && <mode.Icon className="w-3.5 h-3.5" />}
              {mode.label}
            </button>
          ))}
        </div>
      </div>

      {/* Specialty Filter */}
      <div>
        <label className="text-sm font-medium text-gray-700 mb-2 block">
          Mối quan tâm
        </label>
        <div className="flex flex-wrap gap-2">
          {SPECIALTIES.map(specialty => (
            <button
              key={specialty.value}
              onClick={() => onSpecialtyChange(specialty.value)}
              className={cn(
                'px-3 py-1.5 rounded-full text-sm transition-colors',
                selectedSpecialty === specialty.value
                  ? 'bg-primary-500 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              )}
            >
              {specialty.label}
            </button>
          ))}
        </div>
      </div>

      {/* City Filter */}
      <div>
        <label className="text-sm font-medium text-gray-700 mb-2 block">
          Khu vực
        </label>
        <div className="flex flex-wrap gap-2">
          {CITIES.map(city => (
            <button
              key={city.value}
              onClick={() => onCityChange(city.value)}
              className={cn(
                'px-3 py-1.5 rounded-full text-sm transition-colors',
                selectedCity === city.value
                  ? 'bg-primary-500 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              )}
            >
              {city.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
