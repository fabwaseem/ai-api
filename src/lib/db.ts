import mongoose from "mongoose";

// connect to mongodb and return the connection
export const connect = async () => {
  try {
    const client = await mongoose.connect(process.env.MONGODB_URI as string);
    return client.connection;
  } catch (error) {
    console.error("Error connecting to the database", error);
    return null;
  }
};
