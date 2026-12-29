import { randomUUID } from "crypto";
import { Request, Response, NextFunction } from "express";
import { ENV } from "../config/env";

export function visitor(req: Request, res: Response, next: NextFunction) {
  let visitorId = req.signedCookies.visitorId;

  if (!visitorId) {
    visitorId = randomUUID();
    res.cookie("visitorId", visitorId, {
      httpOnly: true,
      signed: true,
      sameSite: "lax",
      secure: ENV.NODE_ENV === "production",
      maxAge: 1000 * 60 * 60 * 24 * 365,
    });
  }
  res.locals.visitorId = visitorId;
  next();
}
