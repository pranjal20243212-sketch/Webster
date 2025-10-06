import React from 'react'
import { Route ,BrowserRouter,Routes,Link } from 'react-router-dom'



function Navbar() {
  return (
    <>
    <div className='bg-gray-100 h-10 border-b-1 border-black'>
        <p className='text-center text-sm text-gray-600 p-2'>India | Call : 9876543121</p>


    </div>
    <div className='bg-gray-100 h-6 '>
        <marquee behavior="scroll" direction="left"><p className='text-red-400 text-center'>RAMS Portal will not be available on Wednesday, October 08, 2025 from 5:00 PM to 9:00 PM due to maintenance activities. We sincerely regret any inconvenience this may cause.</p>
        </marquee> 
       


    </div>
    <nav className='flex justify-between items-center p-4 text-blue-500 bg-white border-b-2 border-gray-200 shadow-lg shadow-black/10  sticky top-0 z-50'>
      <div className='flex items-center space-x-4 '>
        <div className='border-r-2 px-2 h-full'>
        <img src="https://wallpaperaccess.com/full/9956476.png" alt="" width={30} />
        </div>
      <h1 className='text-3xl font-bold'>CivicEra</h1>
      </div>
      <div className='text-lg font-semibold'>
        <ul className='flex space-x-7 '>
           
            <li className='hover:underline'><Link to="/">Home</Link></li>
            <li  className='hover:underline'><Link to="/announcement">Announcement</Link></li>
            <li  className='hover:underline'><Link to="/helpdesk">HelpDesk</Link></li>
        </ul>
        </div>
    </nav>
    </>
  )
}

export default Navbar