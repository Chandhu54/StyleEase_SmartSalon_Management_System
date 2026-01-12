import React from "react";
import { useParams } from "react-router-dom";
import Userdashboard from "../../component/User/UserDashboard";

function CategoryPage() {
  const { categoryName } = useParams();

  const categoryImages = {
    Haircut: [
      "/images/haircut1.jpg",
      "/images/haircut2.jpg",
      "/images/haircut3.jpg",
      "/images/haircut4.jpg",
    ],
    "Hair Coloring": [
      "/images/haircolor1.jpg",
      "/images/haircolor2.jpg",
      "/images/haircolor3.jpg",
      "/images/haircolor5.jpg",
    ],
    Facial: [
      "/images/facial1.jpg",
      "/images/facial2.jpg"],

    Manicure: [
      "/images/manicure1.jpg",
      "/images/manicure2.jpg"
    ],
    Pedicure: [
      "/images/pedicure1.jpg", 
      "/images/pedicure2.jpg"
    ],
    "Bridal Makeup": [
      "/images/bridal1.jpg", 
      "/images/bridal2.jpg"
    ],
    Massage: [
      "/images/massage1.jpg", 
      "/images/massage2.jpg"
    ],
    Spa: [
      "/images/spa1.jpg", 
      "/images/spa2.jpg"
    ],
  };

  const images = categoryImages[categoryName] || [];

  return (
    <div className="min-h-screen bg-amber-50">
      <Userdashboard />

      <h2 className="text-3xl font-bold text-center text-amber-500 mt-6">
        {categoryName}
      </h2>

      {images.length === 0 ? (
        <p className="text-center mt-6 text-gray-600">
          No images available for this category
        </p>
      ) : (
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-6">
          {images.map((img, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md overflow-hidden"
            >
              <img
                src={img}
                alt={categoryName}
                className="w-full h-56 object-contain bg-white transition"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default CategoryPage;
