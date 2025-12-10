/**
 * Mock Expert Data
 * In production, this would come from Supabase database
 */

import type { Expert } from './types';

export const MOCK_EXPERTS: Expert[] = [
  // Hotlines first - always available
  {
    id: 'hotline-1',
    fullName: 'Đường dây nóng hỗ trợ tâm lý',
    role: 'hotline',
    roleLabel: 'Đường dây hỗ trợ 24/7',
    organization: 'Bộ Y tế',
    bio: 'Đường dây nóng hỗ trợ tâm lý miễn phí, hoạt động 24/7. Bạn có thể gọi bất cứ lúc nào khi cần người lắng nghe hoặc hỗ trợ khẩn cấp.',
    specialties: ['stress', 'anxiety', 'depression', 'general'],
    languages: ['vi'],
    modes: ['hotline'],
    locationCity: 'Toàn quốc',
    contactPhone: '1800 599 920',
    isActive: true,
    displayOrder: 1,
  },
  {
    id: 'hotline-2',
    fullName: 'Tổng đài sức khỏe tâm thần',
    role: 'hotline',
    roleLabel: 'Đường dây hỗ trợ',
    organization: 'Bệnh viện Tâm thần Trung ương',
    bio: 'Đường dây tư vấn miễn phí về sức khỏe tâm thần. Đội ngũ chuyên gia sẵn sàng lắng nghe và hướng dẫn bạn.',
    specialties: ['depression', 'anxiety', 'trauma', 'general'],
    languages: ['vi'],
    modes: ['hotline'],
    locationCity: 'Toàn quốc',
    contactPhone: '1800 599 913',
    isActive: true,
    displayOrder: 2,
  },

  // Individual experts
  {
    id: 'expert-1',
    fullName: 'ThS. Nguyễn Minh Tâm',
    role: 'psychologist',
    roleLabel: 'Nhà tâm lý học lâm sàng',
    organization: 'Trung tâm Tâm lý Sài Gòn',
    bio: 'Hơn 10 năm kinh nghiệm trong lĩnh vực tâm lý học lâm sàng. Chuyên hỗ trợ các vấn đề về căng thẳng công việc, lo âu và trầm cảm. Tôi tin rằng mỗi người đều có khả năng vượt qua khó khăn với sự hỗ trợ phù hợp.',
    specialties: ['stress', 'anxiety', 'work_life', 'depression'],
    languages: ['vi', 'en'],
    modes: ['online', 'offline'],
    locationCity: 'TP. Hồ Chí Minh',
    contactEmail: 'tam.nguyen@example.com',
    websiteUrl: 'https://example.com/tam-nguyen',
    isActive: true,
    displayOrder: 10,
  },
  {
    id: 'expert-2',
    fullName: 'TS. Trần Thanh Hương',
    role: 'counselor',
    roleLabel: 'Tham vấn viên tâm lý',
    organization: 'Phòng khám Tâm An',
    bio: 'Tiến sĩ Tâm lý học với chuyên môn về trị liệu nhận thức hành vi (CBT). Đặc biệt quan tâm đến các vấn đề giấc ngủ và căng thẳng mãn tính. Tôi tạo không gian an toàn để bạn có thể chia sẻ.',
    specialties: ['sleep', 'stress', 'anxiety', 'self_esteem'],
    languages: ['vi'],
    modes: ['online', 'offline'],
    locationCity: 'Hà Nội',
    contactEmail: 'huong.tran@example.com',
    isActive: true,
    displayOrder: 11,
  },
  {
    id: 'expert-3',
    fullName: 'ThS. Lê Văn Đức',
    role: 'therapist',
    roleLabel: 'Nhà trị liệu tâm lý',
    organization: 'Mind Care Vietnam',
    bio: 'Chuyên gia trị liệu với hướng tiếp cận nhân văn. Hơn 8 năm đồng hành cùng những người đang đối mặt với mất mát, sang chấn và khủng hoảng cuộc sống. Mỗi hành trình đều độc đáo và đáng được tôn trọng.',
    specialties: ['trauma', 'grief', 'relationship', 'depression'],
    languages: ['vi', 'en'],
    modes: ['online'],
    locationCity: 'Online',
    contactEmail: 'duc.le@example.com',
    websiteUrl: 'https://example.com/duc-le',
    isActive: true,
    displayOrder: 12,
  },
  {
    id: 'expert-4',
    fullName: 'Coach Phạm Thu Hà',
    role: 'coach',
    roleLabel: 'Life Coach',
    organization: 'Wellness Hub',
    bio: 'Life Coach được chứng nhận ICF. Chuyên hỗ trợ các bạn trẻ và người đi làm tìm lại cân bằng cuộc sống, xây dựng thói quen lành mạnh và phát triển bản thân. Cùng nhau, chúng ta sẽ tìm ra con đường phù hợp với bạn.',
    specialties: ['work_life', 'stress', 'self_esteem', 'general'],
    languages: ['vi', 'en'],
    modes: ['online'],
    locationCity: 'Online',
    contactEmail: 'ha.pham@example.com',
    websiteUrl: 'https://example.com/ha-pham',
    isActive: true,
    displayOrder: 13,
  },
  {
    id: 'expert-5',
    fullName: 'BS. Nguyễn Hoàng Long',
    role: 'psychiatrist',
    roleLabel: 'Bác sĩ tâm thần',
    organization: 'Bệnh viện Đại học Y Dược',
    bio: 'Bác sĩ chuyên khoa II Tâm thần học. Hơn 15 năm kinh nghiệm trong chẩn đoán và điều trị các rối loạn tâm thần. Tôi tin vào cách tiếp cận toàn diện kết hợp y học và tâm lý.',
    specialties: ['depression', 'anxiety', 'sleep', 'trauma'],
    languages: ['vi'],
    modes: ['offline'],
    locationCity: 'TP. Hồ Chí Minh',
    contactPhone: '028 1234 5678',
    websiteUrl: 'https://example.com/bv-yduoc',
    isActive: true,
    displayOrder: 14,
  },

  // Organizations
  {
    id: 'org-1',
    fullName: 'Tâm Việt Group',
    role: 'organization',
    roleLabel: 'Tổ chức hỗ trợ tâm lý',
    bio: 'Tổ chức phi lợi nhuận cung cấp dịch vụ tư vấn tâm lý miễn phí và chi phí thấp cho cộng đồng. Chúng tôi tin rằng mọi người đều xứng đáng được hỗ trợ về sức khỏe tinh thần.',
    specialties: ['stress', 'anxiety', 'depression', 'general'],
    languages: ['vi'],
    modes: ['online', 'offline'],
    locationCity: 'TP. Hồ Chí Minh',
    contactEmail: 'contact@tamviet.example.com',
    websiteUrl: 'https://example.com/tamviet',
    isActive: true,
    displayOrder: 20,
  },
  {
    id: 'org-2',
    fullName: 'Youth Mental Health Vietnam',
    role: 'organization',
    roleLabel: 'Tổ chức hỗ trợ giới trẻ',
    bio: 'Chuyên hỗ trợ sức khỏe tinh thần cho thanh thiếu niên và sinh viên. Cung cấp tư vấn online miễn phí, workshops và tài liệu giáo dục về sức khỏe tinh thần.',
    specialties: ['stress', 'anxiety', 'self_esteem', 'relationship'],
    languages: ['vi', 'en'],
    modes: ['online'],
    locationCity: 'Online',
    contactEmail: 'hello@ymhv.example.com',
    websiteUrl: 'https://example.com/ymhv',
    isActive: true,
    displayOrder: 21,
  },
];

