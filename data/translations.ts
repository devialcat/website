import { Locale } from '@/lib/types';

export const translations: Record<
  Locale,
  {
    brandTagline: string;
    nav: { home: string; destinations: string; itinerary: string; contact: string; admin: string };
    hero: { title: string; subtitle: string; cta: string };
    booking: { title: string; startDate: string; endDate: string; people: string; submit: string; destination: string };
    whyTitle: string;
    reviewsTitle: string;
    contactTitle: string;
  }
> = {
  en: {
    brandTagline: 'Private Driver • Da Nang • Hue • Hoi An',
    nav: { home: 'Home', destinations: 'Destinations', itinerary: 'Itinerary', contact: 'Contact', admin: 'Admin' },
    hero: {
      title: 'Quốc Sách Driver — Your Trusted Private Driver in Central Vietnam',
      subtitle: 'Explore Da Nang, Hue, and Hoi An with flexible private tours, transparent pricing, and local expertise.',
      cta: 'Plan My Trip'
    },
    booking: {
      title: 'Quick Booking',
      startDate: 'Start Date',
      endDate: 'End Date',
      people: 'People',
      destination: 'Destinations',
      submit: 'Get Price Estimate'
    },
    whyTitle: 'Why Choose Quốc Sách Driver?',
    reviewsTitle: 'Customer Reviews',
    contactTitle: 'Contact Quốc Sách'
  },
  vi: {
    brandTagline: 'Tài xế riêng • Đà Nẵng • Huế • Hội An',
    nav: { home: 'Trang chủ', destinations: 'Điểm đến', itinerary: 'Lịch trình', contact: 'Liên hệ', admin: 'Quản trị' },
    hero: {
      title: 'Quốc Sách Driver — Tài xế riêng tin cậy tại miền Trung',
      subtitle: 'Khám phá Đà Nẵng, Huế, Hội An với tour linh hoạt, giá minh bạch và kinh nghiệm địa phương.',
      cta: 'Lên kế hoạch chuyến đi'
    },
    booking: {
      title: 'Đặt nhanh',
      startDate: 'Ngày bắt đầu',
      endDate: 'Ngày kết thúc',
      people: 'Số người',
      destination: 'Điểm đến',
      submit: 'Ước tính chi phí'
    },
    whyTitle: 'Vì sao chọn Quốc Sách Driver?',
    reviewsTitle: 'Đánh giá khách hàng',
    contactTitle: 'Liên hệ Quốc Sách'
  },
  ko: {
    brandTagline: '프라이빗 기사 • 다낭 • 후에 • 호이안',
    nav: { home: '홈', destinations: '여행지', itinerary: '일정', contact: '연락처', admin: '관리자' },
    hero: {
      title: 'Quốc Sách Driver — 중부 베트남 전용 기사 서비스',
      subtitle: '다낭, 후에, 호이안을 현지 전문가와 함께 안전하고 유연하게 여행하세요.',
      cta: '여행 계획 시작'
    },
    booking: {
      title: '빠른 예약',
      startDate: '시작일',
      endDate: '종료일',
      people: '인원',
      destination: '여행지',
      submit: '예상 요금 보기'
    },
    whyTitle: '왜 Quốc Sách Driver를 선택해야 할까요?',
    reviewsTitle: '고객 리뷰',
    contactTitle: '연락 방법'
  }
};
