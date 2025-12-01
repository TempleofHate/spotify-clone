// src/components/Topbar.jsx
import React, { useState, useEffect } from "react";

export default function Topbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 10);
    }
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`
        sticky top-0 z-30 px-6 py-4 flex items-center justify-between
        transition-all duration-300
        ${scrolled ? "bg-[#121212]/90 backdrop-blur-md" : "bg-transparent"}
      `}
    >
      {/* VOLTAR / AVANÇAR */}
      <div className="flex items-center gap-3">
        {/* Voltar */}
        <button className="p-2 rounded-full bg-black/40 hover:bg-black/60 transition">
          <svg viewBox="0 0 24 24" className="w-5 h-5 text-white">
            <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" fill="none" />
          </svg>
        </button>

        {/* Avançar */}
        <button className="p-2 rounded-full bg-black/40 hover:bg-black/60 transition">
          <svg viewBox="0 0 24 24" className="w-5 h-5 text-white">
            <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" fill="none" />
          </svg>
        </button>
      </div>

      {/* DIREITA */}
      <div className="flex items-center gap-4">
        {/* Botão Premium */}
        <button className="text-sm font-semibold bg-white text-black px-4 py-2 rounded-full hover:scale-105 transition">
          Assinar Premium
        </button>

        {/* Perfil */}
        <button className="flex items-center gap-2 bg-black/40 hover:bg-black/60 px-3 py-1 rounded-full transition">
          <img
            src="https://i.pravatar.cc/40"
            className="w-8 h-8 rounded-full"
            alt="Perfil"
          />
          <span className="text-sm font-medium">Você</span>
          <svg viewBox="0 0 24 24" className="w-4 h-4">
            <path
              d="M6 9l6 6 6-6"
              stroke="white"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>
    </header>
  );
}
