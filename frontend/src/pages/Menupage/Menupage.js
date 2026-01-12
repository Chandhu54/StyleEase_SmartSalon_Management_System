import React from "react";
import Navbar from "../../component/Navbar";

function Menupage() {
  // List of salon services
  const services = [
    { name: "Haircut", duration: "30 mins", price: "₹500" },
    { name: "Hair Styling", duration: "45 mins", price: "₹700" },
    { name: "Facial", duration: "1 hr", price: "₹1200" },
    { name: "Manicure / Pedicure", duration: "45 mins", price: "₹600" },
    { name: "Hair Coloring", duration: "1.5 hr", price: "₹1500" },
  ];

  return (
    <div>
      <Navbar />

      <div className="min-h-screen bg-[#FFF4E1] py-16 px-6">
        <h1 className="text-4xl font-bold text-center text-[#B77A3E] mb-12">
          Our Services
        </h1>

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-2xl shadow-lg border-2 border-[#B77A3E]/20 flex flex-col justify-between hover:scale-105 transition transform"
            >
              <h2 className="text-2xl font-semibold text-[#B77A3E] mb-2">
                {service.name}
              </h2>
              <p className="text-gray-600 mb-1">Duration: {service.duration}</p>
              <p className="text-gray-700 font-bold">Price: {service.price}</p>
              <button className="mt-4 py-2 bg-[#B77A3E] text-white rounded-xl font-semibold hover:scale-105 transition">
                Book Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Menupage;
