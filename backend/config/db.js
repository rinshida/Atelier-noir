import mongoose from 'mongoose'
import { env } from './env.js'

export async function connectDB() {
  if (!env.mongoUri) {
    console.error('MONGODB_URI is missing. Copy backend/.env.example to backend/.env and set it.')
    process.exit(1)
  }
  try {
    await mongoose.connect(env.mongoUri, { serverSelectionTimeoutMS: 5000 })
    console.log('MongoDB connected')
  } catch (err) {
    console.error('MongoDB connection failed:', err.message)
    console.error('Check that MongoDB is running (local) or that your Atlas URI and IP access list are correct.')
    process.exit(1)
  }
}
