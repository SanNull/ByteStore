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
            className="fixed right-0 top-0 z-50 flex h-dvh w-full max-w-md flex-col border-l border-byte-border bg-byte-panel p-6 text-white shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4">

              <h2 className="font-mono text-2xl font-bold text-byte-blue">
                Meu carrinho
              </h2>

              <button
                type="button"
                onClick={() => setAberto(false)}
                className="cursor-pointer rounded-md border border-byte-border bg-byte-bg px-4 py-2 transition-colors hover:border-byte-blue hover:text-byte-blue"
              >
                Fechar
              </button>

            </div>

            <p className="mt-2 text-sm text-byte-muted">
              {itens.length} jogos adicionados
            </p>

            <div className="mt-6 min-h-0 flex-1 overflow-y-auto">

              {itens.length === 0 && (
                <div className="rounded-md border border-dashed border-byte-border p-8 text-center">
                  <span className="text-4xl">🛒</span>

                  <p className="mt-4 text-byte-muted">
                    Seu carrinho está vazio.
                  </p>
                </div>
              )}

              {itens.map(jogo => (
                <div
                  key={jogo.id}
                  className="mb-4 rounded-md border border-byte-border bg-byte-bg p-4"
                >
                  <h3 className="font-bold">
                    {jogo.titulo}
                  </h3>

                  <div className="mt-3 flex items-center justify-between gap-4">
                    <p className="font-mono font-bold text-byte-orange">
                      {formatarPreco(jogo.preco)}
                    </p>

                    <button
                      type="button"
                      onClick={() => remover(jogo.id)}
                      className="cursor-pointer text-sm text-red-400 transition-colors hover:text-red-300"
                    >
                      Remover
                    </button>
                  </div>
                </div>
              ))}

            </div>

            <div className="border-t border-byte-border pt-4">

              <p className="text-byte-muted">
                Total da compra
              </p>

              <p className="mt-2 font-mono text-3xl font-bold text-byte-orange">
                {formatarPreco(total)}
              </p>

              <button
                type="button"
                disabled
                className="mt-4 w-full rounded-md bg-byte-blue py-3 font-bold text-byte-bg disabled:cursor-not-allowed disabled:opacity-50"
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