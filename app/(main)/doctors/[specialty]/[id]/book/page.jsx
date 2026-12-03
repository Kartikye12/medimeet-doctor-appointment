// @ts-nocheck
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { bookAppointment } from "@/actions/appointments";

export default function BookDoctorPage({ params }) {
  const router = useRouter();
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const { id } = await params;
    const formData = new FormData(e.target);
    formData.set("doctorId", id);

    try {
      const result = await bookAppointment(formData);
      if (result?.success) {
        router.push("/appointments");
      }
    } catch (err) {
      setError(err.message || "Failed to book appointment");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto py-8">
      <h1 className="text-2xl font-bold mb-4 text-center text-white">Book Appointment</h1>
      {error && <p className="text-red-500 mb-2 text-center">{error}</p>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1 text-white" htmlFor="startTime">
            Start Time
          </label>
          <input
            id="startTime"
            name="startTime"
            type="datetime-local"
            required
            className="w-full border rounded px-3 py-2 bg-gray-800 text-white border-gray-600"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1 text-white" htmlFor="endTime">
            End Time
          </label>
          <input
            id="endTime"
            name="endTime"
            type="datetime-local"
            required
            className="w-full border rounded px-3 py-2 bg-gray-800 text-white border-gray-600"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1 text-white" htmlFor="description">
            Description (optional)
          </label>
          <textarea
            id="description"
            name="description"
            rows={3}
            className="w-full border rounded px-3 py-2 bg-gray-800 text-white border-gray-600"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2 rounded disabled:opacity-50"
        >
          {loading ? "Booking..." : "Book Appointment"}
        </button>
      </form>
    </div>
  );
}
