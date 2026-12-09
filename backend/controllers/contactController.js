import Message from '../models/Message.js'
import { ok } from '../utils/apiResponse.js'
import { asyncHandler } from '../utils/asyncHandler.js'

// POST /api/contact
export const createMessage = asyncHandler(async (req, res) => {
  const { website, ...fields } = req.body

  // Honeypot: real visitors never see or fill this field. If it has content, it is a bot.
  // We answer "success" without saving, so the bot learns nothing.
  if (website) return ok(res, { message: 'Thank you. Your message has been sent.' }, 201)

  await Message.create(fields)
  ok(res, { message: 'Thank you. Your message has been sent.' }, 201)
})
