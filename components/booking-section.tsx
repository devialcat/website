'use client';

import { useMemo, useState } from 'react';
import { locations } from '@/data/locations';
import { estimatePrice } from '@/lib/pricing';
import { useLanguage } from './language-provider';

type Props = {
  itinerary: Record<string, string[]>;
  onDaysChange: (days: number) => void;
  onBooked: () => void;
};

const today = new Date().toISOString().split('T')[0];

export function BookingSection({ itinerary, onDaysChange, onBooked }: Props) {
  const { t } = useLanguage();
  const [form, setForm] = useState({
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    startDate: today,
    endDate: today,
    people: 2,
    locationIds: ['dragon-bridge']
  });
  const [status, setStatus] = useState<string>('');

  const selectedLocations = useMemo(
    () => locations.filter((location) => form.locationIds.includes(location.id)),
    [form.locationIds]
  );

  const pricing = useMemo(
    () => estimatePrice(form.startDate, form.endDate, form.people, selectedLocations),
    [form.startDate, form.endDate, form.people, selectedLocations]
  );

  onDaysChange(pricing.breakdown.days);

  const toggleLocation = (locationId: string) => {
    setForm((prev) => ({
      ...prev,
      locationIds: prev.locationIds.includes(locationId)
        ? prev.locationIds.filter((item) => item !== locationId)
        : [...prev.locationIds, locationId]
    }));
  };

  const submitBooking = async (event: React.FormEvent) => {
    event.preventDefault();
    setStatus('Submitting...');

    const response = await fetch('/api/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...form, itinerary, estimatedPrice: pricing.total, priceBreakdown: pricing.breakdown })
    });

    if (!response.ok) {
      setStatus('Unable to save booking. Please try again.');
      return;
    }

    setStatus('Booking submitted successfully!');
    onBooked();
  };

  return (
    <section id="booking" className="section-container pt-0">
      <h2 className="mb-6 text-2xl font-bold text-slate-900">{t.booking.title}</h2>
      <form className="glass grid gap-4 p-6 md:grid-cols-2" onSubmit={submitBooking}>
        <input
          required
          className="rounded-xl border border-slate-200 p-3"
          placeholder="Full name"
          value={form.customerName}
          onChange={(event) => setForm((prev) => ({ ...prev, customerName: event.target.value }))}
        />
        <input
          required
          type="email"
          className="rounded-xl border border-slate-200 p-3"
          placeholder="Email"
          value={form.customerEmail}
          onChange={(event) => setForm((prev) => ({ ...prev, customerEmail: event.target.value }))}
        />
        <input
          required
          className="rounded-xl border border-slate-200 p-3"
          placeholder="Phone / Zalo"
          value={form.customerPhone}
          onChange={(event) => setForm((prev) => ({ ...prev, customerPhone: event.target.value }))}
        />
        <input
          type="number"
          min={1}
          className="rounded-xl border border-slate-200 p-3"
          value={form.people}
          onChange={(event) => setForm((prev) => ({ ...prev, people: Number(event.target.value) }))}
        />

        <label className="space-y-2">
          <span className="text-sm font-medium">{t.booking.startDate}</span>
          <input
            type="date"
            className="w-full rounded-xl border border-slate-200 p-3"
            value={form.startDate}
            onChange={(event) => setForm((prev) => ({ ...prev, startDate: event.target.value }))}
          />
        </label>

        <label className="space-y-2">
          <span className="text-sm font-medium">{t.booking.endDate}</span>
          <input
            type="date"
            className="w-full rounded-xl border border-slate-200 p-3"
            value={form.endDate}
            onChange={(event) => setForm((prev) => ({ ...prev, endDate: event.target.value }))}
          />
        </label>

        <div className="md:col-span-2">
          <p className="mb-2 text-sm font-semibold">{t.booking.destination}</p>
          <div className="grid gap-2 md:grid-cols-3">
            {locations.map((location) => (
              <label key={location.id} className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white p-2 text-sm">
                <input
                  type="checkbox"
                  checked={form.locationIds.includes(location.id)}
                  onChange={() => toggleLocation(location.id)}
                />
                {location.name}
              </label>
            ))}
          </div>
        </div>

        <div className="md:col-span-2 rounded-xl bg-sky-50 p-4 text-sm">
          <p className="font-semibold">Transparent price breakdown</p>
          <ul className="mt-2 space-y-1 text-slate-700">
            <li>Days: {pricing.breakdown.days}</li>
            <li>Base cost: ${pricing.breakdown.baseCost}</li>
            <li>Distance fee: ${pricing.breakdown.distanceFee}</li>
            <li>People surcharge: ${pricing.breakdown.peopleFee}</li>
            <li className="pt-1 text-base font-bold text-sky-700">Estimated total: ${pricing.total}</li>
          </ul>
        </div>

        <button type="submit" className="md:col-span-2 rounded-xl bg-sky-600 px-5 py-3 font-semibold text-white hover:bg-sky-700">
          {t.booking.submit}
        </button>
        {status && <p className="md:col-span-2 text-sm text-emerald-700">{status}</p>}
      </form>
    </section>
  );
}
