'use client';

import { useState } from 'react';
import { Navbar } from '@/components/navbar';
import { Hero } from '@/components/hero';
import { FeaturedDestinations } from '@/components/featured-destinations';
import { DestinationMap } from '@/components/destination-map';
import { BookingSection } from '@/components/booking-section';
import { TourBuilder } from '@/components/tour-builder';
import { ContactSection } from '@/components/contact-section';
import { GallerySection, ReviewsSection, WhyChooseUs } from '@/components/extra-sections';

export default function HomePage() {
  const [days, setDays] = useState(1);
  const [itinerary, setItinerary] = useState<Record<string, string[]>>({});

  return (
    <main>
      <Navbar />
      <Hero />
      <FeaturedDestinations />
      <DestinationMap />
      <BookingSection itinerary={itinerary} onDaysChange={setDays} onBooked={() => undefined} />
      <TourBuilder days={days} itinerary={itinerary} onChange={setItinerary} />
      <WhyChooseUs />
      <GallerySection />
      <ReviewsSection />
      <ContactSection />
    </main>
  );
}
