// src/App.jsx
import React, { useEffect, useState } from "react";
import { TripCard } from "./components/TripCard";
import { appendUniqueKeyword } from "./utils/text";

const API_BASE_URL = "http://localhost:4001/trips";

export function App() {
  const [keyword, setKeyword] = useState("");
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchTrips() {
      setLoading(true);
      setError(null);
      try {
        const query = encodeURIComponent(keyword.trim());
        const res = await fetch(`${API_BASE_URL}?keywords=${query}`, {
          signal: controller.signal,
        });
        if (!res.ok) {
          throw new Error("ไม่สามารถดึงข้อมูลสถานที่ท่องเที่ยวได้");
        }
        const json = await res.json();
        setTrips(Array.isArray(json.data) ? json.data : []);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    }

    fetchTrips();
    return () => controller.abort();
  }, [keyword]);

  const handleTagClick = (tag) => {
    setKeyword((prev) => appendUniqueKeyword(prev, tag));
  };

  return (
    <main className="min-h-screen bg-slate-50 py-10 px-4">
      <div className="max-w-3xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-extrabold text-sky-500 tracking-tight">
            เที่ยวไหนดี
          </h1>
        </header>

        <section className="mb-8">
          <label
            htmlFor="search-input"
            className="block text-sm font-medium text-slate-700 mb-2"
          >
            ค้นหาที่เที่ยว
          </label>
          <input
            id="search-input"
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="หาที่เที่ยวแล้วไปกัน ..."
            className="w-full border-b-2 border-slate-300 focus:border-sky-500 bg-transparent py-2.5 px-1 text-center text-slate-800 placeholder:text-slate-400 focus:outline-none transition"
          />
        </section>

        {loading && (
          <p className="text-center text-slate-500 py-8">กำลังโหลดข้อมูล...</p>
        )}

        {error && (
          <p className="text-center text-red-500 py-8">{error}</p>
        )}

        {!loading && !error && trips.length === 0 && (
          <p className="text-center text-slate-500 py-8">
            ไม่พบสถานที่ท่องเที่ยวที่ตรงกับคำค้นหา
          </p>
        )}

        <section className="space-y-6">
          {trips.map((trip) => (
            <TripCard key={trip.eid} trip={trip} onTagClick={handleTagClick} />
          ))}
        </section>
      </div>
    </main>
  );
}

export default App;
