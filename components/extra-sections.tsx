import Image from 'next/image';

export function WhyChooseUs() {
  return (
    <section className="section-container pt-0">
      <h2 className="mb-6 text-2xl font-bold text-slate-900">Why choose us</h2>
      <div className="grid gap-4 md:grid-cols-3">
        {[
          'Experienced local driver for hidden gems and trusted routes',
          'Transparent pricing with clear distance and day breakdown',
          'Flexible itinerary support from airport pickup to multi-day tours'
        ].map((item) => (
          <div key={item} className="glass p-5 text-sm text-slate-700">
            {item}
          </div>
        ))}
      </div>
    </section>
  );
}

export function GallerySection() {
  const images = [
    'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1482938289607-e9573fc25ebb?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?auto=format&fit=crop&w=1200&q=80'
  ];

  return (
    <section className="section-container pt-0">
      <h2 className="mb-6 text-2xl font-bold text-slate-900">Destination Gallery</h2>
      <div className="grid gap-4 md:grid-cols-3">
        {images.map((src) => (
          <div key={src} className="glass relative h-64 overflow-hidden">
            <Image src={src} alt="Destination photo" fill className="object-cover" />
          </div>
        ))}
      </div>
    </section>
  );
}

export function ReviewsSection() {
  return (
    <section className="section-container pt-0">
      <h2 className="mb-6 text-2xl font-bold text-slate-900">Customer Reviews</h2>
      <div className="grid gap-4 md:grid-cols-3">
        {[
          { name: 'Anna (Korea)', review: 'The itinerary was smooth and very comfortable. Great local recommendations.' },
          { name: 'Minh (Vietnam)', review: 'Giá rõ ràng, xe sạch, bác tài nhiệt tình và đúng giờ.' },
          { name: 'David (US)', review: 'Perfect for family travel. We visited Da Nang and Hue with zero stress.' }
        ].map((review) => (
          <article key={review.name} className="glass p-5">
            <p className="text-sm text-slate-700">“{review.review}”</p>
            <p className="mt-3 font-semibold text-sky-800">{review.name}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
