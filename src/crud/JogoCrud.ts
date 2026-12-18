import type { IJogo } from "../models/IJogo";
import { db } from "~/server/db";

export function JogoCrud() {
  async function addJogo(jogo: Omit<IJogo, "id">) {
    let categoriasObject: any = {
      create: [],
    };
    jogo.categorias.forEach((s) => {
      categoriasObject.create.push({
        categoria: {
          connectOrCreate: {
            where: { nome: s },
            create: {
              nome: s,
            },
          },
        },
      });
    });
    try {
      const criado = await db.jogo.create({
        data: {
          titulo: jogo.titulo,
          descricao: jogo.descricao,
          imagemLink: jogo.imagemLink,
          preco: jogo.preco,
          categorias: categoriasObject,
        },
      });
      return criado;
    } catch (e) {
      throw new Error("Não foi possível cadastrar usuário: " + e);
    }
  }

  async function updateJogo(dados: IJogo) {
    const updatedJogo = await db.jogo.update({
      where: { id: dados.id },
      data: {
        titulo: dados.titulo,
        descricao: dados.descricao,
        imagemLink: dados.imagemLink,
        preco: dados.preco,
      },
    });
    return updatedJogo;
  }

  async function removerJogo(id: number) {
    try {
      const jogoRemovido = await db.jogo.delete({
        where: { id: id },
      });
      if (jogoRemovido) {
        return jogoRemovido;
      }
    } catch (e) {
      throw Error("Erro ao remover item:  " + e);
    }
  }

  async function getJogo(idJogo: number) {
    try {
      const resultado = await db.jogo.findUnique({
        where: { id: idJogo },
      });

      if (resultado == null) {
        return null;
      }
      return resultado as IJogo;
    } catch (e) {
      throw new Error("Não foi encontrar jogo: " + e);
    }
  }

  async function getJogos(): Promise<IJogo[]> {
    const registros = await db.jogo.findMany({
      include: {
        categorias: {
          include: {
            categoria: true
          }
        }
      }
    });

    return registros.map((jogo) => ({
      id: jogo.id,
      titulo: jogo.titulo,
      descricao: jogo.descricao,
      imagemLink: jogo.imagemLink,
      preco: jogo.preco,
      categorias: jogo.categorias.map(
        (item) => item.categoria.nome
      )
    }));
  }

  return { addJogo, getJogo, getJogos, removerJogo, updateJogo };
}
