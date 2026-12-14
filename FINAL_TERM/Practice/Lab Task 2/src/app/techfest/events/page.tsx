"use client";

import { useState } from "react";
import { events, categories } from "../data";
import EventCard from "../components/EventCard";

export default function EventsPage() {
  const [selected, setSelected] = useState("All");

  const filtered =
    selected === "All"
      ? events
      : events.filter((e) => e.category === selected);

  return (
    <div>
      <h1 className="mb-4 text-3xl font-bold text-slate-900">All Events</h1>

      {/* Filter buttons */}
      <div className="mb-6 flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelected(cat)}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium ${
              selected === cat
                ? "border-blue-600 bg-blue-600 text-white"
                : "border-blue-600 bg-white text-blue-600 hover:bg-blue-50"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </div>
  );
}
