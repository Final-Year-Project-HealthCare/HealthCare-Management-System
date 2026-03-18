import NavBar from '@/components/navbar'
import Sidebar from '@/components/sidebar'
import React from 'react'
import { Toaster } from "sonner";

const ProtectedLayout = ({ children }:{children: React.ReactNode}) => {
  return (
    <div className="w-full h-screen bg-gray-200 flex">

      <div className="w-[14%] md:w-[8%] lg:w-[16%] xl:w-[14%]"> 
        <Sidebar/>
      </div>

      <div className="w-[86%] md:w-[92%] lg:w-[84%] xl:w-[86%] bg-white flex flex-col">

        <NavBar/>

        <div className='h-full w-full p-2 overflow-y-scroll'>
          {children}
        </div>

      </div>

      {/* ✅ Toast container */}
      <Toaster position="top-right" richColors />

    </div>
  )
}

export default ProtectedLayout