// src/components/Sidebar.jsx
import React, { useState } from "react";

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [active, setActive] = useState("home");

  return (
    <aside
      className={`h-full bg-[#000000] text-white border-r border-white/10 transition-all duration-300 
      ${collapsed ? "w-20" : "w-64"}`}
    >
      {/* Botão recolher */}
      <div className="flex items-center justify-between p-4">
        {!collapsed && <h1 className="font-bold text-lg">Spotify</h1>}

        <button
          onClick={() => setCollapsed((x) => !x)}
          className="p-2 rounded hover:bg-white/10 transition"
        >
          {/* Ícone recolher */}
          <svg
            viewBox="0 0 24 24"
            className="w-5 h-5 text-white/70"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            {collapsed ? (
              <path d="M15 18l-6-6 6-6" />
            ) : (
              <path d="M9 18l6-6-6-6" />
            )}
          </svg>
        </button>
      </div>

      {/* MENU PRINCIPAL */}
      <nav className="px-3 space-y-2">
        {/* HOME */}
        <button
          onClick={() => setActive("home")}
          className={`w-full flex items-center gap-4 p-3 rounded-md transition ${
            active === "home"
              ? "bg-white/10 text-white"
              : "text-white/70 hover:text-white hover:bg-white/5"
          }`}
        >
          <svg
            viewBox="0 0 24 24"
            className="w-6 h-6"
            fill={active === "home" ? "#1DB954" : "currentColor"}
          >
            <path d="M9.5 21v-6.5h5V21h5v-9h3L12 2 1.5 12h3v9z" />
          </svg>

          {!collapsed && <span>Início</span>}
        </button>

        {/* BUSCAR */}
        <button
          onClick={() => setActive("search")}
          className={`w-full flex items-center gap-4 p-3 rounded-md transition ${
            active === "search"
              ? "bg-white/10 text-white"
              : "text-white/70 hover:text-white hover:bg-white/5"
          }`}
        >
          <svg
            viewBox="0 0 24 24"
            className="w-6 h-6"
            fill="none"
            stroke={active === "search" ? "#1DB954" : "currentColor"}
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="7" />
            <line x1="17" y1="17" x2="21" y2="21" />
          </svg>

          {!collapsed && <span>Buscar</span>}
        </button>
      </nav>

      {/* SUA BIBLIOTECA */}
      <div className="mt-4 mx-3 rounded-lg bg-[#121212] p-3 flex flex-col gap-4 h-[58%]">
        <div className="flex items-center justify-between">
          <button
            onClick={() => setActive("library")}
            className={`flex items-center gap-3 text-sm transition ${
              active === "library"
                ? "text-white"
                : "text-white/70 hover:text-white"
            }`}
          >
            <svg
              viewBox="0 0 24 24"
              className="w-6 h-6"
              fill="none"
              stroke={active === "library" ? "#1DB954" : "currentColor"}
              strokeWidth="2"
            >
              <path d="M4 19.5V4.5a1 1 0 011-1h3.6a1 1 0 011 1v15a1 1 0 01-1 1H5a1 1 0 01-1-1zm6.8 0V4.5a1 1 0 011-1h3.6a1 1 0 011 1v15a1 1 0 01-1 1H11.8a1 1 0 01-1-1zm6.8 0V4.5a1 1 0 011-1H21a1 1 0 011 1v15a1 1 0 01-1 1h-2.4a1 1 0 01-1-1z" />
            </svg>
            {!collapsed && <span>Sua Biblioteca</span>}
          </button>

          {!collapsed && (
            <button className="p-1 hover:bg-white/10 rounded">
              {/* botão + */}
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 5v14m-7-7h14" />
              </svg>
            </button>
          )}
        </div>

        {/* SCROLL INTERNO */}
        <div className="overflow-y-auto scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent pr-2 space-y-4">

          {/* Playlist fixa */}
          <div className="bg-[#1f1f1f] rounded-md p-4 hover:bg-[#262626] transition cursor-pointer group relative">
            <h4 className="font-semibold">Criar playlist</h4>
            <p className="text-white/60 text-sm">É rápido e fácil.</p>

            {/* menu três pontos */}
            <button className="absolute right-3 top-3 opacity-0 group-hover:opacity-100 transition p-1 hover:bg-white/10 rounded">
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
                <circle cx="5" cy="12" r="1.5" />
                <circle cx="12" cy="12" r="1.5" />
                <circle cx="19" cy="12" r="1.5" />
              </svg>
            </button>
          </div>

          {/* Músicas Curtidas */}
          <div className="bg-[#1f1f1f] rounded-md p-4 hover:bg-[#262626] transition cursor-pointer flex items-center gap-4 relative group">
            <div className="w-10 h-10 rounded bg-gradient-to-br from-purple-800 to-blue-500 flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="white">
                <path d="M12 21.35l-1.45-1.32C5 14 2 11 2 7.5 2 4.42 
                4.42 2 7.5 2c1.74 0 3.41 1 
                4.5 2.09C13.09 3 14.76 2 16.5 2 
                19.58 2 22 4.42 22 7.5c0 3.5-3 
                6.5-8.55 12.54L12 21.35z"></path>
              </svg>
            </div>

            <div>
              <h4 className="font-semibold">Músicas Curtidas</h4>
              <p className="text-white/60 text-sm">Playlist • 45 músicas</p>
            </div>

            {/* menu */}
            <button className="absolute right-3 top-3 opacity-0 group-hover:opacity-100 transition p-1 hover:bg-white/10 rounded">
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
                <circle cx="5" cy="12" r="1.5" />
                <circle cx="12" cy="12" r="1.5" />
                <circle cx="19" cy="12" r="1.5" />
              </svg>
            </button>
          </div>

          {/* Episódios */}
          <div className="bg-[#1f1f1f] rounded-md p-4 hover:bg-[#262626] transition cursor-pointer flex items-center gap-4 relative group">
            <div className="w-10 h-10 rounded bg-green-500 flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="black">
                <path d="M12 3a9 9 0 100 18 
                9 9 0 000-18zm4.5 9a4.5 4.5 0 01-9 
                0 4.5 4.5 0 019 0z" />
              </svg>
            </div>

            <div>
              <h4 className="font-semibold">Seus episódios</h4>
              <p className="text-white/60 text-sm">Gerencie seus podcasts</p>
            </div>

            <button className="absolute right-3 top-3 opacity-0 group-hover:opacity-100 transition p-1 hover:bg-white/10 rounded">
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
                <circle cx="5" cy="12" r="1.5" />
                <circle cx="12" cy="12" r="1.5" />
                <circle cx="19" cy="12" r="1.5" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
