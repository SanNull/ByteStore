import type { ICompra } from "../models/ICompra";
import { db } from "~/server/db";

export function CompraCrud() {
  async function addCompra(compra: Omit<ICompra, "finalizada">) {
    try {
      const criado = await db.compra.create({
        data:{
        idComprador: compra.idUsuario,
        idJogo: compra.idJogo
      }
      });
      return criado;
    } catch (e) {
      throw new Error(String(e));
    }
  }

  async function finalizarCompra(compra: Omit<ICompra, "finalizada">) {
    const jogoComprado = await db.compra.update({
      where: {
         idComprador: compra.idUsuario, idJogo: compra.idJogo 
      },
      data: {
        finalizada: true
      }
    })
    return jogoComprado;
  }

  async function cancelarCompra(compra: Omit<ICompra, "finalizada">) {
    try {
      const compraCancelada = await db.compra.delete( { where: {
        idComprador: compra.idUsuario, idJogo: compra.idJogo
      }})
      if (compraCancelada) {
        return compraCancelada;
      }
    } catch (e) {
      throw Error("Erro ao remover item:  " + e);
    }
  }

  async function getCompra(dados: Omit<ICompra, "finalizada">) {
    try {
      const resultado = await db.compra.findUnique({
        where: {
          idComprador: dados.idUsuario, idJogo: dados.idJogo ,
        },
      });

      if (resultado == null) {
        return null;
      }
      let compra: ICompra = {
        idUsuario: resultado.idComprador,
        idJogo: resultado.idJogo,
        finalizada: resultado.finalizada,
      };
      return compra;
    } catch (e) {
      throw new Error("Não foi encontrar a compra: " + e);
    }
  }

  async function getCompras(idUsuario: string, finalizadas: boolean = false) {
    try {
      const compras = await db.compra.findMany({
        where: {
          idComprador: idUsuario,
        },
      });

      return compras.map((c: any) => {
        var compra: ICompra = {
          idUsuario: c.idComprador,
          idJogo: c.idJogo,
          finalizada: c.finalizada,
        };
        return compra;
      });
    } catch (e) {
      console.log("Error " + e);
    }
  }

  return { addCompra, getCompra, getCompras, cancelarCompra, finalizarCompra };
}
