import mongoose from "mongoose";

const adminSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
    },

    phone: {
      type: String,
      required: true,
    },

    role: {
      type: String,
      default: "admin", // or "superadmin" if needed
    },

    password: {
      type: String,
      required: true,
      select: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Admin", adminSchema);
