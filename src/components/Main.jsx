import React, { useState } from "react";
import PlaylistCard from "./PlaylistCard";
import TrackList from "./TrackList";
import SearchBar from "./SearchBar";
import CategoryCarousel from "./CategoryCarousel";
import { playlists, tracks, categories } from "../data/database";

export default function Main({ currentTrack, onPlay, dominantColor }) {
  const [search, setSearch] = useState("");

  const filteredTracks = tracks.filter((t) =>
    t.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main
      className="flex-1 overflow-y-scroll p-8 relative"
      style={{
        background: `linear-gradient(180deg, rgba(${dominantColor.join(
          ","
        )},0.4) 0%, #121212 40%)`
      }}
    >
      <h1 className="text-4xl font-bold mb-8">Boas-vindas!</h1>

      <SearchBar value={search} onChange={setSearch} />

      {/* Carrossel ULTRA PRO */}
      <h2 className="text-2xl font-semibold mb-4">Navegue por categorias</h2>
      <CategoryCarousel categories={categories} />

      {/* Playlists */}
      <h2 className="text-2xl font-semibold mb-4 mt-10">Playlists para você</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
        {playlists.map((p) => (
          <PlaylistCard key={p.id} {...p} />
        ))}
      </div>

      {/* Músicas */}
      <h2 className="text-2xl font-semibold mb-4">Reproduções</h2>
      <TrackList
        tracks={filteredTracks}
        currentId={currentTrack?.id}
        onPlay={onPlay}
      />
    </main>
  );
}
