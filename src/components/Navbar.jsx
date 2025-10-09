import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <>
    <footer>
      {/* Main Navigation */}
      <nav className="flex justify-between items-center px-6 py-10 bg-blue-950 border-b shadow-md sticky top-0 z-50">
        {/* Logo and Brand */}
        <div className="flex items-center space-x-4">
          
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[white] tracking-tight hover:text-[#e4e4e4f9] transition-all">
            Civic Era
          </h1>
        </div>

        {/* Navigation Links */}
        <ul className="flex space-x-18 text-[23px] font-semibold text-[white]">
          <li className="hover:text-[#c2daff] transition-all">
            <Link to="/">Home</Link>
          </li>
          <li className="hover:text-[#c2daff] transition-all">
            <Link to="/announcement">Announcement</Link>
          </li>
          <li className="hover:text-[#c2daff] transition-all">
            <Link to="/helpdesk">HelpDesk</Link>
          </li>
         
           <li className="hover:text-[#c2daff] transition-all">
            <Link to="/signin">
            <button className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded">
            Sign In
           </button>
          </Link>
          </li>

          
        </ul>
      </nav>
      </footer>
    </>
  );
}

export default Navbar;
