import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI!;

if (!MONGODB_URI) {
  throw new Error("MONGODB_URI is missing from .env.local");
}

let cached = (global as any).mongoose;
if (!cached) {
  cached = (global as any).mongoose = { conn: null, promise: null };
}

export async function connectToDatabase() {
  if (mongoose.connection.readyState === 1) return mongoose;
  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(MONGODB_URI, {
        dbName: "shoply",
        bufferCommands: false,
      })
      .then((m) => {
        console.log("connected successfully to mongo db");
        return m;
      })
      .catch((err) => {
        console.log("an error occured while connecting to mongo db", err);
        cached.promise = null;
        throw err;
      });
  }

  cached.conn = await cached.promise;

  console.log("connected ");
  return cached.conn;
}
