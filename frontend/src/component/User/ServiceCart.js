import React, { useEffect, useState } from "react";
import {
  getBookingApi,
  updateBookingQtyApi,
  removeBookingApi,
  placeBookingApi,
} from "../../utils/cartApp";

function ServiceCart() {
  const userId = localStorage.getItem("userId");
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = async () => {
    const res = await getBookingApi(userId);
    setCartItems(res.data.data);
  };

  const increaseQty = async (bookingId, qty) => {
    await updateBookingQtyApi(bookingId, qty + 1);
    loadBookings();
  };

  const decreaseQty = async (bookingId, qty) => {
    if (qty > 1) {
      await updateBookingQtyApi(bookingId, qty - 1);
      loadBookings();
    }
  };

  const removeItem = async (bookingId) => {
    await removeBookingApi(bookingId);
    loadBookings();
  };

  const placeBooking = async () => {
    await placeBookingApi(userId);
  };

  return <div>{/* UI here */}</div>;
}

export default ServiceCart;
