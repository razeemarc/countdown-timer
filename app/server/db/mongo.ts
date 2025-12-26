import mongoose from "mongoose";

const MONGO_URI = process.env.MONGO_URI as string;

export async function connectMongo() {
  if (mongoose.connection.readyState >= 1) return;

  await mongoose.connect(MONGO_URI);
  console.log("MongoDB connected");
}
