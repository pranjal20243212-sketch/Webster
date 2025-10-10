import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import { Link } from 'react-router-dom';

function Login() {
  const [role, setRole] = useState('user');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');



  return (
    <>
   <Navbar />
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>
        <form  className="space-y-4">
         
          <div>
            <label className="block mb-2 font-semibold">Email</label>
            <input
              onChange={(e) => setEmail(e.target.value)} 
               type="email"
             
              value={email}
          
              className="w-full p-2 border rounded"
              placeholder="Enter your email"
            />
          </div>
          <div>
            <label className="block mb-2 font-semibold">Password</label>
            <input
              type="password"
               onChange={(e) => setPassword(e.target.value)}
             
              
              value={password}
           
              className="w-full p-2 border rounded"
              placeholder="Enter your password"
            />
          </div>
         <Link to="/problemsubmit"> <button
            type="submit"
            className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 font-semibold"
          >
            Login
          </button>
          </Link>
           <Link to="/signin">
                      <button className="bg-blue-500 w-full my-3 hover:bg-blue-600  text-white font-semibold py-2 px-4 rounded">
                      Sign In
                     </button>
                    </Link>
        </form>
      </div>
    </div>
    </>
  );
}

export default Login;