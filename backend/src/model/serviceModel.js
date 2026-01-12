// import mongoose from "mongoose";

// const styleSchema = new mongoose.Schema({
//   ownerId: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: "Owner",
//     required: true,
//   },
//   productName: { type: String, required: true },
//   description: { type: String, required: true },
//   category: { type: String, required: true },
//   price: { type: Number, required: true },
//   rating: { type: Number, default: 0 },
//   popularity: { type: Number, default: 0 },
//   image: { type: String, required: true },

//   // ⭐ Correct stock field
//   inStock: {
//     type: Boolean,
//     default: true,
//   },
// });

// export default mongoose.model("Style", styleSchema);
import mongoose from "mongoose";

const serviceSchema = new mongoose.Schema(
  {
    serviceName: String,
    serviceDescription: String,
    serviceCategory: String,
    price: Number,
    duration: Number,
    rating: Number,
    popularity: Number,
    image: String,
    available: { type: Boolean, default: true },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Owner",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Service", serviceSchema);
