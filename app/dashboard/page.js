"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

const SAMPLE_BOOKINGS = [
  {
    id: 1,
    name: "Kaviya Sankar",
    phone: "9876543210",
    reason: "Fever",
    time_slot: "Morning (9-12)",
    date: "April 25, 2026",
    status: "Confirmed",
  },
  {
    id: 2,
    name: "Saran Kumar",
    phone: "9123456780",
    reason: "General Checkup",
    time_slot: "Afternoon (12-4)",
    date: "April 25, 2026",
    status: "Confirmed",
  },
  {
    id: 3,
    name: "Priya Raj",
    phone: "9845612370",
    reason: "Dental",
    time_slot: "Evening (4-7)",
    date: "April 26, 2026",
    status: "Pending",
  },
];

export default function Dashboard() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("bookings") || "[]");
    setBookings([...SAMPLE_BOOKINGS, ...saved]);
  }, []);

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-blue-600 text-white px-8 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">🏥 City Care Clinic</h1>
        <Link href="/">
          <button className="bg-white text-blue-600 px-4 py-2 rounded-lg font-semibold">
            ← Back to Home
          </button>
        </Link>
      </nav>

      <div className="px-8 py-10 max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800">
            📋 Appointment Dashboard
          </h2>
          <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full font-semibold">
            {bookings.length} Total Bookings
          </span>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-6 mb-10">
          <div className="bg-white p-6 rounded-xl shadow-sm border text-center">
            <p className="text-4xl font-bold text-blue-600">{bookings.length}</p>
            <p className="text-gray-500 mt-1">Total Bookings</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border text-center">
            <p className="text-4xl font-bold text-green-600">
              {bookings.filter((b) => b.status === "Confirmed").length}
            </p>
            <p className="text-gray-500 mt-1">Confirmed</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border text-center">
            <p className="text-4xl font-bold text-yellow-500">
              {bookings.filter((b) => b.status === "Pending").length}
            </p>
            <p className="text-gray-500 mt-1">Pending</p>
          </div>
        </div>

        {/* Bookings Table */}
        <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-blue-50 text-blue-700">
              <tr>
                <th className="px-6 py-4">Patient</th>
                <th className="px-6 py-4">Phone</th>
                <th className="px-6 py-4">Reason</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Time Slot</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b.id} className="border-t hover:bg-gray-50">
                  <td className="px-6 py-4 font-semibold">{b.name}</td>
                  <td className="px-6 py-4 text-gray-500">{b.phone}</td>
                  <td className="px-6 py-4">{b.reason}</td>
                  <td className="px-6 py-4">{b.date}</td>
                  <td className="px-6 py-4">{b.time_slot}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        b.status === "Confirmed"
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {b.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}