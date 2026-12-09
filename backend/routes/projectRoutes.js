import { Router } from 'express'
import { getProjects, getFeaturedProjects, getProjectBySlug } from '../controllers/projectController.js'

const router = Router()
router.get('/', getProjects)
router.get('/featured', getFeaturedProjects)   // must come before '/:slug', or "featured" would be read as a slug
router.get('/:slug', getProjectBySlug)
export default router
