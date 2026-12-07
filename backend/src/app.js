import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { env } from "./config/env.js";

const app = express();

app.use(helmet());
app.use(cors({origin:env.frontendUrl}));
app.use(express.json());
app.use(morgan("dev"));

app.get("/api/health", (req, res) => res.json({ status: "ok"}));
app.use(notFound);
app.use(errorHandler);

export default app;