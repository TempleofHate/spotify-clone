import React from "react";
import { motion } from "framer-motion";

export default function CategoryCarousel({ categories }) {
  return (
    <div className="overflow-x-auto whitespace-nowrap scrollbar-thin scrollbar-thumb-white/10 pb-4">
      {categories.map((c) => (
        <motion.div
          key={c.id}
          whileHover={{ scale: 1.07 }}
          className="inline-block w-40 h-40 mr-4 rounded-lg p-4 cursor-pointer"
          style={{
            backgroundColor: c.color,
            backgroundImage: `url(${c.cover})`,
            backgroundSize: "cover",
            backgroundBlendMode: "overlay",
          }}
        >
          <p className="font-bold text-lg">{c.name}</p>
        </motion.div>
      ))}
    </div>
  );
}
