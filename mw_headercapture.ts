import { Request, Response, NextFunction } from "express";

// Extend Express Request type to include custom metadata
export interface IRequestWithMeta extends Request {
  meta?: {
    channelId?: string;
    uniqueReferenceCode?: string;
    timestamp?: string;
  };
}

export const headerCaptureMiddleware = (
  req: IRequestWithMeta,
  res: Response,
  next: NextFunction
) => {
  const channelId = (req.headers["channelid"] ||
    req.headers["channel-id"]) as string | undefined;

  const uniqueReferenceCode = (req.headers["uniquereferencecode"] ||
    req.headers["unique-reference-code"]) as string | undefined;

  const timestamp = (req.headers["timestamp"] ||
    req.headers["time-stamp"]) as string | undefined;

  req.meta = {
    channelId: channelId || "UNKNOWN",
    uniqueReferenceCode: uniqueReferenceCode || "NOT_PROVIDED",
    timestamp: timestamp || new Date().toISOString(),
  };

  // Optional: log for observability
  console.log("Request Meta:", req.meta);

  next();
};