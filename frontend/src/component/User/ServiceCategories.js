import React from "react";
import Userdashboard from "./UserDashboard";
import CategoryList from "./CategoryList";

function ServiceCategories() {
  return (
    <div className="min-h-screen bg-[#fff5f8]">
      <Userdashboard />

      <h2 className="text-3xl font-bold text-center mt-6 text-pink-700">
        Choose a Service Category 💇‍♀️
      </h2>

      <CategoryList />

      <p className="text-center text-gray-600 mt-4 text-lg">
        Select a category to explore our professional salon services ✨
      </p>
    </div>
  );
}

export default ServiceCategories;
