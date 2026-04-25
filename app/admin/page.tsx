'use client';

import { useEffect, useState } from 'react';
import { BookingRecord } from '@/lib/types';

export default function AdminPage() {
  const [bookings, setBookings] = useState<BookingRecord[]>([]);

  useEffect(() => {
    fetch('/api/bookings')
      .then((res) => res.json())
      .then((data) => setBookings(data.bookings || []));
  }, []);

  return (
    <main className="section-container">
      <h1 className="mb-6 text-3xl font-bold">Admin Dashboard — Bookings</h1>
      <div className="space-y-3">
        {bookings.map((booking) => (
          <article key={booking.id} className="glass p-5">
            <p className="font-semibold">{booking.customerName}</p>
            <p className="text-sm text-slate-600">{booking.customerEmail}</p>
            <p className="text-sm text-slate-600">{booking.startDate} → {booking.endDate}</p>
            <p className="text-sm text-slate-700">People: {booking.people}</p>
            <p className="font-semibold text-sky-700">Estimated: ${booking.estimatedPrice}</p>
          </article>
        ))}
        {bookings.length === 0 && <p>No bookings yet.</p>}
      </div>
    </main>
  );
}
