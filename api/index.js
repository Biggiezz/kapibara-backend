import { createApp } from '../src/app.js';
import { connectDatabase } from '../src/config/database.js';

const app = createApp();
let isConnected = false;

/**
 * Vercel Serverless Function handler for Express app.
 * @param {import('http').IncomingMessage} req
 * @param {import('http').ServerResponse} res
 */
export default async function handler(req, res) {
  if (!isConnected) {
    await connectDatabase();
    isConnected = true;
  }

  return app(req, res);
}
