import { isTestEnv } from './config.js'

const info = (...params) => {
  if (!isTestEnv) {
    console.log(...params)
  }
}

const error = (...params) => {
  if (!isTestEnv) {
    console.error(...params)
  }
}

export default { info, error }
