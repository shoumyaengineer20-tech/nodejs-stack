// src/middleware/logger.middleware.ts
import { Request, Response, NextFunction } from "express";

export const loggerMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const start = Date.now();

  // Log request details
  console.log(`[REQUEST] ${req.method} ${req.originalUrl} - ${new Date().toISOString()}`);

  // Capture response finish event
  res.on("finish", () => {
    const duration = Date.now() - start;

    console.log(
      `[RESPONSE] ${req.method} ${req.originalUrl} ${res.statusCode} - ${duration}ms`
    );
  });

  next();
};