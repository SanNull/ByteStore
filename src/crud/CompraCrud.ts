
import type { ICompra } from "../models/ICompra";
import { db } from "~/server/db";

export function CompraCrud() {
  async function addCompra(compra: Omit<ICompra, "finalizada">) {
    try {
      const criado = await db.compra.upsert({
        where: {
          idComprador_idJogo: {
            idComprador: compra.idUsuario,
            idJogo: compra.idJogo,
          },
        },
        update: {},
        create: {
          idComprador: compra.idUsuario,
          idJogo: compra.idJogo,
          finalizada: false,
        },
      });

      if (criado.finalizada) {
        throw new Error("Este jogo já foi comprado.");
      }

      return criado;
    } catch (e) {
      throw new Error(String(e));
    }
  }

  async function finalizarCompra(compra: Omit<ICompra, "finalizada">) {
    const jogoComprado = await db.compra.update({
      where: {
        idComprador_idJogo: {
          idComprador: compra.idUsuario,
          idJogo: compra.idJogo,
        },
      },
      data: {
        finalizada: true,
      },
    });

    return jogoComprado;
  }

  async function cancelarCompra(compra: Omit<ICompra, "finalizada">) {
    try {
      const compraCancelada = await db.compra.deleteMany({
        where: {
          idComprador: compra.idUsuario,
          idJogo: compra.idJogo,
          finalizada: false,
        },
      });

      return compraCancelada;
    } catch (e) {
      throw new Error("Erro ao remover item: " + e);
    }
  }

  async function getCompra(dados: Omit<ICompra, "finalizada">) {
    try {
      const resultado = await db.compra.findUnique({
        where: {
          idComprador_idJogo: {
            idComprador: dados.idUsuario,
            idJogo: dados.idJogo,
          },
        },
      });

      if (resultado == null) {
        return null;
      }

      const compra: ICompra = {
        idUsuario: resultado.idComprador,
        idJogo: resultado.idJogo,
        finalizada: resultado.finalizada,
      };

      return compra;
    } catch (e) {
      throw new Error("Não foi possível encontrar a compra: " + e);
    }
  }

  async function getCompras(
    idUsuario: string,
    finalizadas: boolean = false
  ) {
    try {
      const compras = await db.compra.findMany({
        where: {
          idComprador: idUsuario,
          finalizada: finalizadas,
        },
      });

      return compras.map((c): ICompra => ({
        idUsuario: c.idComprador,
        idJogo: c.idJogo,
        finalizada: c.finalizada,
      }));
    } catch (e) {
      throw new Error("Erro ao buscar compras: " + e);
    }
  }

  // Finaliza todos os jogos pendentes do usuário de uma só vez.
  async function finalizarCarrinho(idUsuario: string) {
    return db.compra.updateMany({
      where: {
        idComprador: idUsuario,
        finalizada: false,
      },
      data: {
        finalizada: true,
      },
    });
  }

  return {
    addCompra,
    getCompra,
    getCompras,
    cancelarCompra,
    finalizarCompra,
    finalizarCarrinho,
  };
}
