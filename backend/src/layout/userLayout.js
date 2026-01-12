import React from "react";
import { Outlet } from "react-router-dom";
import UserDashboard from "../components/UserDashboard";

const UserLayout = () => {
  return (
    <>
      <UserDashboard />
      <div className="p-4">
        <Outlet />
      </div>
    </>
  );
};

export default UserLayout;
