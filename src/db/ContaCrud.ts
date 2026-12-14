import { db } from "../prisma/db";
import { IConta } from "../models/IConta";

export function ContaCrud(){

        async function getConta(id: string){
            try{
                const resultado = await db.orm.public.Conta.where({
                    id: id
                }).first()
    
                if (resultado == null){
                    return null
                }
                let conta : IConta = {
                    id: resultado.id,
                    userId: resultado.userId,
                    tipo: resultado.tipo,
                    provedor: resultado.provedor,
                    provedorContaId: resultado.provedorContaId,
                    tokenAcesso: resultado.tokenAcesso,
                    tokenRefresh: resultado.tokenRefresh,
                    tokenTipo: resultado.tokenTipo,
                    idToken: resultado.idToken,
                    estadoSessao: resultado.estadoSessao,
                    expiraEm: resultado.expiraEm,
                    escopo: resultado.escopo,
                    refreshExpirarTokenEm: resultado.refreshExpirarTokenEm
                }
                return conta
            }
            catch(e) {
                throw new Error("Não foi encontrar conta: " + e)
            }
        }

        async function addConta(conta: Omit<IConta, "id">){
                try{
                    const criado = await db.orm.public.Conta.create({
                    userId: conta.userId,
                    tipo: conta.tipo,
                    provedor: conta.provedor,
                    provedorContaId: conta.provedorContaId,
                    tokenAcesso: conta.tokenAcesso,
                    tokenRefresh: conta.tokenRefresh,
                    tokenTipo: conta.tokenTipo,
                    idToken: conta.idToken,
                    estadoSessao: conta.estadoSessao,
                    expiraEm: conta.expiraEm,
                    escopo: conta.escopo,
                    refreshExpirarTokenEm: conta.refreshExpirarTokenEm
                    })
                    return criado 
                }
                catch (e){
                    throw new Error("Não foi possível adicionar conta: " + e)
                }
            }

            return {addConta, getConta}
}