import Project, { CATEGORIES } from '../models/Project.js'
import { ok } from '../utils/apiResponse.js'
import { HttpError } from '../utils/httpError.js'
import { asyncHandler } from '../utils/asyncHandler.js'

const SORT = { year: -1, title: 1 }  // newest first, then alphabetical
const FIELDS = '-__v'

// GET /api/projects          optional: ?category=Residential
export const getProjects = asyncHandler(async (req, res) => {
  const { category } = req.query
  const filter = {}
  if (category !== undefined) {
    // Only accept known categories, never pass raw query values to the database
    if (typeof category !== 'string' || !CATEGORIES.includes(category)) throw new HttpError(400, `Category must be one of: ${CATEGORIES.join(', ')}.`)
    filter.category = category
  }
  ok(res, await Project.find(filter).select(FIELDS).sort(SORT).lean())
})

// GET /api/projects/featured
export const getFeaturedProjects = asyncHandler(async (req, res) => {
  ok(res, await Project.find({ featured: true }).select(FIELDS).sort(SORT).limit(6).lean())
})

// GET /api/projects/:slug
export const getProjectBySlug = asyncHandler(async (req, res) => {
  const { slug } = req.params
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) throw new HttpError(404, 'Project not found.')
  const project = await Project.findOne({ slug }).select(FIELDS).lean()
  if (!project) throw new HttpError(404, 'Project not found.')
  ok(res, project)
})
