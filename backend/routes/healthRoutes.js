import { Router } from 'express'
import mongoose from 'mongoose'
import { ok } from '../utils/apiResponse.js'

const router = Router()
router.get('/', (req, res) =>
  ok(res, { status: 'ok', database: mongoose.connection.readyState === 1 ? 'connected' : 'not connected' })
)
export default router
