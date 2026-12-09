import { fail } from '../utils/apiResponse.js'

// Express recognises this as the error handler because it has four parameters.
// eslint-disable-next-line no-unused-vars
export const errorHandler = (err, req, res, next) => {
  let status = err.status || 500
  let message = err.message

  if (err.type === 'entity.parse.failed') { status = 400; message = 'The request body is not valid JSON.' }
  else if (err.type === 'entity.too.large') { status = 413; message = 'The request is too large.' }
  else if (err.name === 'CastError') { status = 400; message = 'Invalid value in the request.' }
  else if (err.name === 'ValidationError') { status = 400 }
  else if (err.code === 11000) { status = 409; message = 'That item already exists.' }

  // Never show internal details of server errors to the browser
  if (status >= 500) {
    console.error(err)
    message = 'Something went wrong on the server.'
  }
  fail(res, message, status)
}
