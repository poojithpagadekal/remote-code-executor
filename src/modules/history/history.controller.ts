import { Request, Response, NextFunction } from "express";
import { getExecution, getExecutions } from "./history.service";
import logger from "../../config/logger";
import { validate } from "uuid";

export async function listExecutions(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const visitorId = res.locals.visitorId;
    const cursor = req.query.cursor;
    if (
      cursor !== undefined &&
      (!validate(cursor) || typeof cursor !== "string")
    ) {
      res.status(400).json({ error: "Invalid cursor" });
      return;
    }
    const records = await getExecutions(visitorId, cursor);
    logger.info({ count: records.items.length }, "Fetched execution history");
    res.json(records);
  } catch (error) {
    console.log(error);
    next(error);
  }
}

export async function getExecutionById(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const record = await getExecution(req.params.id as string);
    if (!record) {
      res.status(404).json({ error: "Execution not found" });
      return;
    }
    res.json(record);
  } catch (error) {
    next(error);
  }
}
