// src/components/PlaylistCard.jsx
import { motion } from "framer-motion";

export default function PlaylistCard({ cover, title, description, onClick }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -4 }}
      transition={{ type: "spring", stiffness: 180, damping: 12 }}
      className="relative group bg-[#181818] hover:bg-[#242424] transition rounded-lg overflow-hidden cursor-pointer"
      onClick={onClick}
    >
      <img src={cover} className="w-full h-44 object-cover" alt="" />

      <div className="p-4">
        <h3 className="font-semibold text-lg truncate">{title}</h3>
        <p className="text-sm text-white/60 line-clamp-2">{description}</p>
      </div>

      {/* Botão de play flutuante */}
      <motion.button
        initial={{ opacity: 0, y: 10 }}
        whileHover={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="absolute right-4 bottom-16 bg-[#1DB954] p-4 rounded-full shadow-xl"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="black">
          <path d="M8 5v14l11-7z" />
        </svg>
      </motion.button>
    </motion.div>
  );
}
