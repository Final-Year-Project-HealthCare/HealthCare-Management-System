import {NewPatient} from '@/components/newpatient'
import { auth } from '@clerk/nextjs/server'
import React from 'react'
import { getPatientById } from '@/utils/services/patient'

const Registration = async() => {
    const {userId}=await auth()
    const {data}=await getPatientById(userId!)
  return (
    <div className='w-full h-full flex justify-center'>
        <div className='max-w-6xl w-full relative pb-10'>
            <NewPatient data={data} type={!data? "create" : "update"}/>
        </div>
    </div>
  )
}

export default Registration
