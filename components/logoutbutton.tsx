"use client"
import React from 'react'
import { Button } from './ui/button'
import { LogOut } from 'lucide-react'
import { useClerk } from '@clerk/nextjs'

const LogoutButton = () => {
  const {signOut}=useClerk()
  return (
    <Button
      variant={"outline"}
      onClick={()=>signOut({redirectUrl:"/sign-in"})}
      className='w-fit bottom-0 gap-2 md:px-4'
      >
      <LogOut/>
      <span className='hidden lg:block'>Logout</span>
    </Button>
  )
}

export default LogoutButton
