import express, { Application, Request, Response } from "express";
import cors from "cors";
import { ENV } from "./config/env";
import ratelimit from "express-rate-limit";
import { errorHandler } from "./middleware/errorHandler";
import executeRoute from "./modules/execution/execution.routes";
import historyRoute from "./modules/history/history.routes";
import { visitor } from "./middleware/visitor";
import cookieParser from "cookie-parser";

const app: Application = express();

const limiter = ratelimit({ windowMs: 60 * 1000, max: 30 });

app.use(
  cors({
    origin: ENV.CORS_ORIGIN || "http://localhost:5173",
    credentials: true,
  }),
);
app.use(limiter);
app.use(cookieParser(ENV.COOKIE_SECRET));
app.use(visitor);
app.use(express.json());
app.get("/", (_req: Request, res: Response) => {
  res.json({ status: "ok", message: "Remote Code Executor is running" });
});

app.use("/api", executeRoute);
app.use("/api", historyRoute);
app.use(errorHandler);

export default app;
