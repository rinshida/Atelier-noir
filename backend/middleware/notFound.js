import { fail } from '../utils/apiResponse.js'
export const notFound = (req, res) => fail(res, `Route not found: ${req.originalUrl}`, 404)
