import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import { BookingPayload, BookingRecord } from '@/lib/types';

const memoryBookings: BookingRecord[] = [];

export async function GET() {
  if (!supabaseAdmin) {
    return NextResponse.json({ bookings: memoryBookings });
  }

  const { data, error } = await supabaseAdmin
    .from('bookings')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(100);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const bookings: BookingRecord[] = (data || []).map((item) => ({
    id: item.id,
    createdAt: item.created_at,
    customerName: item.customer_name,
    customerEmail: item.customer_email,
    customerPhone: item.customer_phone,
    startDate: item.start_date,
    endDate: item.end_date,
    people: item.people,
    locationIds: item.location_ids,
    itinerary: item.itinerary,
    estimatedPrice: item.estimated_price,
    priceBreakdown: item.price_breakdown
  }));

  return NextResponse.json({ bookings });
}

export async function POST(request: Request) {
  const payload = (await request.json()) as BookingPayload;

  if (!payload.customerName || !payload.startDate || !payload.endDate || payload.locationIds.length === 0) {
    return NextResponse.json({ error: 'Missing required booking fields.' }, { status: 400 });
  }

  if (!supabaseAdmin) {
    const record: BookingRecord = {
      ...payload,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString()
    };
    memoryBookings.unshift(record);
    return NextResponse.json({ success: true, booking: record }, { status: 201 });
  }

  const { data, error } = await supabaseAdmin
    .from('bookings')
    .insert({
      customer_name: payload.customerName,
      customer_email: payload.customerEmail,
      customer_phone: payload.customerPhone,
      start_date: payload.startDate,
      end_date: payload.endDate,
      people: payload.people,
      location_ids: payload.locationIds,
      itinerary: payload.itinerary,
      estimated_price: payload.estimatedPrice,
      price_breakdown: payload.priceBreakdown
    })
    .select('*')
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true, booking: data }, { status: 201 });
}
