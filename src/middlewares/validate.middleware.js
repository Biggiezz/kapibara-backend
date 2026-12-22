/**
 * @typedef {Object} ValidationSchemas
 * @property {import('zod').ZodTypeAny} [body]
 * @property {import('zod').ZodTypeAny} [query]
 * @property {import('zod').ZodTypeAny} [params]
 */

/**
 * Express middleware for validating request body, query, and params using Zod schemas.
 * @param {ValidationSchemas} schemas
 * @returns {import('express').RequestHandler}
 */
export const validate = (schemas) => {
  return async (req, _res, next) => {
    try {
      if (schemas.body) {
        req.body = await schemas.body.parseAsync(req.body);
      }
      if (schemas.query) {
        req.query = await schemas.query.parseAsync(req.query);
      }
      if (schemas.params) {
        req.params = await schemas.params.parseAsync(req.params);
      }
      next();
    } catch (error) {
      next(error);
    }
  };
};
