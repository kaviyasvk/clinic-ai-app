import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="bg-blue-600 text-white px-8 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">🏥 City Care Clinic</h1>
        <Link href="/dashboard">
          <button className="bg-white text-blue-600 px-4 py-2 rounded-lg font-semibold hover:bg-blue-50">
            View Bookings
          </button>
        </Link>
      </nav>

      {/* Hero */}
      <section className="bg-blue-50 px-8 py-20 text-center">
        <h2 className="text-4xl font-bold text-blue-800 mb-4">
          Book Your Appointment Instantly
        </h2>
        <p className="text-lg text-gray-600 mb-8">
          Call our AI receptionist Maya 24/7 — no waiting, no hold music.
        </p>
        <div className="bg-white inline-block px-8 py-6 rounded-2xl shadow-lg">
          <p className="text-gray-500 mb-2">Call us now</p>
          <p className="text-3xl font-bold text-blue-600">📞 +91 98765 43210</p>
          <p className="text-sm text-gray-400 mt-2">Maya will assist you instantly</p>
        </div>
      </section>

      {/* How it works */}
      <section className="px-8 py-16 text-center">
        <h3 className="text-2xl font-bold text-gray-800 mb-12">How It Works</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="p-6 border rounded-xl shadow-sm">
            <p className="text-4xl mb-4">📞</p>
            <h4 className="font-bold text-lg mb-2">1. Call Maya</h4>
            <p className="text-gray-500">Our AI receptionist answers instantly, any time of day.</p>
          </div>
          <div className="p-6 border rounded-xl shadow-sm">
            <p className="text-4xl mb-4">📋</p>
            <h4 className="font-bold text-lg mb-2">2. Share Details</h4>
            <p className="text-gray-500">Tell Maya your name, reason for visit, and preferred time.</p>
          </div>
          <div className="p-6 border rounded-xl shadow-sm">
            <p className="text-4xl mb-4">✅</p>
            <h4 className="font-bold text-lg mb-2">3. Get Confirmed</h4>
            <p className="text-gray-500">Your appointment is booked and confirmed immediately.</p>
          </div>
        </div>
      </section>
    </main>
  );
}