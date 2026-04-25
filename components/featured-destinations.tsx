import Image from 'next/image';
import { locations } from '@/data/locations';

export function FeaturedDestinations() {
  return (
    <section id="destinations" className="section-container pt-0">
      <h2 className="mb-6 text-2xl font-bold text-slate-900">Featured Destinations</h2>
      <div className="grid gap-5 md:grid-cols-3">
        {locations.slice(0, 3).map((location) => (
          <article key={location.id} className="glass overflow-hidden">
            <div className="relative h-48">
              <Image src={location.image} alt={location.name} fill className="object-cover" />
            </div>
            <div className="space-y-2 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-sky-700">{location.city}</p>
              <h3 className="text-lg font-semibold">{location.name}</h3>
              <p className="text-sm text-slate-600">{location.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
