import React from 'react'
import { AvailableDoctorProps } from '@/types/data-types'
import { checkRole } from '@/utils/roles';
import { Button } from './ui/button';
import { Card } from './ui/card';
import Link from 'next/link';
import ProfileImage from './ui/profile-image';
import { daysOfWeek } from '@/utils';

const getToday=()=>{
    const today=new Date().getDay();
    return daysOfWeek[today];
};
const todayDay= getToday();
interface Days{
    day: string;
    start_time: string;
    close_time: string;
}

interface DataProps{
    data:AvailableDoctorProps[];
}

const availableDays = ({ data }: { data: Days[] }) => {
  const isTodayWorkingDay = data?.find(
    (dayObj) => dayObj?.day?.toLowerCase() === todayDay.toLowerCase()
  );

  return isTodayWorkingDay
    ? `${isTodayWorkingDay.start_time} - ${isTodayWorkingDay.close_time}`
    : "Not Available";
};

export const AvailableDoctors = async({data}: DataProps) => {
  return (
    <div className="bg-white rounded-xl p-4">
        <div className='flex justify-between items-center mb-6'>
            <h1 className='text-lg font-semibold'>Available Doctors</h1>

            {
                (await checkRole("ADMIN"))&&(
                    <Button asChild
                    variant="outline"
                    disabled={data?.length===0}
                    className='disabled:cursor-not-allowed disabled:text-grey-200'>
                        <Link href="/record/doctors">View All</Link>
                    </Button>
                )
            }
        </div>

        <div className='w-full space-y-5 md:space-y-0 md:gap-6 flex flex-col md:flex-row md:flex-wrap'>
            {
                data?.map((doc, id)=>(
                    <Card key={id} className='border-none w-full md:w-[300px] min-h-28 xl:w-full p-4 flex gap-4 odd:bg-emerald-600/5 even:bg-yellow-600/5 '>
                        <ProfileImage 
                        url={doc?.img || ""}
                        name={doc?.name}
                        className="md:flex min-w-14 min-h-14 md:min-w-16 md:min-h-16 bg-blue-600"
                        textClassName="text-2xl font:semibold"
                        />
                        <div>
                            <h2>{doc?.name}</h2>
                            <p>{doc?.specialization}</p>
                            <p>
                                <span>Available Time:</span>
                                {availableDays({data:doc?.working_days})}
                            </p>
                        </div>
                    </Card>
                ))
            }
        </div>
    </div>
  )
}
