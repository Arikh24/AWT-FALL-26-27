"use client";

import { useState } from "react";
import { events } from "../data";

type Errors = { name?: string; studentId?: string; email?: string; event?: string };

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [studentId, setStudentId] = useState("");
  const [email, setEmail] = useState("");
  const [eventTitle, setEventTitle] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [success, setSuccess] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const newErrors: Errors = {};

    if (!name.trim()) newErrors.name = "Full name is required";
    if (!studentId.trim()) newErrors.studentId = "Student ID is required";
    if (!email.trim()) newErrors.email = "Email is required";
    else if (!email.includes("@")) newErrors.email = "Enter a valid email";
    if (!eventTitle) newErrors.event = "Please choose an event";

    setErrors(newErrors);
    setSuccess(Object.keys(newErrors).length === 0);
  }

  // full class names only (no ${} building of colours)
  const base =
    "w-full rounded-lg border px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500";
  const ok = "border-gray-300";
  const bad = "border-red-500";

  return (
    <div className="mx-auto max-w-lg rounded-2xl bg-white p-8 shadow-lg">
      <h1 className="mb-6 text-2xl font-bold text-slate-900">
        Register for an Event
      </h1>

      {success && (
        <div className="mb-6 rounded-xl bg-green-50 p-4 text-green-800">
          ✅ Thank you, {name}! You are registered for{" "}
          <span className="font-bold">{eventTitle}</span>.
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <label className="mb-1 block text-sm font-medium">Full Name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className={`${base} ${errors.name ? bad : ok}`}
          />
          {errors.name && (
            <p className="mt-1 text-sm text-red-600">{errors.name}</p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium">Student ID</label>
          <input
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
            placeholder="e.g. 22-12345-1"
            className={`${base} ${errors.studentId ? bad : ok}`}
          />
          {errors.studentId && (
            <p className="mt-1 text-sm text-red-600">{errors.studentId}</p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium">Email</label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@student.aiub.edu"
            className={`${base} ${errors.email ? bad : ok}`}
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-600">{errors.email}</p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium">Event</label>
          <select
            value={eventTitle}
            onChange={(e) => setEventTitle(e.target.value)}
            className={`${base} bg-white ${errors.event ? bad : ok}`}
          >
            <option value="">-- Choose an event --</option>
            {events.map((ev) => (
              <option
                key={ev.id}
                value={ev.title}
                disabled={ev.booked >= ev.seats}
              >
                {ev.title}
                {ev.booked >= ev.seats ? " (Sold out)" : ""}
              </option>
            ))}
          </select>
          {errors.event && (
            <p className="mt-1 text-sm text-red-600">{errors.event}</p>
          )}
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-blue-600 py-2 font-semibold text-white hover:bg-blue-700"
        >
          Register
        </button>
      </form>
    </div>
  );
}
