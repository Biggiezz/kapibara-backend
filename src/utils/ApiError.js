/**
 * @typedef {Object} ApiErrorDetail
 * @property {string} [field]
 * @property {string} message
 */

export class ApiError extends Error {
  /**
   * @param {number} statusCode
   * @param {string} message
   * @param {ApiErrorDetail[]} [errors=[]]
   * @param {boolean} [isOperational=true]
   */
  constructor(statusCode, message, errors = [], isOperational = true) {
    super(message);
    this.statusCode = statusCode;
    this.errors = errors;
    this.isOperational = isOperational;
    Object.setPrototypeOf(this, new.target.prototype);
    Error.captureStackTrace(this, this.constructor);
  }
}
