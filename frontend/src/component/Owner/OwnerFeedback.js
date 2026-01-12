import React, { useEffect, useState } from "react";
import axios from "axios";
import OwnerDashbord from "./OwnerDashbord";

function OwnerFeedback() {
  const [feedback, setFeedback] = useState([]);
  const ownerId = localStorage.getItem("ownerId");

  useEffect(() => {
    loadFeedback();
  }, []);

  const loadFeedback = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/feedback/owner/${ownerId}`
      );
      setFeedback(res.data.data.feedback);
    } catch (error) {
      console.error("Error fetching feedback:", error);
    }
  };

  return (
    <div>
      <OwnerDashbord />

      <div className="p-6">
        <h2 className="text-3xl font-bold mb-5 text-purple-700">
          Customer Feedback
        </h2>

        {feedback.length === 0 ? (
          <p className="text-gray-500">No feedback available.</p>
        ) : (
          feedback.map((fb) => (
            <div
              key={fb._id}
              className="bg-white p-4 rounded-xl shadow mb-3 border-l-4 border-purple-400"
            >
              <p>
                <strong>Customer:</strong> {fb.userId?.username || "N/A"}
              </p>
              <p>
                <strong>Service:</strong> {fb.serviceId?.serviceName || "N/A"}
              </p>
              <p>
                <strong>Rating:</strong> {fb.rating} ⭐
              </p>
              <p>
                <strong>Comment:</strong> {fb.message}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default OwnerFeedback;
