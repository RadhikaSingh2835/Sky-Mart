import React from 'react'
import { Outlet } from 'react-router'
import Navbar from '../components/Navbar'

const MainLayout = () => {
  return (
    <>
    <div className='w-full min-h-screen bg-gray-100 p-2'>
      <Navbar/>
      <div className='p-4'>
      <Outlet/>
    </div>
    </div>
    
    </>
  )
}

export default MainLayout
