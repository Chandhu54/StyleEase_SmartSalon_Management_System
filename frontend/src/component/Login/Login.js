import React from "react";
import { useNavigate } from "react-router-dom";

function Login({ onClose }) {
  const navigate = useNavigate();

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
      <div className="bg-gradient-to-br from-[#2D1B0E] to-[#4a372a] rounded-xl p-8 w-full max-w-md relative border-4 border-amber-700/30 text-center">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-amber-500 hover:text-amber-300 text-2xl"
        >
          &times;
        </button>
        <h2 className="text-3xl font-bold bg-gradient-to-r from-amber-100 to-amber-200 bg-clip-text text-transparent mb-6">
          Choose Login Type
        </h2>

        <div className="grid gap-4">
          <button
            onClick={() => {
              onClose();
              navigate("/admin/login");
            }}
            className="bg-gradient-to-r from-amber-100 to-amber-200/50 py-3 rounded-lg text-[#2D1B0E] font-bold hover:scale-105 transition"
          >
             Admin Login
          </button>

          <button
            onClick={() => {
              onClose();
              navigate("/owner/login");
            }}
            className="bg-gradient-to-r from-amber-100 to-amber-200/50 py-3 rounded-lg text-[#2D1B0E] font-bold hover:scale-105 transition"
          >
           Owner
          </button>

          <button
            onClick={() => {
              onClose();
              navigate("/user/login");
            }}
            className="bg-gradient-to-r from-amber-100 to-amber-200/50 py-3 rounded-lg text-[#2D1B0E] font-bold hover:scale-105 transition"
          >
           Customer
          </button>
        </div>
      </div>
    </div>
  );
}

export default Login;
