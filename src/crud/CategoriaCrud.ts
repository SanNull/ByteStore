import type { ICategoria } from "~/models/ICategoria";
import { db } from "~/server/db";

export function CategoriaCrud() {
  async function addCategoria(nome: string) {
    try {
      let createdRecord = await db.categoria.create({
        data: { nome: nome },
      });
      return createdRecord;
    } catch (e) {
      console.log(e);
    }
  }

  async function getCategoriaByNome(nome: string) {
    try {
      let queriedRecord = await db.categoria.findFirst({
        where: { nome: nome },
      });
      return queriedRecord;
    } catch (e) {
      console.log(e);
    }
  }

  async function getCategoriasByJogo(jogoId: number) {
    try {
      let records = await db.categoria.findMany({
        where: {
          jogos: {
            every: {
              idJogo: jogoId,
            },
          },
        },
      });
      return records as ICategoria[];
    } catch (e) {
      console.log(e);
    }
  }
}
