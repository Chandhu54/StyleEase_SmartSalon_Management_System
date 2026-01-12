import React from "react";
import { FiBell } from "react-icons/fi";

function AdminHeader() {
  return (
    <header className="bg-white shadow-md flex justify-between items-center px-6 py-4">
      <h1 className="text-2xl font-bold text-[#14532D]">Salon Dashboard</h1>

      <div className="flex items-center gap-4">
        <FiBell className="text-yellow-500 text-xl" />
        <div className="flex items-center gap-2">
          <img
            src="https://i.pravatar.cc/40"
            alt="admin"
            className="w-10 h-10 rounded-full border-2 border-yellow-400"
          />
          <div>
            <p className="font-semibold text-[#14532D]">Admin</p>
            <p className="text-sm text-gray-500">Administrator</p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default AdminHeader;
