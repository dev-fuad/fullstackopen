import dotenv from 'dotenv'

dotenv.config()

export const isTestEnv = process.env.NODE_ENV === 'test'
export const isTestOnly = process.execArgv.includes('--test-only')
export const PORT = process.env.PORT
export const MONGODB_URI = isTestEnv
  ? process.env.TEST_MONGODB_URI
  : process.env.MONGODB_URI
