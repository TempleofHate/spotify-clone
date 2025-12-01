// src/App.jsx
import React, { useState } from "react";

// Layout
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import Main from "./components/Main";
import Player from "./components/Player";
import { tracks } from "./data/tracks";


// Hook de cor dominante
import useDominantColor from "./hooks/useDominantColor";

export default function App() {
  const [currentTrack, setCurrentTrack] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // Cor dominante da capa — usada no fundo dinâmico do Main e Player
  const dominantColor = useDominantColor(currentTrack?.cover);

  const handlePlay = (track) => {
    setCurrentTrack(track);
    setIsPlaying(true);
  };

  const togglePlay = () => setIsPlaying(!isPlaying);

  return (
    <div className="flex h-screen bg-black text-white overflow-hidden">

      {/* SIDEBAR ULTRA PRO */}
      <Sidebar />

      {/* ÁREA PRINCIPAL */}
      <div className="flex-1 flex flex-col overflow-hidden">

        {/* TOPBAR ULTRA PRO */}
        <Topbar />

        {/* CONTEÚDO CENTRAL */}
        <Main
          currentTrack={currentTrack}
          onPlay={handlePlay}
          dominantColor={dominantColor}
        />
      </div>

      {/* PLAYER PRO (só aparece quando há música selecionada) */}
      {currentTrack && (
        <Player
          track={currentTrack}
          isPlaying={isPlaying}
          onToggle={togglePlay}
        />
      )}
    </div>
  );
}
