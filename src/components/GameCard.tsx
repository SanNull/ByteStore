import type { IJogo } from "../models/IJogo";
import Image from "next/image";

export default function GameCard({ jogo }: { jogo: IJogo }) {
  return (
    <article className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900 transition hover:-translate-y-1 hover:border-indigo-500">

      <div className="relative aspect-video w-full">
        <Image
          src={jogo.imagemLink}
          alt={jogo.titulo}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover"
        />
      </div>

      <div className="p-5">

        <h2 className="text-xl font-bold">
          {jogo.titulo}
        </h2>

        <p className="mt-2 text-sm text-slate-400">
          {jogo.descricao}
        </p>

        <p className="mt-4 text-2xl font-bold text-indigo-400">
          {jogo.preco.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
          })}
        </p>

        <button
          type="button"
          className="mt-4 w-full rounded-lg bg-indigo-600 py-3 hover:bg-indigo-500"
        >
          Adicionar ao carrinho
        </button>

      </div>
    </article>
  );
}