import type { IUsuario } from "~/models/IUsuario";
import { db } from "~/server/db";

export function UsuarioCrud(){

   async function addUser(user: Omit<IUsuario, "id">){
        try{
            const createdRecord = await db.usuario.create({
            data: user
        })
            return createdRecord
        }
        catch(e){
            console.log(e)
        }

    }

    return {addUser}

}