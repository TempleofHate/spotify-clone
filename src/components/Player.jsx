// src/components/Player.jsx
import React, { useRef, useEffect, useState } from "react";

function formatTime(sec) {
  if (!sec && sec !== 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

export default function Player({ track, isPlaying, onToggle, onNext, onPrev }) {
  const audioRef = useRef(null);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [seeking, setSeeking] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = volume;
  }, [volume]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleLoaded = () => {
      setDuration(audio.duration || 0);
    };
    const handleTime = () => {
      setCurrent(audio.currentTime);
    };
    const handleEnd = () => {
      setCurrent(0);
      if (onNext) onNext();
    };

    audio.addEventListener("loadedmetadata", handleLoaded);
    audio.addEventListener("timeupdate", handleTime);
    audio.addEventListener("ended", handleEnd);

    // autoplay if necessary
    if (isPlaying) {
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }

    return () => {
      audio.removeEventListener("loadedmetadata", handleLoaded);
      audio.removeEventListener("timeupdate", handleTime);
      audio.removeEventListener("ended", handleEnd);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [track, isPlaying]);

  function handleSeek(e) {
    const audio = audioRef.current;
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const ratio = Math.max(0, Math.min(1, clickX / rect.width));
    if (audio && duration) {
      audio.currentTime = ratio * duration;
      setCurrent(audio.currentTime);
    }
  }

  function handleProgressChange(e) {
    const value = Number(e.target.value);
    const audio = audioRef.current;
    if (audio && duration) {
      audio.currentTime = (value / 100) * duration;
      setCurrent(audio.currentTime);
    }
  }

  return (
    <div className="h-28 bg-[#181818] border-t border-white/10 flex items-center justify-between px-6">
      <audio ref={audioRef} src={track?.url} preload="metadata" />

      {/* ESQUERDA: capa + info */}
      <div className="flex items-center gap-4 w-1/3 min-w-[220px]">
        <img
          src={track?.cover}
          alt={track?.title}
          className="w-14 h-14 rounded object-cover shadow-md"
        />
        <div className="truncate">
          <div className="font-semibold truncate">{track?.title ?? "Nenhuma faixa"}</div>
          <div className="text-sm text-white/60 truncate">{track?.artist ?? ""}</div>
        </div>
      </div>

      {/* CENTRO: controles + progresso */}
      <div className="flex flex-col items-center gap-2 w-1/2">
        <div className="flex items-center gap-4">
          <button
            onClick={onPrev}
            className="p-2 rounded-full hover:bg-white/5 transition"
            aria-label="Anterior"
          >
            {/* Prev SVG */}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-white/80">
              <path d="M6 6v12l8.5-6L6 6z" fill="currentColor"></path>
              <path d="M19 6v12h-2V6h2z" fill="currentColor"></path>
            </svg>
          </button>

          <button
            onClick={onToggle}
            className="w-12 h-12 flex items-center justify-center rounded-full bg-white text-black shadow"
            aria-label={isPlaying ? "Pausar" : "Reproduzir"}
          >
            {isPlaying ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor" />
                <rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor" />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M8 5v14l11-7L8 5z" fill="currentColor" />
              </svg>
            )}
          </button>

          <button
            onClick={onNext}
            className="p-2 rounded-full hover:bg-white/5 transition"
            aria-label="Próxima"
          >
            {/* Next SVG */}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-white/80">
              <path d="M16 6v12l-8.5-6L16 6z" fill="currentColor"></path>
              <path d="M5 6v12h2V6H5z" fill="currentColor"></path>
            </svg>
          </button>
        </div>

        {/* progress */}
        <div className="w-full px-6">
          <div className="flex items-center gap-3 text-xs text-white/60">
            <div className="w-10 text-right">{formatTime(current)}</div>

            <div
              className="flex-1 h-1 rounded bg-white/10 relative cursor-pointer"
              onClick={handleSeek}
              onMouseDown={() => setSeeking(true)}
              onMouseUp={() => setSeeking(false)}
            >
              <div
                className="h-1 bg-white rounded"
                style={{ width: duration ? `${(current / duration) * 100}%` : "0%" }}
              />
            </div>

            <div className="w-10 text-left">{formatTime(duration)}</div>
          </div>

          {/* fallback input (accessible) */}
          <input
            type="range"
            min="0"
            max="100"
            value={duration ? (current / duration) * 100 : 0}
            onChange={handleProgressChange}
            className="w-full appearance-none bg-transparent h-0"
            aria-hidden
          />
        </div>
      </div>

      {/* DIREITA: volume / dispositivo */}
      <div className="flex items-center gap-4 w-1/4 justify-end min-w-[220px]">
        <div className="flex items-center gap-2 text-sm text-white/60">
          {/* Volume icon */}
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-white/80">
            <path d="M5 9v6h4l5 4V5L9 9H5z" fill="currentColor"></path>
          </svg>

          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            className="w-24"
          />
        </div>

        <div className="text-white/60 text-sm">Navegador</div>
      </div>
    </div>
  );
}
