import { useState } from 'react'
import 'leaflet/dist/leaflet.css';

import { useEffect } from 'react'
import { Route ,BrowserRouter,Routes,Link } from 'react-router-dom'
import './App.css'
import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Announcment from './Pages/Announcment'
import Home from './Pages/Home'
import About from './components/About'
import Helpdesk from './Pages/Helpdesk'
import SignIn from "./Pages/SignIn"; 
import Login from './Pages/Login'
import ProblemSubmit from './Pages/ProblemSubmit'
import PublicLogin from "./Pages/PublicLogin"
import OfficialPage from './Pages/OfficialPage'



// ProtectedRoute wrapper to allow only logged-in users without changing UI
function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");
  if (!token) return <PublicLogin />; // show login UI if not authenticated
  return children;
}

function App() {


  return (
    <>
      <BrowserRouter>
     
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/announcement" element={<Announcment />} />
        <Route path="/helpdesk" element={<Helpdesk />} />
         <Route path="/signin" element={<SignIn />} />
        <Route path="/login" element={<Login />} />
        
        <Route path="/publiclogin" element={<PublicLogin />} />
        <Route path='/problemsubmit' element={<ProtectedRoute><ProblemSubmit/></ProtectedRoute>}></Route>
        <Route path='/officialpage' element={<ProtectedRoute><OfficialPage /></ProtectedRoute>}></Route>
        
      </Routes>
    </BrowserRouter>

     
    
        
      
    </>
  )
}

export default App
