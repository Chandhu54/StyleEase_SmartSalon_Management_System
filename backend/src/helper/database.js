// import mongoose from "mongoose";
// const connectDB = () => {
//   mongoose
//     // .connect(
//     //   "mongodb+srv://ananyanaik02:ananyaNaik@cluster0.9mjpyd9.mongodb.net/?appName=Cluster0",
//     //   { dbName: "internship-october" }
//     // ) //for atals

//     .connect(process.env.MONGO_URL, { dbName: process.env.DB_NAME })
//     // mongoose
//     //   .connect("mongodb://127.0.0.1:27017/test")//for compass
//     .then(() => console.log("Connected!"))
//     .catch((err) => console.log("error", err));
// };
// export default connectDB;
import mongoose from "mongoose";

const connectDB = async () => {
  try {
    console.log("🔄 Connecting to MongoDB...");
    console.log("MONGO_URI =", process.env.MONGO_URI);

    await mongoose.connect(process.env.MONGO_URI, {
      dbName: "StyleEase", // 👈 IMPORTANT
    });

    console.log("✅ MongoDB Connected Successfully");
  } catch (error) {
    console.error("❌ MongoDB Connection Failed:", error.message);
    process.exit(1);
  }
};

export default connectDB;
