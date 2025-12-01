// src/components/TrackList.jsx
import React from "react";

function formatTime(sec) {
  if (!sec && sec !== 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

export default function TrackList({ tracks, onPlay, currentId }) {
  return (
    <div className="divide-y divide-white/6 rounded-md overflow-hidden bg-transparent">
      {tracks.map((t, i) => (
        <div
          key={t.id}
          className={`flex items-center gap-4 p-3 hover:bg-white/4 transition ${currentId === t.id ? "bg-white/6" : "bg-transparent"}`}
        >
          <div className="w-8 text-sm text-white/60 text-right">{i + 1}</div>

          <img src={t.cover} alt={t.title} className="w-12 h-12 object-cover rounded" />

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-4">
              <div className="font-medium truncate">{t.title}</div>
            </div>
            <div className="text-sm text-white/60 truncate">{t.artist} • {t.album}</div>
          </div>

          <div className="text-sm text-white/60 w-16 text-right">{formatTime(t.duration)}</div>

          <button
            onClick={() => onPlay(t)}
            className="ml-4 p-2 rounded-full bg-white/6 hover:bg-white/10 transition"
            aria-label={`Reproduzir ${t.title}`}
          >
            {currentId === t.id ? (
              <svg width="16" height="16" viewBox="0 0 24 24">
                <rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor" />
                <rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor" />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7L8 5z" fill="currentColor" />
              </svg>
            )}
          </button>
        </div>
      ))}
    </div>
  );
}
