import type { IUsuario } from "~/models/IUsuario";
import { db } from "~/server/db";

export function userCrud(){

   async function addUser(user: Omit<IUsuario, "id">){
        try{
            const createdRecord = await db.user.create({
            data: user
        })
            return createdRecord
        }
        catch(e){
            console.log(e)
        }

    }

    async function getUser(email: string) {
        try{
                    const record = await db.user.findUnique({
            where: {email: email}
        })
        return record
        }
        catch(e) { console.log(e)}
    }

    async function getAllUsers(){
        try {
        const allRecords = await db.user.findMany()
        return allRecords            
        } catch (error) {
            console.log(error)
        }
    }

    async function deleteUser(email: string){
        try {
        const deletedRecord = await db.user.delete({
            where: {email: email}
        })
        return deletedRecord            
        } catch (error) {
            console.log(error)
        }
    }

    async function updateUser(id: string, data:  Omit<IUsuario, "id">){
        try {
            const updatedRecord = await db.user.update({
                where: {id: id},
                data: data
            })
        } catch (error) {
            console.log(error)
        }
    }

    return {addUser, getUser, getAllUsers, deleteUser, updateUser}

}