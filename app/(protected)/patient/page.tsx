import { getPatientDashboardStatistics } from '@/utils/services/patient'
import { UserButton } from '@clerk/nextjs'
import { currentUser } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import React from 'react'
import { Button } from "@/components/ui/button"
import { Link, Briefcase, BriefcaseBusiness, BriefcaseMedical  } from 'lucide-react'
import { StatCard } from '@/components/ui/stat-card'
import { StatSummary } from '@/components/ui/charts/stat-summary'
import AppointmentChart from '@/components/ui/charts/appointment-chart'
import RecentAppointments from '@/components/tables/recent-appointments'
import { AvailableDoctors } from '@/components/available-doctors'
import { PatientRatingContainer } from '@/components/patient-rating-container'
const PatientDashboard = async() => {
  const user=await currentUser();
  const {
    data, 
    appointmentsCounts, 
    last5Records, 
    totalAppointments, 
    availableDoctor, 
    monthlyData
  }=await getPatientDashboardStatistics(user?.id!);
  if(user && !data){
    redirect("/patient/registration")
  }
  if(!data) return null;
  const cardData = [
  {
    title: "appointments",
    value: totalAppointments,
    icon: Briefcase,
    className: "bg-blue-600/15",
    iconClassName: "bg-blue-600/25 text-blue-600",
    note: "Total appointments",
  },
  {
    title: "cancelled",
    value: appointmentsCounts?.CANCELLED,
    icon: Briefcase,
    className: "bg-rose-600/15",
    iconClassName: "bg-rose-600/25 text-rose-600",
    note: "Cancelled Appointments",
  },
  {
    title: "pending",
    value: (appointmentsCounts?.PENDING || 0) + (appointmentsCounts?.SCHEDULED || 0),
    icon: BriefcaseBusiness,
    className: "bg-yellow-600/15",
    iconClassName: "bg-yellow-600/25 text-yellow-600",
    note: "Pending Appointments",
  },
  {
    title: "completed",
    value: appointmentsCounts?.COMPLETED,
    icon: BriefcaseMedical,
    className: "bg-emerald-600/15",
    iconClassName: "bg-emerald-600/25 text-emerald-600",
    note: "Successfully Completed",
  },
];
  return (
    <div className='py-6mpx-3 flex flex-col rounded-xl xl:flex-row gap-6'>
      {/*left*/}
      <div className='w-full xl:w-[69%]'>
        <div className='bg-white rounded-xl p-4 mb-8'>
          <div className='flex items-center justify-between mb-4'>
            <h1 className='text-lg xl:text-2xl font-semibold'>Welcome {data?.first_name || user?.firstName}</h1>
            <div className='space-x-2'>
              <Button size={"sm"}>{new Date().getFullYear()}</Button>
              <Button size="sm" variant="outline" className='hover:underline'>
                <Link href="/patient/self">View Profile</Link>
              </Button>
            </div>
          </div>
          <div className='w-full flex flex-wrap gap-5'>
            {cardData?.map((el, id) => (
              <StatCard
                key={id}
                {...el}
                link="#"
              />
            ))}
          </div>
        </div>

        <div className='h-[500px]'>
          <AppointmentChart data={monthlyData}/>
        </div>
        <div className='bg-white rounded-xl p-4 mt-8'>
          <RecentAppointments data={last5Records}/>
        </div>
      </div>
      {/*right*/}
      <div className="w-full xl:w-[30%] flex flex-col gap-6">

        <div className="bg-white rounded-xl p-4 h-[300px]">
          <StatSummary
          data={appointmentsCounts}
          total={totalAppointments}
        />
        </div>

        <AvailableDoctors data={availableDoctor} />

        <PatientRatingContainer/>
      </div>
    </div>
  );
};

export default PatientDashboard;
