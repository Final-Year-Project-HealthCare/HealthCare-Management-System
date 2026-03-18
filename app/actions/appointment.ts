"use server"
import { AppointmentStatus } from '@prisma/client';
import db from "@/lib/db";
import React from 'react'
import { AppointmentSchema } from '@/lib/schema';
import { success } from 'zod';


export async function createNewAppointment(data:any){
    try {

        const validatedData = AppointmentSchema.safeParse(data);

        if(!validatedData.success){
            return { success:false, msg:"Invalid data" };
        }

        const validated = validatedData.data;

        await db.appointment.create({
            data:{
                patient_id: data.patient_id,
                doctor_id: validated.doctor_id,
                time: validated.time,
                type: validated.type,
                appointment_date: new Date(validated.appointment_date + "T00:00:00"),
                note: validated.note,
            }
        });

        // ✅ IMPORTANT RETURN
        return {
            success: true,
            msg: "Appointment created successfully"
        };

    } catch (error) {
        console.log(error);

        return {
            success:false,
            msg:"Internal Server Error"
        };
    }
}



export async function appointmentAction(id:string|number,
    status:AppointmentStatus,
    reason: string
) {
    try {
        await db.appointment.update({
            where:{id:Number(id)},
            data:{
                status,
                reason,
            },
        });
        return{
            success:true,
            error:false,
            msg:`Appointment ${status.toLowerCase()} successfully`,
        };
    } catch (error) {
        console.log(error);
         return{
            success:false,
            msg:"Internal Server error",
        };       
    }
}
