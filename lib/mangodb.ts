import mongoose, { Mongoose } from "mongoose";

/**
 * MongoDB connection URI.
 * Make sure you define MONGODB_URI in your environment variables.
 */
const MONGODB_URI: string | undefined = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error("Please define the MONGODB_URI environment variable inside .env.local");
}

/**
 * Extend the NodeJS global type to store a cached connection.
 * This prevents multiple connections in development (Hot Reload issue).
 */
declare global {
  // eslint-disable-next-line no-var
  var mongooseCache: {
    conn: Mongoose | null;
    promise: Promise<Mongoose> | null;
  } | undefined;
}

/**
 * Initialize cache object if it doesn't exist.
 */
const cached = global.mongooseCache ?? {
  conn: null,
  promise: null,
};

if (!global.mongooseCache) {
  global.mongooseCache = cached;
}

/**
 * Connect to MongoDB using Mongoose.
 * - Reuses existing connection if available.
 * - Prevents creating multiple connections in development.
 */
async function connectToDatabase(): Promise<Mongoose> {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
    };

    cached.promise = mongoose.connect(MONGODB_URI as string, opts);
  }

  cached.conn = await cached.promise;
  return cached.conn;
}

export default connectToDatabase;