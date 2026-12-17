import React, { useState } from "react";
import { truncateText } from "../utils/text";

export function TripCard({ trip, onTagClick }) {
  const [copied, setCopied] = useState(false);

  const photos = Array.isArray(trip.photos) ? trip.photos : [];
  const tags = Array.isArray(trip.tags) ? trip.tags : [];
  const heroPhoto = photos[0] || "";
  const subPhotos = photos.slice(1, 4);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(trip.url);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = trip.url;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <article className="flex flex-col md:flex-row gap-5 bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:shadow-md transition">
      <div className="w-full md:w-64 h-48 shrink-0 overflow-hidden rounded-lg bg-slate-100">
        {heroPhoto && (
          <img
            src={heroPhoto}
            alt={trip.title}
            className="w-full h-full object-cover"
          />
        )}
      </div>

      <div className="flex-1 flex flex-col justify-between">
        <div>
          <a
            href={trip.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-lg font-bold text-slate-900 hover:text-blue-600 transition"
          >
            {trip.title}
          </a>

          <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
            {truncateText(trip.description, 100)}
          </p>

          <div className="flex flex-wrap items-center gap-2 mt-3 text-xs text-slate-500">
            <span>หมวดหมู่</span>
            {tags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => onTagClick(tag)}
                className="underline hover:text-blue-600 cursor-pointer"
              >
                {tag}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2.5 mt-3">
            {subPhotos.map((photoUrl, idx) => (
              <img
                key={`${trip.eid}-sub-${idx}`}
                src={photoUrl}
                alt={`${trip.title} ${idx + 2}`}
                className="w-14 h-14 rounded-md object-cover bg-slate-100 border border-slate-200"
              />
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between mt-4 pt-2">
          <a
            href={trip.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-blue-600 hover:underline"
          >
            อ่านต่อ
          </a>

          <button
            type="button"
            onClick={handleCopyLink}
            title="คัดลอกลิงก์"
            aria-label="คัดลอกลิงก์"
            className="w-9 h-9 rounded-full bg-blue-500 hover:bg-blue-600 text-white flex items-center justify-center shadow-sm transition cursor-pointer"
          >
            {copied ? "✓" : "🔗"}
          </button>
        </div>
      </div>
    </article>
  );
}
