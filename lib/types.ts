export type Locale = 'en' | 'vi' | 'ko';

export type Location = {
  id: string;
  city: 'Da Nang' | 'Hue' | 'Hoi An';
  name: string;
  description: string;
  image: string;
  lat: number;
  lng: number;
  distanceTier: 'near' | 'mid' | 'far';
};

export type BookingPayload = {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  startDate: string;
  endDate: string;
  people: number;
  locationIds: string[];
  itinerary: Record<string, string[]>;
  estimatedPrice: number;
  priceBreakdown: {
    days: number;
    baseCost: number;
    distanceFee: number;
    peopleFee: number;
  };
};

export type BookingRecord = BookingPayload & {
  id: string;
  createdAt: string;
};
