import { styleText } from 'node:util'
import { isTestEnv, isTestOnly } from './config.js'

const getStatusColor = (status) => {
  if (status >= 500) return 'red';
  if (status >= 400) return 'yellow';
  if (status >= 300) return 'cyan';
  if (status >= 200) return 'green';
  return 'white';
};

const request = (req, res, next) => {
  if (isTestEnv && !isTestOnly) {
    next()
    return
  }

  const start = performance.now()
  const method = styleText(['#ff8700', 'bold'], req.method);
  const path = styleText('blue', req.path);
  console.log(`${method} ${path}`)

  if (req.body && Object.keys(req.body).length > 0) {
    const body = JSON.stringify(req.body)
    console.log(styleText('grey', body))
  }

  res.on('finish', () => {
    const duration = (performance.now() - start).toFixed(2);
    const statusColor = getStatusColor(res.statusCode)
    console.log(styleText(statusColor, `${res.statusCode} ${duration} ms`))
  })

  next()
}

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

export default { info, error, request }
