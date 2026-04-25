'use client';

import { useMemo, useState } from 'react';
import { locations } from '@/data/locations';

type Props = {
  days: number;
  itinerary: Record<string, string[]>;
  onChange: (next: Record<string, string[]>) => void;
};

export function TourBuilder({ days, itinerary, onChange }: Props) {
  const dayKeys = useMemo(() => Array.from({ length: days }, (_, i) => `Day ${i + 1}`), [days]);
  const [selectedLocationId, setSelectedLocationId] = useState(locations[0].id);
  const [selectedDay, setSelectedDay] = useState(dayKeys[0] || 'Day 1');

  const addStop = () => {
    const next = structuredClone(itinerary);
    if (!next[selectedDay]) next[selectedDay] = [];
    if (!next[selectedDay].includes(selectedLocationId)) {
      next[selectedDay].push(selectedLocationId);
      onChange(next);
    }
  };

  const removeStop = (day: string, locationId: string) => {
    const next = structuredClone(itinerary);
    next[day] = (next[day] || []).filter((item) => item !== locationId);
    onChange(next);
  };

  return (
    <section id="itinerary" className="section-container pt-0">
      <h2 className="mb-6 text-2xl font-bold text-slate-900">Tour Builder</h2>
      <div className="glass grid gap-4 p-5 md:grid-cols-[1fr,1fr,2fr]">
        <select value={selectedDay} onChange={(e) => setSelectedDay(e.target.value)} className="rounded-xl border border-slate-200 p-2">
          {dayKeys.map((day) => (
            <option key={day} value={day}>
              {day}
            </option>
          ))}
        </select>

        <select
          value={selectedLocationId}
          onChange={(e) => setSelectedLocationId(e.target.value)}
          className="rounded-xl border border-slate-200 p-2"
        >
          {locations.map((location) => (
            <option key={location.id} value={location.id}>
              {location.name}
            </option>
          ))}
        </select>

        <button onClick={addStop} className="rounded-xl bg-emerald-600 px-4 py-2 font-medium text-white hover:bg-emerald-700">
          Add Place to Timeline
        </button>

        <div className="md:col-span-3">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {dayKeys.map((day) => (
              <div key={day} className="rounded-2xl border border-sky-100 bg-sky-50 p-4">
                <h3 className="font-semibold text-sky-800">{day}</h3>
                <ul className="mt-2 space-y-2 text-sm">
                  {(itinerary[day] || []).map((id) => {
                    const location = locations.find((item) => item.id === id);
                    if (!location) return null;
                    return (
                      <li key={id} className="flex items-center justify-between rounded-lg bg-white px-3 py-2">
                        <span>{location.name}</span>
                        <button className="text-rose-500" onClick={() => removeStop(day, id)}>
                          Remove
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
