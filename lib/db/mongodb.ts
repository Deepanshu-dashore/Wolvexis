import mongoose from "mongoose"

declare global {
  // eslint-disable-next-line no-var
  var mongooseConnection: {
    conn: typeof mongoose | null
    promise: Promise<typeof mongoose> | null
  } | undefined
}

let cached = global.mongooseConnection

if (!cached) {
  cached = global.mongooseConnection = { conn: null, promise: null }
}

function getMongoUri(): string {
  return (
    process.env.MONGODB_URI?.trim() ||
    process.env.MONGODB?.trim() ||
    ""
  )
}

export async function connectToDatabase(): Promise<{
  isConnected: boolean
  isPlaceholder: boolean
  error?: string
}> {
  const mongoUri = getMongoUri()

  // Check if connection string is missing or has Atlas placeholder
  if (!mongoUri) {
    return {
      isConnected: false,
      isPlaceholder: false,
      error: "MONGODB_URI environment variable is not defined",
    }
  }

  if (mongoUri.includes("<db_username>") || mongoUri.includes("<db_password>")) {
    console.warn(
      "[MongoDB] Detected placeholder credentials (<db_username> / <db_password>) in MONGODB_URI. Please update .env with your MongoDB Atlas database username."
    )
    return {
      isConnected: false,
      isPlaceholder: true,
      error: "MongoDB connection string contains <db_username> or <db_password> placeholder.",
    }
  }

  if (cached?.conn && mongoose.connection.readyState === 1) {
    return { isConnected: true, isPlaceholder: false }
  }

  if (!cached?.promise) {
    const opts = {
      bufferCommands: false,
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 5000,
    }

    cached!.promise = mongoose
      .connect(mongoUri, opts)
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
