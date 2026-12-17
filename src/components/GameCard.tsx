"use client";
import type { IJogo } from "../models/IJogo";
import Image from "next/image";
import { useCart } from "./CartProvider";

export default function GameCard({ jogo }: { jogo: IJogo }) {const { adicionar } = useCart();
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-slate-800 bg-slate-900 transition hover:-translate-y-1 hover:border-indigo-500">
      <div className="relative h-64 w-full bg-slate-950">
        <Image
          src={jogo.imagemLink}
          alt={jogo.titulo}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-contain"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h2 className="text-xl font-bold">{jogo.titulo}</h2>

        <p className="mt-2 line-clamp-3 text-sm text-slate-400">
          {jogo.descricao}
        </p>

        <p className="mt-auto pt-4 text-2xl font-bold text-indigo-400">
          {jogo.preco.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL",
          })}
        </p>

        <button
          type="button"
          className="mt-4 w-full rounded-lg bg-indigo-600 py-3 hover:bg-indigo-500"
          onClick={() => adicionar(jogo)}
        >
          Adicionar ao carrinho
        </button>
      </div>
    </article>
  );
}