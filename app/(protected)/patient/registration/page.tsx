import  NewPatient  from "@/components/newpatient";
import { getPatientById } from "@/utils/services/patient";
import { auth } from "@clerk/nextjs/server";
import React from "react";

const Registration=async () => {
  const {userId}= await auth();
  const {data}= await getPatientById(userId!);
  return(
    <div className="py-6 px-3 min-h-full flex justify-center">
      <div className="max-w-6xl w-full relative pb-10">
        <NewPatient data={data!} type={!data ? "create" : "update"}/>
      </div>
    </div>
  )
}

export default Registration;