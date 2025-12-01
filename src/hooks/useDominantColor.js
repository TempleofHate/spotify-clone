// src/hooks/useDominantColor.js
import { useState, useEffect } from "react";
import ColorThief from "colorthief";

export default function useDominantColor(imageUrl) {
  const [color, setColor] = useState([30, 215, 96]); // verde Spotify padrão

  useEffect(() => {
    if (!imageUrl) return;

    const img = new Image();
    img.crossOrigin = "Anonymous";
    img.src = imageUrl;

    img.onload = () => {
      try {
        const thief = new ColorThief();
        const col = thief.getColor(img);
        setColor(col);
      } catch (err) {
        console.log("Erro ao extrair cor:", err);
      }
    };
  }, [imageUrl]);

  return color;
}
