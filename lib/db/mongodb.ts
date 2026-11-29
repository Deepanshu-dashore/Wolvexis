import mongoose from "mongoose"

declare global {
  // eslint-disable-next-line no-var
  var mongooseConnection: {
    conn: typeof mongoose | null
    promise: Promise<typeof mongoose> | null
  } | undefined
}

const MONGODB_URI =
  process.env.MONGODB_URI?.trim() ||
  process.env.MONGODB?.trim() ||
  ""

let cached = global.mongooseConnection

if (!cached) {
  cached = global.mongooseConnection = { conn: null, promise: null }
}

export async function connectToDatabase(): Promise<{
  isConnected: boolean
  isPlaceholder: boolean
  error?: string
}> {
  // Check if connection string is missing or has Atlas placeholder
  if (!MONGODB_URI) {
    return {
      isConnected: false,
      isPlaceholder: false,
      error: "MONGODB_URI environment variable is not defined",
    }
  }

  if (MONGODB_URI.includes("<db_username>") || MONGODB_URI.includes("<db_password>")) {
    console.warn(
      "[MongoDB] Detected placeholder credentials (<db_username> / <db_password>) in MONGODB_URI. Please update .env with your MongoDB Atlas database username."
    )
    return {
      isConnected: false,
      isPlaceholder: true,
      error: "MongoDB connection string contains <db_username> placeholder.",
    }
  }

  if (cached?.conn) {
    return { isConnected: true, isPlaceholder: false }
  }

  if (!cached?.promise) {
    const opts = {
      bufferCommands: false,
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 5000,
    }

    cached!.promise = mongoose
      .connect(MONGODB_URI, opts)
      .then((m) => {
        console.info("[MongoDB] Connected successfully to cluster.")
        return m
      })
      .catch((err) => {
        console.error("[MongoDB] Connection failure:", err.message)
        cached!.promise = null
        throw err
      })
  }

  try {
    cached!.conn = await cached!.promise
    return { isConnected: true, isPlaceholder: false }
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Database connection failed"
    return { isConnected: false, isPlaceholder: false, error: message }
  }
}

export default connectToDatabase
