"use client";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { jogos } from "../../data/jogos";
import { useState } from "react";
import type { IJogo } from "../../models/IJogo";

export default function AdminPage() {
  const [listaJogos, setListaJogos] = useState<IJogo[]>(jogos);

  const [mostrarFormulario, setMostrarFormulario] = useState(false);

  const [jogoEditando, setJogoEditando] = useState<IJogo | null>(null);
  return (
    <div className="flex min-h-screen flex-col bg-slate-950 text-white">
      <Navbar />

      <main className="flex-1 p-4 md:p-10">
        <h1 className="text-4xl font-bold">Painel administrativo</h1>

        <p className="mt-2 text-slate-400">Gerencie os jogos da ByteStore.</p>

        <div className="mt-8 rounded-xl bg-slate-900 p-6">
          <p className="text-slate-400">Jogos cadastrados</p>

          <p className="mt-2 text-4xl font-bold text-indigo-400">
            {listaJogos.length}
          </p>
        </div>

        <section className="mt-10">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-2xl font-bold">Gerenciar jogos</h2>
            <button
              onClick={() => {
                setJogoEditando(null);
                setMostrarFormulario(true);
              }}
              className="cursor-pointer rounded-lg bg-indigo-600 px-5 py-3 hover:bg-indigo-500"
            >
              + Novo jogo
            </button>
            +
          </div>
          {mostrarFormulario && (
            <form
              key={jogoEditando?.id ?? "novo"}
              className="mb-8 space-y-4 rounded-xl border border-slate-800 bg-slate-900 p-6"
              onSubmit={(event) => {
                event.preventDefault();

                const dados = new FormData(event.currentTarget);
                const getTexto = (campo: string): string => {
                  const valor = dados.get(campo);

                  return typeof valor === "string" ? valor : "";
                };
                const novoJogo: IJogo = {
                  id:
                    jogoEditando?.id ??
                    Math.max(0, ...listaJogos.map((j) => j.id)) + 1,

                  titulo: getTexto("titulo").trim(),

                  descricao: getTexto("descricao"),

                  imagemLink: getTexto("imagemLink"),

                  preco: Number(getTexto("preco")),

                  categorias: getTexto("categorias")
                    .split(",")
                    .map((c) => c.trim())
                    .filter(Boolean),
                };

                if (jogoEditando) {
                  setListaJogos(
                    listaJogos.map((j) =>
                      j.id === novoJogo.id ? novoJogo : j,
                    ),
                  );
                } else {
                  setListaJogos([...listaJogos, novoJogo]);
                }

                setMostrarFormulario(false);
                setJogoEditando(null);
              }}
            >
              <h2 className="text-2xl font-bold">
                {jogoEditando ? "Editar jogo" : "Cadastrar jogo"}
              </h2>

              <label className="block">
                Título
                <input
                  name="titulo"
                  defaultValue={jogoEditando?.titulo}
                  required
                  className="mt-1 w-full rounded-lg bg-slate-800 p-3"
                />
              </label>

              <label className="block">
                Descrição
                <textarea
                  name="descricao"
                  defaultValue={jogoEditando?.descricao}
                  required
                  className="mt-1 w-full rounded-lg bg-slate-800 p-3"
                />
              </label>

              <label className="block">
                Caminho da imagem
                <input
                  name="imagemLink"
                  defaultValue={jogoEditando?.imagemLink}
                  placeholder="/images/cyber.jpeg"
                  required
                  className="mt-1 w-full rounded-lg bg-slate-800 p-3"
                />
              </label>

              <label className="block">
                Preço
                <input
                  name="preco"
                  type="number"
                  step="0.01"
                  min="0"
                  defaultValue={jogoEditando?.preco}
                  required
                  className="mt-1 w-full rounded-lg bg-slate-800 p-3"
                />
              </label>

              <label className="block">
                Categorias (separadas por vírgula)
                <input
                  name="categorias"
                  defaultValue={jogoEditando?.categorias.join(", ")}
                  placeholder="Ação, Aventura, RPG"
                  required
                  className="mt-1 w-full rounded-lg bg-slate-800 p-3"
                />
              </label>

              <div className="flex gap-4">
                <button
                  type="submit"
                  className="cursor-pointer rounded-lg bg-indigo-600 px-6 py-3"
                >
                  Salvar jogo
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setMostrarFormulario(false);
                    setJogoEditando(null);
                  }}
                  className="cursor-pointer rounded-lg bg-slate-700 px-6 py-3"
                >
                  Cancelar
                </button>
              </div>
            </form>
          )}

          <div className="overflow-x-auto rounded-xl bg-slate-900">
            <table className="w-full text-left">
              <thead className="bg-slate-800">
                <tr>
                  <th className="p-4">ID</th>
                  <th className="p-4">Título</th>
                  <th className="p-4">Preço</th>
                  <th className="p-4">Categorias</th>
                  <th className="p-4">Ações</th>
                </tr>
              </thead>

              <tbody>
                {listaJogos.map((jogo) => (
                  <tr key={jogo.id} className="border-t border-slate-800">
                    <td className="p-4">{jogo.id}</td>

                    <td className="p-4">{jogo.titulo}</td>

                    <td className="p-4">
                      {jogo.preco.toLocaleString("pt-BR", {
                        style: "currency",
                        currency: "BRL",
                      })}
                    </td>

                    <td className="p-4">{jogo.categorias.join(", ")}</td>
                    <td className="p-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            setJogoEditando(jogo);
                            setMostrarFormulario(true);
                          }}
                          className="cursor-pointer rounded-lg bg-indigo-600 px-4 py-2 hover:bg-indigo-500"
                        >
                          Editar
                        </button>

                        <button
                          onClick={() => {
                            if (window.confirm("Deseja excluir este jogo?")) {
                              setListaJogos(
                                listaJogos.filter(
                                  (item) => item.id !== jogo.id,
                                ),
                              );
                            }
                          }}
                          className="cursor-pointer rounded-lg bg-red-600 px-4 py-2 hover:bg-red-500"
                        >
                          Excluir
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
