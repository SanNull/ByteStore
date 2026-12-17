"use client";

import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";
import type { IJogo } from "../models/IJogo";

interface CartContextType {
  itens: IJogo[];
  adicionar: (jogo: IJogo) => void;
  remover: (id: number) => void;
  abrirCarrinho: () => void;
}

const CartContext = createContext<CartContextType | null>(null);

function formatarPreco(valor: number) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

export function CartProvider({ children }: { children: ReactNode }) {

  const [itens, setItens] = useState<IJogo[]>([]);
  const [aberto, setAberto] = useState(false);

  function adicionar(jogo: IJogo) {
    setItens(lista => {
      if (lista.some(item => item.id === jogo.id)) {
        return lista;
      }

      return [...lista, jogo];
    });

    setAberto(true);
  }

  function remover(id: number) {
    setItens(lista => lista.filter(item => item.id !== id));
  }

  function abrirCarrinho() {
    setAberto(true);
  }

  const total = itens.reduce(
    (soma, jogo) => soma + jogo.preco, 0
  );

  return (
    <CartContext.Provider value={{
      itens,
      adicionar,
      remover,
      abrirCarrinho
    }}>
      {children}

      {aberto && (
        <>
          <button
            type="button"
            aria-label="Fechar carrinho"
            className="fixed inset-0 z-40 bg-black/60"
            onClick={() => setAberto(false)}
          />

          <aside
            aria-label="Meu carrinho"
            className="fixed right-0 top-0 z-50 flex h-dvh w-full max-w-md flex-col bg-slate-900 p-6 text-white shadow-2xl"
          >
            <div className="flex items-center justify-between">

              <h2 className="text-2xl font-bold">
                Meu carrinho
              </h2>

              <button
                onClick={() => setAberto(false)}
                className="cursor-pointer rounded-lg bg-slate-800 px-4 py-2"
              >
                Fechar
              </button>

            </div>

            <p className="mt-2 text-slate-400">
              {itens.length} jogos adicionados
            </p>

            <div className="mt-6 flex-1 overflow-y-auto">

              {itens.length === 0 && (
                <p className="text-slate-400">
                  Seu carrinho está vazio.
                </p>
              )}

              {itens.map(jogo => (
                <div
                  key={jogo.id}
                  className="mb-4 rounded-lg border border-slate-700 p-4"
                >
                  <h3 className="font-bold">
                    {jogo.titulo}
                  </h3>

                  <p className="mt-2 text-indigo-400">
                    {formatarPreco(jogo.preco)}
                  </p>

                  <button
                    onClick={() => remover(jogo.id)}
                    className="mt-2 cursor-pointer text-sm text-red-400 hover:text-red-300"
                  >
                    Remover
                  </button>
                </div>
              ))}

            </div>

            <div className="border-t border-slate-700 pt-4">

              <p className="text-slate-400">
                Total da compra
              </p>

              <p className="mt-2 text-3xl font-bold text-indigo-400">
                {formatarPreco(total)}
              </p>

              <button
                disabled
                className="mt-4 w-full rounded-lg bg-indigo-600 py-3 font-bold disabled:opacity-50"
              >
                Finalizar compra
              </button>

            </div>
          </aside>
        </>
      )}

    </CartContext.Provider>
  );
}

export function useCart() {
  const contexto = useContext(CartContext);

  if (!contexto) {
    throw new Error("CartProvider não encontrado");
  }

  return contexto;
}