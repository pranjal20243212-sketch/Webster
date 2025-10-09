import React from 'react';
import { Link } from 'react-router-dom';
import { FaUserLock, FaUsers, FaUserTie } from "react-icons/fa";
import { Carousel } from 'react-responsive-carousel';
import 'react-responsive-carousel/lib/styles/carousel.min.css';

function Hero() {
  return (
    <div className="bg-gray-900 text-gray-800  transition-colors duration-500">
      
      {/* Welcome Section */}
      <section className="text-center mt-16 md:mt-24 px-4 md:px-8 max-w-7xl mx-auto">

        <h2 className="text-4xl md:text-5xl font-extrabold text-[#0052cc] dark:text-blue-400">
          Welcome to CivicEra
        </h2>
        <p className="mt-3 text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          Empowering Citizens, Enhancing Governance
        </p>
      </section>

      {/* Carousel Section */}
      <section className="mt-14 px-4 ">
        <Carousel
          autoPlay
          interval={3000}
          infiniteLoop
          showThumbs={false}
          showStatus={false}
          transitionTime={800}
          showIndicators={true}
          className="rounded-xl overflow-hidden shadow-xl max-w-6xl mx-auto"
        >
          {[
            "https://reportaproblem.dcwater.com/Leak%20in%20street.jpg",
            "https://images.hindustantimes.com/img/2022/09/17/550x309/5d939434-36b7-11ed-8444-8bd3a43ea4de_1663439709640.jpg",
            "https://media.assettype.com/deccanherald%2F2024-10-28%2Fqhwtz86f%2Ffile7xt0qmoha6q6u6v48k2.jpg?w=undefined&auto=format%2Ccompress&fit=max"
          ].map((src, idx) => (
            <div key={idx}>
              <img src={src} alt={`carousel image ${idx + 1}`} className="h-[350px] w-full object-cover" />
            </div>
          ))}
        </Carousel>
      </section>

      {/* Role Cards Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-10 px-4 sm:px-10 mt-20 mb-24 ">
        {[
          {
            icon: <FaUsers size={70} />,
            title: "Citizen",
            link: "/publiclogin",
            button: "Submit an Issue",
          },
          {
            icon: <FaUserTie size={70} />,
            title: "Official",
            link: "/login",
            button: "View Problems",
          },
          {
            icon: <FaUserLock size={70} />,
            title: "Admin",
            link: "/login",
            button: "Login",
          },
        ].map((card, idx) => (
          <div
            key={idx}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
          >
            <div className="flex justify-center pt-6">
              <div className=" p-4 border-2 border-gray-300 dark:border-gray-600 rounded-full text-[#0052cc] dark:text-blue-300">
                {card.icon}
              </div>
            </div>
            <div className="p-6 text-center">
              <h3 className="text-xl font-semibold mb-4 dark:text-white">{card.title}</h3>
              <Link to={card.link}>
                <button className="bg-[#0052cc] hover:bg-[#030099] cursor-pointer dark:hover:bg-blue-500 text-white px-6 py-2 rounded-full shadow-md shadow-blue-500/30 transition-all">
                  {card.button}
                </button>
              </Link>
            </div>
          </div>
        ))}
      </section>

      {/* Announcement Section */}
      <section className="bg-[#fffbe6] dark:bg-gray-800 border border-yellow-300 dark:border-gray-700 mx-4 md:mx-20 rounded-2xl p-6 mb-20 shadow-md">
        <h3 className="text-2xl text-center font-semibold text-[#856404] dark:text-yellow-400 mb-4">
          Announcements
        </h3>
        <div className="h-[1px] bg-yellow-200 dark:bg-gray-600 mb-4"></div>
        <div className="h-36 overflow-hidden relative rounded-lg">
          <marquee
            behavior="scroll"
            direction="up"
            scrollAmount="3"
            className="absolute inset-0 px-4 text-gray-700 dark:text-gray-300 text-sm space-y-6 leading-relaxed"
          >
            <p>
              ⚠️ RAMS Portal will not be available on Wednesday, October 08, 2025 from 5:00 PM to 9:00 PM due to maintenance. We sincerely regret any inconvenience this may cause.
            </p>
            <p>
              📢 New updates to the citizen dashboard are live! Please check your portal for new service options.
            </p>
            <p>
              💡 Helpdesk now includes live tracking of raised issues. Login to view your updates.
            </p>
          </marquee>
        </div>
      </section>
    </div>
  );
}

export default Hero;
