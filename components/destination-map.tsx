'use client';

import { GoogleMap, InfoWindow, LoadScript, MarkerF } from '@react-google-maps/api';
import { useState } from 'react';
import { locations } from '@/data/locations';

const containerStyle = { width: '100%', height: '420px', borderRadius: '1rem' };
const center = { lat: 16.0895, lng: 108.2058 };

export function DestinationMap() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const activeLocation = locations.find((item) => item.id === activeId);

  return (
    <section className="section-container pt-0">
      <h2 className="mb-6 text-2xl font-bold text-slate-900">Map of Popular Attractions</h2>
      <div className="glass p-4">
        <LoadScript googleMapsApiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || ''}>
          <GoogleMap mapContainerStyle={containerStyle} center={center} zoom={8}>
            {locations.map((location) => (
              <MarkerF
                key={location.id}
                position={{ lat: location.lat, lng: location.lng }}
                onClick={() => setActiveId(location.id)}
              />
            ))}

            {activeLocation && (
              <InfoWindow position={{ lat: activeLocation.lat, lng: activeLocation.lng }} onCloseClick={() => setActiveId(null)}>
                <div className="max-w-56">
                  <h3 className="font-semibold">{activeLocation.name}</h3>
                  <p className="text-xs text-slate-600">{activeLocation.description}</p>
                </div>
              </InfoWindow>
            )}
          </GoogleMap>
        </LoadScript>
      </div>
    </section>
  );
}