/**
 * Get all active experts
 */
export function getActiveExperts(): Expert[] {
  return MOCK_EXPERTS
    .filter(e => e.isActive)
    .sort((a, b) => a.displayOrder - b.displayOrder);
}

/**
 * Get expert by ID
 */
export function getExpertById(id: string): Expert | undefined {
  return MOCK_EXPERTS.find(e => e.id === id && e.isActive);
}

/**
 * Filter experts
 */
export function filterExperts(filters: {
  specialty?: string;
  mode?: string;
  city?: string;
}): Expert[] {
  let experts = getActiveExperts();

  if (filters.specialty) {
    experts = experts.filter(e =>
      e.specialties.includes(filters.specialty as any)
    );
  }

  if (filters.mode) {
    experts = experts.filter(e =>
      e.modes.includes(filters.mode as any)
    );
  }

  if (filters.city && filters.city !== 'all') {
    experts = experts.filter(e =>
      e.locationCity?.toLowerCase().includes(filters.city!.toLowerCase()) ||
      e.locationCity === 'Online' ||
      e.locationCity === 'Toàn quốc'
    );
  }

  return experts;
}

/**
 * Get related experts (same specialties, different expert)
 */
export function getRelatedExperts(expertId: string, limit: number = 3): Expert[] {
  const expert = getExpertById(expertId);
  if (!expert) return [];

  return getActiveExperts()
    .filter(e => e.id !== expertId)
    .filter(e => e.specialties.some(s => expert.specialties.includes(s)))
    .slice(0, limit);
}
