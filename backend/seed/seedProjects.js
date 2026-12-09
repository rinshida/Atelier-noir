import mongoose from 'mongoose'
import { connectDB } from '../config/db.js'
import Project from '../models/Project.js'
import { projects } from './projects.js'

// Adds the dummy projects, or updates them if they already exist (matched by slug).
// It never deletes anything, so projects you added yourself are safe.
await connectDB()
const result = await Project.bulkWrite(
  projects.map((p) => ({ updateOne: { filter: { slug: p.slug }, update: { $set: p }, upsert: true } }))
)
console.log(`Seed done: ${result.upsertedCount} added, ${result.modifiedCount} updated, ${projects.length} total.`)
await mongoose.disconnect()
