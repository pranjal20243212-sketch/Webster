import React from 'react'

import { Route ,BrowserRouter,Routes,Link } from 'react-router-dom'

import { FaUserLock, FaUsers } from "react-icons/fa";
import { FaCar } from "react-icons/fa";
import { FaUserTie } from "react-icons/fa";

// import { Carousel } from "@material-tailwind/react";

import { Carousel } from 'react-responsive-carousel'; // for react-responsive-carousel

import 'react-responsive-carousel/lib/styles/carousel.min.css'; // requires a loader


function Hero() {
  return (
     <>
  

   
<div className='mt-20'>
<Carousel autoPlay={true} 
  interval={2000} 
  infiniteLoop={true} 
  showThumbs={false} 
  showStatus={false}
  transitionTime={1000}
  showIndicators={false}
   className="rounded-xl mb-10 mx-4 ">
      <img
        src="https://reportaproblem.dcwater.com/Leak%20in%20street.jpg"
        alt="image 1"
        className="h-full w-full object-cover sm:h-100 sm:object-cover "
      />
      <img
        src="https://images.hindustantimes.com/img/2022/09/17/550x309/5d939434-36b7-11ed-8444-8bd3a43ea4de_1663439709640.jpg"
        alt="image 2"
        className="h-full w-full object-cover sm:h-100 sm:object-cover"
      />
      <img
        src="https://media.assettype.com/deccanherald%2F2024-10-28%2Fqhwtz86f%2Ffile7xt0qmoha6q6u6v48k2.jpg?w=undefined&auto=format%2Ccompress&fit=max"
        alt="image 3"
        className="h-full w-full object-cover sm:h-100 sm:object-cover"
      />
    </Carousel>
</div>
  <div className='text-4xl font-bold text-center mt-10 mb-6'>Welcome to CivicEra</div>
    <div className='text-center text-gray-500 mb-10'>Empowering Citizens, Enhancing Governance</div>
   

    <div className='grid grid-cols-1 md:grid-cols-3 gap-10 px-4 sm:px-10 mb-20'>
    <div className='border-0 rounded-lg overflow-hidden shadow-lg shadow-black/30'>
        <div className='bg-white-500 flex justify-center items-center p-3 '>
       <FaUsers size={80} color="black" className='border-2 border-gray-200 rounded-full p-2'/>
       </div>
      <div className='p-4 flex justify-center items-center flex-col'>   
            <h3 className='text-xl font-semibold mb-2'>Citizen</h3>
            
            <button className='bg-blue-500 text-white px-4 py-2 rounded-4xl hover:bg-blue-600 shadow-lg shadow-blue-500/50'><Link to="/publiclogin">Submit an Issue</Link></button>
        </div>
    </div>
    <div className='border-0 rounded-lg overflow-hidden shadow-lg shadow-black/30'>
        <div className='bg-white-500 flex justify-center items-center p-3'>
       <FaUserTie size={90} color="black" className='border-2 border-gray-200 rounded-full p-2'/>
       </div>
       


      <div className='p-4 flex justify-center items-center flex-col'>   
            <h3 className='text-xl font-semibold mb-2'>Official</h3>
            
            <button className='bg-blue-500 text-white px-4 py-2 rounded-4xl hover:bg-blue-600 shadow-lg shadow-blue-500/50'><Link to="/login">View Problems</Link></button>
        </div>
    </div>
    <div className='border-0 rounded-lg overflow-hidden shadow-lg shadow-black/30'>
        <div className='bg-white-500 flex justify-center items-center p-3'>
       <FaUserLock size={80} color="black" className='border-2 border-gray-200 rounded-full p-2'/>
       </div>
      <div className='p-4 flex justify-center items-center flex-col'>   
            <h3 className='text-xl font-semibold mb-2'>Admin</h3>
            
            <button className='bg-blue-500 text-white px-4 py-2 rounded-4xl hover:bg-blue-600 shadow-lg shadow-blue-500/50'><Link to="/login">Login</Link></button>
        </div>
    </div>
   
  
   

   

     
 </div>

    <div className='border-2  mt-20 mx-4 rounded-2xl mb-20  '>
    <div className=' text-2xl text-center'>Announcment</div>
    <div className='w-full h-1 bg-amber-50'></div>
    <marquee behavior="scroll" direction="up" scrollamount="3" className='h-32'>
        <p className='text-gray-600 text-center p-4'>RAMS Portal will not be available on Wednesday, October 08, 2025 from 5:00 PM to 9:00 PM due to maintenance activities. We sincerely regret any inconvenience this may cause.</p>
        <p className='text-gray-600 text-center p-4'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque aspernatur nostrum, tempore accusantium sunt, qui cum beatae alias sit harum, minus commodi impedit deserunt nemo et laudantium itaque magni quasi?</p>
    </marquee>
    </div>
    </>

  )
}

export default Hero