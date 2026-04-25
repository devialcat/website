import { Location } from '@/lib/types';

const BASE_DAILY_PRICE = 85;
const PEOPLE_SURCHARGE_PER_DAY = 12;

const distanceFactor: Record<Location['distanceTier'], number> = {
  near: 10,
  mid: 20,
  far: 35
};

export function calculateDays(startDate: string, endDate: string) {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const diff = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
  return Math.max(diff, 1);
}

export function estimatePrice(startDate: string, endDate: string, people: number, selectedLocations: Location[]) {
  const days = calculateDays(startDate, endDate);
  const avgDistanceFee =
    selectedLocations.length > 0
      ? selectedLocations.reduce((sum, loc) => sum + distanceFactor[loc.distanceTier], 0) / selectedLocations.length
      : distanceFactor.near;

  const baseCost = days * BASE_DAILY_PRICE;
  const distanceFee = days * avgDistanceFee;
  const peopleFee = people > 3 ? (people - 3) * PEOPLE_SURCHARGE_PER_DAY * days : 0;
  const total = Math.round(baseCost + distanceFee + peopleFee);

  return {
    total,
    breakdown: {
      days,
      baseCost,
      distanceFee: Math.round(distanceFee),
      peopleFee
    },
    rules: {
      baseDailyPrice: BASE_DAILY_PRICE,
      distanceFactor,
      peopleSurchargePerDay: PEOPLE_SURCHARGE_PER_DAY
    }
  };
}
