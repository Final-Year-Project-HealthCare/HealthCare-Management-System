import React from 'react'
import { BookAppointment } from './forms/book-appointments'
import { getPatientById } from '@/utils/services/patient'
import { getDoctors } from '@/utils/services/doctor'
import { currentUser } from "@clerk/nextjs/server";

export const AppointmentContainer = async ({ id }: { id: string }) => {
  const user = await currentUser();

console.log("CLERK USER ID:", user?.id);

const { data } = await getPatientById(user!.id);

console.log("PATIENT DATA:", data);
  const { data: doctors } = await getDoctors();
  

  const userInfo = {
    firstName: user?.firstName,
    lastName: user?.lastName,
  };

  return (
    <BookAppointment
      data={data!}
      doctors={doctors!}
      userInfo={userInfo}
    />
  );
};
