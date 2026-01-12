import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import OwnerDashbord from "./OwnerDashbord";

function OwnerEditService() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [service, setService] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [imageFile, setImageFile] = useState(null);

  // 🔹 FETCH SERVICE DETAILS
  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/owner/service/${id}`)
      .then((res) => {
        setService(res.data.data.service);
        setImagePreview(
          `http://localhost:5000/services/${res.data.data.service.image}`
        );
      })
      .catch(() => toast.error("Error loading service"));
  }, [id]);

  // 🔹 IMAGE CHANGE
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  // 🔹 UPDATE SERVICE
 const handleSubmit = async (e) => {
   e.preventDefault();

   const formData = new FormData();
   formData.append("serviceName", service.serviceName);
   formData.append("serviceDescription", service.serviceDescription);
   formData.append("serviceCategory", service.serviceCategory);
   formData.append("price", service.price);
   formData.append("rating", service.rating || 0);
   formData.append("popularity", service.popularity || 0);

   if (imageFile) {
     formData.append("serviceImage", imageFile); // ✅ MUST MATCH MULTER
   }

   try {
     await axios.put(
       `http://localhost:5000/api/owner/update-service/${id}`,
       formData,
       {
         headers: {
           "Content-Type": "multipart/form-data",
         },
       }
     );

     toast.success("Service updated successfully!");
     navigate("/owner/view");
   } catch (error) {
     console.error(error);
     toast.error("Update failed");
   }
 };


  if (!service) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div>
      <OwnerDashbord />

      <div className="p-6 max-w-xl mx-auto bg-white shadow-xl rounded-xl mt-6">
        <h2 className="text-2xl font-bold mb-6 text-purple-600">
          Edit Salon Service
        </h2>

        <form onSubmit={handleSubmit}>
          {/* IMAGE */}
          <label className="block mb-5">
            <img
              src={imagePreview}
              className="w-full h-48 object-cover rounded-lg border"
              alt="preview"
            />
            <input type="file" className="mt-3" onChange={handleImageChange} />
          </label>

          {/* SERVICE NAME */}
          <input
            type="text"
            className="w-full p-2 border rounded mb-3"
            placeholder="Service Name"
            value={service.serviceName}
            onChange={(e) =>
              setService({ ...service, serviceName: e.target.value })
            }
            required
          />

          {/* DESCRIPTION */}
          <textarea
            className="w-full p-2 border rounded mb-3"
            placeholder="Service Description"
            value={service.serviceDescription}
            onChange={(e) =>
              setService({ ...service, serviceDescription: e.target.value })
            }
            required
          />

          {/* CATEGORY */}
          <select
            className="w-full p-2 border rounded mb-3"
            value={service.serviceCategory}
            onChange={(e) =>
              setService({ ...service, serviceCategory: e.target.value })
            }
            required
          >
            <option value="">Select Category</option>
            <option>Hair</option>
            <option>Facial</option>
            <option>Spa</option>
            <option>Makeup</option>
            <option>Skin Care</option>
            <option>Bridal</option>
          </select>

          {/* PRICE */}
          <input
            type="number"
            className="w-full p-2 border rounded mb-4"
            placeholder="Price"
            value={service.price}
            onChange={(e) => setService({ ...service, price: e.target.value })}
            required
          />

          <button className="w-full p-3 bg-purple-600 text-white rounded-lg hover:bg-purple-500 transition">
            Update Service
          </button>
        </form>
      </div>
    </div>
  );
}

export default OwnerEditService;
