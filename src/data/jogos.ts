import type { IJogo } from "../models/IJogo";

export const jogos: IJogo[] = [
  {
    id: 1,
    titulo: "Cyberpunk 2077",
    descricao: "Explore uma cidade futurista cheia de aventuras.",
    imagemLink: "/images/cyber.jpeg",
    preco: 99.90,
    categorias: ["Ação", "RPG"]
  },
  {
    id: 2,
    titulo: "Elden Ring",
    descricao: "Enfrente inimigos poderosos em um mundo aberto.",
    imagemLink: "/images/elder.jpeg",
    preco: 149.90,
    categorias: ["Aventura", "RPG"]
  },
  {
    id: 3,
    titulo: "Red Dead Redemption 2",
    descricao: "Viva uma aventura inesquecível no velho oeste.",
    imagemLink: "/images/read dead.jpeg",
    preco: 119.90,
    categorias: ["Ação", "Aventura"]
  }
];