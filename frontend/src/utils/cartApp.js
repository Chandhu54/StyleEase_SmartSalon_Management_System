import axios from "axios";

// Add service to booking cart
export const addToBookingApi = (userId, serviceId, quantity = 1) =>
  axios.post("http://localhost:5000/api/booking/add", {
    userId,
    serviceId,
    quantity,
  });

// Get bookings
export const getBookingApi = (userId) =>
  axios.get(`http://localhost:5000/api/booking/list/${userId}`);

// Update booking quantity
export const updateBookingQtyApi = (bookingId, quantity) =>
  axios.put("http://localhost:5000/api/booking/update", {
    bookingId,
    quantity,
  });

// Remove booking
export const removeBookingApi = (bookingId) =>
  axios.delete(`http://localhost:5000/api/booking/remove/${bookingId}`);

// Place booking
export const placeBookingApi = (userId) =>
  axios.post("http://localhost:5000/api/booking/place", { userId });
