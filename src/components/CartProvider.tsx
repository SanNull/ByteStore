
"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import type { IJogo } from "../models/IJogo";

interface CartContextType {
  itens: IJogo[];
  adicionar: (jogo: IJogo) => void;
  remover: (id: number) => void;
  abrirCarrinho: () => void;
}

interface RespostaCarrinho {
  itens?: IJogo[];
  erro?: string;
  mensagem?: string;
  quantidade?: number;
}

const CartContext = createContext<CartContextType | null>(null);

function formatarPreco(valor: number) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

export function CartProvider({ children }: { children: ReactNode }) {

  const { data: session, status } = useSession();
  const router = useRouter();
  const idUsuario = session?.user?.id;

  const [itens, setItens] = useState<IJogo[]>([]);
  const [aberto, setAberto] = useState(false);
  const [carregando, setCarregando] = useState(true);
  const [processando, setProcessando] = useState(false);
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState(false);

  const operacaoEmAndamento = useRef(false);
  const versaoSessao = useRef(0);

  // Carrega o carrinho salvo no banco quando o usuário entra na conta.
  useEffect(() => {
    const versao = ++versaoSessao.current;
    const controller = new AbortController();

    setItens([]);
    setAberto(false);
    setSucesso(false);
    setErro("");
    setProcessando(false);
    operacaoEmAndamento.current = false;

    if (status !== "authenticated" || !idUsuario) {
      setCarregando(status === "loading");
      return;
    }

    setCarregando(true);

    async function carregarCarrinho() {
      try {
        const resposta = await fetch("/api/carrinho", {
          cache: "no-store",
          signal: controller.signal,
        });

        const dados: RespostaCarrinho = await resposta.json();

        if (!resposta.ok) {
          throw new Error(dados.erro ?? "Erro ao carregar carrinho.");
        }

        if (versao === versaoSessao.current) {
          setItens(dados.itens ?? []);
        }
      } catch (e) {
        if (!controller.signal.aborted && versao === versaoSessao.current) {
          setErro(
            e instanceof Error ? e.message : "Erro ao carregar carrinho."
          );
        }
      } finally {
        if (!controller.signal.aborted && versao === versaoSessao.current) {
          setCarregando(false);
        }
      }
    }

    void carregarCarrinho();

    return () => {
      controller.abort();
      versaoSessao.current++;
    };
  }, [status, idUsuario]);

  // Permite fechar o carrinho e o popup utilizando a tecla Escape.
  useEffect(() => {
    function fecharComEscape(evento: KeyboardEvent) {
      if (evento.key === "Escape") {
        setAberto(false);
        setSucesso(false);
      }
    }

    window.addEventListener("keydown", fecharComEscape);

    return () => {
      window.removeEventListener("keydown", fecharComEscape);
    };
  }, []);

  // Centraliza as operações realizadas na API do carrinho.
  async function atualizarCarrinho(
    metodo: "POST" | "DELETE" | "PATCH",
    idJogo?: number
  ) {
    if (status === "loading") {
      return false;
    }

    if (status !== "authenticated" || !idUsuario) {
      router.push("/login");
      return false;
    }

    if (operacaoEmAndamento.current || carregando) {
      return false;
    }

    const versao = versaoSessao.current;

    operacaoEmAndamento.current = true;
    setProcessando(true);
    setErro("");

    try {
      const resposta = await fetch("/api/carrinho", {
        method: metodo,
        headers: {
          "Content-Type": "application/json",
        },
        body: idJogo !== undefined
          ? JSON.stringify({ idJogo })
          : undefined,
      });

      const dados: RespostaCarrinho = await resposta.json();

      if (versao !== versaoSessao.current) {
        return false;
      }

      if (resposta.status === 401) {
        setAberto(false);
        router.push("/login");
        return false;
      }

      if (!resposta.ok) {
        throw new Error(dados.erro ?? "Não foi possível atualizar o carrinho.");
      }

      setItens(dados.itens ?? []);

      return true;
    } catch (e) {
      if (versao === versaoSessao.current) {
        setErro(
          e instanceof Error ? e.message : "Ocorreu um erro inesperado."
        );
      }

      return false;
    } finally {
      if (versao === versaoSessao.current) {
        operacaoEmAndamento.current = false;
        setProcessando(false);
      }
    }
  }

  // Adiciona o jogo ao carrinho do usuário no banco.
  async function adicionar(jogo: IJogo) {
    if (status === "loading") {
      return;
    }

    if (status !== "authenticated" || !idUsuario) {
      router.push("/login");
      return;
    }

    setAberto(true);

    if (itens.some(item => item.id === jogo.id)) {
      return;
    }

    await atualizarCarrinho("POST", jogo.id);
  }

  // Remove apenas jogos que ainda não foram comprados.
  async function remover(id: number) {
    await atualizarCarrinho("DELETE", id);
  }

  function abrirCarrinho() {
    if (status === "loading") {
      return;
    }

    if (status !== "authenticated" || !idUsuario) {
      router.push("/login");
      return;
    }

    setAberto(true);
  }

  // Finaliza a compra simulada e exibe a confirmação.
  async function finalizarCompra() {
    if (itens.length === 0) {
      return;
    }

    const versao = versaoSessao.current;
    const finalizada = await atualizarCarrinho("PATCH");

    if (finalizada && versao === versaoSessao.current) {
      setAberto(false);
      setSucesso(true);
    }
  }

  const total = itens.reduce(
    (soma, jogo) => soma + jogo.preco, 0
  );

  return (
    <CartContext.Provider value={{
      itens: status === "authenticated" ? itens : [],
      adicionar,
      remover,
      abrirCarrinho
    }}>
      {children}

      {aberto && status === "authenticated" && (
        <>
          <button
            type="button"
            aria-label="Fechar carrinho"
            className="fixed inset-0 z-40 bg-black/60"
            onClick={() => setAberto(false)}
          />

          <aside
            role="dialog"
            aria-modal="true"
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
              {itens.length === 1
                ? "1 jogo adicionado"
                : `${itens.length} jogos adicionados`}
            </p>

            {erro && (
              <p
                role="alert"
                className="mt-4 rounded-md border border-red-500/50 bg-red-500/10 p-3 text-sm text-red-400"
              >
                {erro}
              </p>
            )}

            <div className="mt-6 min-h-0 flex-1 overflow-y-auto">

              {carregando && (
                <p className="text-center text-byte-muted">
                  Carregando carrinho...
                </p>
              )}

              {!carregando && itens.length === 0 && !erro && (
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
                      disabled={processando || carregando}
                      onClick={() => remover(jogo.id)}
                      className="cursor-pointer text-sm text-red-400 transition-colors hover:text-red-300 disabled:cursor-not-allowed disabled:opacity-50"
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
                disabled={itens.length === 0 || processando || carregando}
                onClick={finalizarCompra}
                className="mt-4 w-full cursor-pointer rounded-md bg-byte-blue py-3 font-bold text-byte-bg disabled:cursor-not-allowed disabled:opacity-50"
              >
                {processando ? "Processando..." : "Finalizar compra"}
              </button>

            </div>
          </aside>
        </>
      )}

      {/* Popup de confirmação da compra */}
      {sucesso && status === "authenticated" && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-6">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="titulo-confirmacao"
            className="w-full max-w-md rounded-lg border border-byte-blue bg-byte-panel p-8 text-center text-white shadow-2xl"
          >
            <div className="mb-4 text-5xl text-byte-blue">
              ✓
            </div>

            <h2
              id="titulo-confirmacao"
              className="font-mono text-2xl font-bold text-byte-blue"
            >
              Compra realizada!
            </h2>

            <p className="mt-4 text-byte-muted">
              Sua compra foi finalizada com sucesso.
              Obrigado por comprar na ByteStore!
            </p>

            <p className="mt-2 text-sm text-byte-muted">
              Esta foi uma compra simulada, sem cobrança real.
            </p>

            <button
              type="button"
              autoFocus
              onClick={() => setSucesso(false)}
              className="mt-6 w-full cursor-pointer rounded-md bg-byte-blue py-3 font-bold text-byte-bg transition-colors hover:bg-sky-300"
            >
              Continuar explorando
            </button>
          </div>
        </div>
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
