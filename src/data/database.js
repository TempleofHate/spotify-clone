// src/data/database.js

export const playlists = [
  {
    id: 1,
    title: "Top Hits Brasil",
    cover: "https://images.unsplash.com/photo-1493225255756-d9584f8606e9?w=600&auto=format&fit=crop&q=60",
    description: "As músicas mais tocadas do Brasil hoje."
  },
  {
    id: 2,
    title: "Lofi Beats",
    cover: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=600&auto=format&fit=crop&q=60",
    description: "Beats perfeitos para relaxar e estudar."
  },
  {
    id: 3,
    title: "Pop Mix 2025",
    // Link corrigido: Imagem colorida de festival/luzes
    cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600&auto=format&fit=crop&q=60", 
    description: "Os hits pop mais quentes do momento."
  },
  {
    id: 4,
    title: "Rock Clássico",
    cover: "https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=600&auto=format&fit=crop&q=60",
    description: "As maiores lendas do rock."
  },
  {
    id: 5,
    title: "Trap Brasil",
    // Link corrigido: Estética urbana/noturna (neon)
    cover: "https://images.unsplash.com/photo-1496337589254-7e19d01cec44?w=600&auto=format&fit=crop&q=60",
    description: "Os maiores nomes do trap nacional."
  },
];

// O restante do arquivo (categories) pode manter igual se estiver funcionando.
export const categories = [
  {
    id: 1,
    name: "Para Estudar",
    cover: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600&auto=format&fit=crop",
    color: "#4b4ded"
  },
  {
    id: 2,
    name: "Para Treinar",
    cover: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&auto=format&fit=crop",
    color: "#e84393"
  },
  {
    id: 3,
    name: "Gaming",
    cover: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&auto=format&fit=crop",
    color: "#0984e3"
  },
  {
    id: 4,
    name: "Relaxar",
    cover: "https://images.unsplash.com/photo-1516280440614-6697288d5d38?w=600&auto=format&fit=crop",
    color: "#00b894"
  },
  {
    id: 5,
    name: "Meditação",
    cover: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&auto=format&fit=crop",
    color: "#6c5ce7"
  }
];

export const tracks = [];