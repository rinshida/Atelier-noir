// Express 4 does not catch errors from async functions by itself. This wrapper passes them to the error handler.
export const asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next)
