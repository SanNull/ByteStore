import { db } from "../prisma/db";
import { ISessao } from "../models/ISessao";

export function SessaoCrud(){

        async function getSessao(id: string){
            try{
                const resultado = await db.orm.public.Sessao.where({
                    id: id
                }).first()
    
                if (resultado == null){
                    return null
                }
                let sessao : ISessao = {
                    id: resultado.id,
                    tokenSessao: resultado.tokenSessao,
                    expiraEm: resultado.expiraEm,
                    userId: resultado.userId,
                }
                return sessao
            }
            catch(e) {
                throw new Error("Não foi encontrar sessao: " + e)
            }
        }

        async function addSessao(sessao: Omit<ISessao, "id">){
                try{
                    const criado = await db.orm.public.Sessao.create({
                    tokenSessao: sessao.tokenSessao,
                    expiraEm: sessao.expiraEm,
                    userId: sessao.userId,
                    })
                    return criado 
                }
                catch (e){
                    throw new Error("Não foi possível adicionar sessao: " + e)
                }
            }

            return {addSessao, getSessao}
}