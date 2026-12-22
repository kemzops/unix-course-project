import express from "express";
import helmet from "helmet";
import compression from "compression";

const app = express();

import { config } from "./config.js";

import limiter from "./middleware/rateLimit.middleware.js";
import error from "./middleware/error.middleware.js";
import main from "./routes/main.routes.js";

app.disable("x-powered-by");
app.set("trust proxy", config.trustProxy);
app.use(helmet(config.helmet));
app.use(compression(config.compression));

app.use(express.json());
app.use(express.urlencoded(config.urlEncoded));

/* ROUTES UNDER HERE :) */
app.use(express.static(config.paths.public, { maxAge: config.staticMaxAge }));

app.use(limiter);

app.use("/", main);

app.use((req, res) => res.status(404).send());
app.use(error);

export default app;
