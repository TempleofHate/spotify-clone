// src/components/SearchBar.jsx
import React from "react";

export default function SearchBar({ value, onChange }) {
  return (
    <div className="mb-6">
      <label className="relative block">
        <span className="absolute inset-y-0 left-3 flex items-center text-white/60 pointer-events-none">
          {/* lupa SVG */}
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M21 21l-4.35-4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="11" cy="11" r="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>

        <input
          type="search"
          placeholder="Buscar músicas, artistas ou álbuns"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full pl-12 p-3 rounded bg-white/6 placeholder:text-white/50 focus:outline-none focus:ring-1 focus:ring-[#1DB954]"
        />
      </label>
    </div>
  );
}
