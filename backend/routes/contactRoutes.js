import { Router } from 'express'
import { createMessage } from '../controllers/contactController.js'
import { contactLimiter } from '../middleware/rateLimiters.js'
import { validate } from '../middleware/validate.js'
import { contactSchema } from '../validators/contact.js'

const router = Router()
// Order matters: limit requests, then validate the data, then save it
router.post('/', contactLimiter, validate(contactSchema), createMessage)
export default router
