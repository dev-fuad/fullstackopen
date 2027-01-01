import express, { json } from 'express'
import mongoose from 'mongoose'

import blogsRouter from './controllers/blogs.js'
import { MONGODB_URI } from './utils/config.js'
import logger from './utils/logger.js'
import { errorHandler, unknownEndpoint } from './utils/middleware.js'

const app = express()

mongoose.set('strictQuery', false)
mongoose
  .connect(MONGODB_URI, { family: 4 })
  .then(() => logger.info('Connected to MongoDB'))
  .catch((error) =>
    logger.info('Connection failed with error: ', error.message),
  )

app.use(json())
app.use(logger.request)

app.use('/api/blogs', blogsRouter)

app.use(unknownEndpoint)
app.use(errorHandler)

export default app
