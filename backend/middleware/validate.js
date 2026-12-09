import { fail } from '../utils/apiResponse.js'

// Checks req.body against a zod schema. On success the cleaned data replaces req.body.
export const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body)
  if (!result.success) {
    return fail(res, 'Please check the highlighted fields.', 400, result.error.flatten().fieldErrors)
  }
  req.body = result.data
  next()
}
