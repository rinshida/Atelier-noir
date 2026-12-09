// Throw this from a controller to send a specific status and message to the browser.
export class HttpError extends Error {
  constructor(status, message) {
    super(message)
    this.status = status
  }
}
