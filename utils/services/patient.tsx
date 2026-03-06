import db from "@/lib/db";
import { success } from "zod";
export async function getPatientById(id:string){
    try{
        const patient=await db.patient.findUniques({
            where:{id},
        })
        if(!patient){
            return {
                success:false,
                message:"Patient not found",
                status:200,
                data:null
            }
        }
        return { success:true, message:"Patient data retrieved successfully", status:200, data:patient}
    }
    catch(error:any){
        console.log(error)
        return {success:false, error: true, msg:error?.message}
    }
}