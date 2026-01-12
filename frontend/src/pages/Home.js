import React from "react";
import Navbar from "../component/Navbar";
import Banner from "../component/Banner/Banner"; // make sure Banner shows salon theme

function Home() {
  return (
    <div>
      <Navbar />

      {/* Banner Section */}
      <Banner
        title="Welcome to StyleEase Salon"
        subtitle="Professional Hair, Beauty & Grooming Services"
        ctaText="Book Now"
        ctaLink="/services"
        bgImage="path_to_salon_banner_image.jpg" // Replace with your banner image
      />

      {/* Optional: Services Highlights */}
      <section className="min-h-screen bg-[#FFF4E1] py-16 px-6">
        <h2 className="text-3xl font-bold text-center text-[#B77A3E] mb-12">
          Our Featured Services
        </h2>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-lg border-2 border-[#B77A3E]/20 text-center">
            <h3 className="text-2xl font-semibold text-[#B77A3E] mb-2">
              Haircut
            </h3>
            <p className="text-gray-700 mb-1">Stylish cuts for all ages</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-lg border-2 border-[#B77A3E]/20 text-center">
            <h3 className="text-2xl font-semibold text-[#B77A3E] mb-2">
              Facials
            </h3>
            <p className="text-gray-700 mb-1">Refreshing and rejuvenating</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-lg border-2 border-[#B77A3E]/20 text-center">
            <h3 className="text-2xl font-semibold text-[#B77A3E] mb-2">
              Styling
            </h3>
            <p className="text-gray-700 mb-1">Special occasion hair styling</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
