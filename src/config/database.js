import mongoose from "mongoose";
import { env } from "./env.js";

/**
 * Connect to MongoDB Atlas and ensure initial collection exists.
 * @returns {Promise<void>}
 */
export const connectDatabase = async () => {
  try {
    mongoose.set("strictQuery", true);
    await mongoose.connect(env.MONGODB_URI);

    // Ensure the database and an initial collection exist so it appears in MongoDB Atlas Data Explorer
    const db = mongoose.connection.db;
    if (db) {
      await db.collection("system_info").updateOne(
        { key: "server_status" },
        {
          $set: {
            service: "kapibara-server",
            lastConnectedAt: new Date(),
          },
        },
        { upsert: true },
      );
    }

    console.log("✅ Connected to MongoDB Atlas");
  } catch (error) {
    console.error("❌ Failed to connect to MongoDB Atlas:", error);
    process.exit(1);
  }
};

/**
 * Disconnect from MongoDB Atlas.
 * @returns {Promise<void>}
 */
export const disconnectDatabase = async () => {
  try {
    await mongoose.connection.close();
    console.log("🔌 Disconnected from MongoDB Atlas");
  } catch (error) {
    console.error("❌ Error disconnecting from MongoDB Atlas:", error);
  }
};

/**
 * Get current Mongoose connection status.
 * @returns {'connected' | 'disconnected' | 'connecting' | 'disconnecting'}
 */
export const getDatabaseStatus = () => {
  /** @type {Record<number, 'connected' | 'disconnected' | 'connecting' | 'disconnecting'>} */
  const states = {
    0: "disconnected",
    1: "connected",
    2: "connecting",
    3: "disconnecting",
  };
  return states[mongoose.connection.readyState] ?? "disconnected";
};
