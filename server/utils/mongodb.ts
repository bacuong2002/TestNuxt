import mongoose from 'mongoose'

let isConnected = false

export async function connectDB() {
  if (isConnected || mongoose.connection.readyState === 1) return

  const config = useRuntimeConfig()
  const uri = config.mongodbUri

  if (!uri) throw new Error('Missing MONGODB_URI')

  try {
    await mongoose.connect(uri)
    isConnected = true

    console.log('✅ MongoDB Connected')
  } catch (err) {
    console.error('❌ MongoDB connection failed:', err)
    throw err
  }
}