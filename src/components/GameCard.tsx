"use client";

import type { IJogo } from "../models/IJogo";
import Image from "next/image";
import { useCart } from "./CartProvider";

export default function GameCard({ jogo }: { jogo: IJogo }) {
  const { adicionar } = useCart();

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-byte-border bg-byte-panel transition-all hover:-translate-y-1 hover:border-byte-blue">

      <div className="relative h-64 w-full overflow-hidden bg-byte-bg">
        <Image
          src={jogo.imagemLink}
          alt={jogo.titulo}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-contain p-3 transition-transform duration-300 motion-safe:group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h2 className="text-xl font-bold text-white">
          {jogo.titulo}
        </h2>

        {/* Categorias do jogo */}
        <div className="mt-3 flex flex-wrap gap-2">
          {jogo.categorias?.map((categoria) => (
            <span
              key={categoria}
              className="rounded-sm border border-byte-border bg-byte-bg px-2 py-1 font-mono text-xs font-bold uppercase text-byte-blue"
            >
              {categoria}
            </span>
          ))}
        </div>

        <p className="mt-3 line-clamp-3 text-sm text-byte-muted">
          {jogo.descricao}
        </p>

        <p className="mt-auto pt-4 font-mono text-2xl font-bold text-byte-orange">
          {jogo.preco.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL",
          })}
        </p>

        <button
          type="button"
          className="mt-4 w-full cursor-pointer rounded-md bg-byte-blue px-4 py-3 font-bold text-byte-bg transition-colors hover:bg-sky-300"
          onClick={() => adicionar(jogo)}
        >
          Adicionar ao carrinho
        </button>
      </div>
    </article>
  );
}