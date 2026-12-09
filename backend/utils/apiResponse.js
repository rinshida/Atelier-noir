// Every API response uses one of these two shapes, so the frontend can rely on them.
export const ok = (res, data, status = 200) => res.status(status).json({ success: true, data })
export const fail = (res, message, status = 400, details) =>
  res.status(status).json({ success: false, error: { message, ...(details && { details }) } })
