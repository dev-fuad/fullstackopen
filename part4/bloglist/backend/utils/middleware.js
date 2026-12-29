import logger from './logger.js'

export const unknownEndpoint = (_, res) => {
  res.status(404).send({ error: 'unknown endpoint' })
}

export const errorHandler = (error, _, res, next) => {
  logger.error(error.message)

  if (error.name === 'CastError') {
    return res.status(400).send({ error: 'malformatted id' })
  } else if (error.name === 'ValidationError') {
    return res.status(400).json({ error: error.message })
  }

  next(error)
}

