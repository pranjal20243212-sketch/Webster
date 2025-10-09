import React from 'react'
import Navbar from '../components/Navbar'

function Announcment() {
  return (
    <>
    <Navbar />
    
    <div className='border-2  mt-20 mx-4 rounded-2xl'>
    <div className=' text-2xl text-center text-white'>Announcment</div>
    <div className='w-full h-1 bg-amber-50'></div>
    <marquee behavior="scroll" direction="up" scrollamount="3" className='h-32'>
        <p className='text-white text-center p-4'>RAMS Portal will not be available on Wednesday, October 08, 2025 from 5:00 PM to 9:00 PM due to maintenance activities. We sincerely regret any inconvenience this may cause.</p>
        <p className='text-white text-center p-4'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque aspernatur nostrum, tempore accusantium sunt, qui cum beatae alias sit harum, minus commodi impedit deserunt nemo et laudantium itaque magni quasi?</p>
    </marquee>
    </div>
    </>
  )
}

export default Announcment