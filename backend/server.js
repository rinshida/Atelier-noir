import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import { env } from './config/env.js'
import { connectDB } from './config/db.js'
import healthRoutes from './routes/healthRoutes.js'
import projectRoutes from './routes/projectRoutes.js'
import contactRoutes from './routes/contactRoutes.js'
import { notFound } from './middleware/notFound.js'
import { errorHandler } from './middleware/errorHandler.js'

const app = express()
if (env.trustProxy) app.set('trust proxy', 1)

app.use(helmet())                              // safer HTTP headers
app.use(cors({ origin: env.clientOrigin }))    // only our frontend may call the API from a browser
app.use(express.json({ limit: '16kb' }))       // reject oversized request bodies

app.use('/api/health', healthRoutes)
app.use('/api/projects', projectRoutes)
app.use('/api/contact', contactRoutes)

app.use(notFound)
app.use(errorHandler)

await connectDB()
app.listen(env.port, () => console.log(`API running on http://localhost:${env.port}`))
