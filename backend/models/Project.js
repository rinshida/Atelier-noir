import mongoose from 'mongoose'

export const CATEGORIES = ['Residential', 'Commercial', 'Hospitality', 'Interior']

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 120 },
    // The slug is the readable URL part, e.g. "house-on-the-ridge" in /projects/house-on-the-ridge
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true, match: /^[a-z0-9]+(?:-[a-z0-9]+)*$/ },
    category: { type: String, required: true, enum: CATEGORIES },
    description: { type: String, required: true, trim: true, maxlength: 2000 },
    location: { type: String, trim: true, default: '' },
    year: { type: Number, min: 1900, max: 2100 },
    area: { type: String, trim: true, default: '' },
    detailedDescription: { type: String, trim: true, maxlength: 4000, default: '' },
    designConcept: { type: String, trim: true, maxlength: 2000, default: '' },
    materials: { type: [String], default: [] },
    features: { type: [String], default: [] },
    // Image paths are relative to frontend/src/assets/images/ (see docs/IMAGE_GUIDE.md)
    coverImage: { type: String, default: '' },
    gallery: { type: [String], default: [] },
    featured: { type: Boolean, default: false },
  },
  { timestamps: { createdAt: true, updatedAt: false } } // adds createdAt automatically
)

projectSchema.index({ featured: 1, year: -1 })

export default mongoose.model('Project', projectSchema)
