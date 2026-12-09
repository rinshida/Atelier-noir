import rateLimit from 'express-rate-limit'
import { fail } from '../utils/apiResponse.js'

// At most 5 contact messages per visitor (by IP address) every 15 minutes.
export const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  handler: (req, res) => fail(res, 'Too many messages sent. Please try again in a few minutes.', 429),
})
