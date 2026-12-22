import { ApiError } from "../utils/ApiError.js";

/**
 * 404 Not Found middleware.
 * @param {import('express').Request} req
 * @param {import('express').Response} _res
 * @param {import('express').NextFunction} next
 * @returns {void}
 */
export const notFoundMiddleware = (req, _res, next) => {
  next(new ApiError(404, `Route ${req.originalUrl} not found`));
};
