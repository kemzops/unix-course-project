import path from "node:path";

export const root = process.cwd();

export const port = Number(process.env.SERVER_PORT) || 3000;

const isDev = process.env.NODE_ENV === "development";
const isProd = process.env.NODE_ENV === "production";
const isTest = process.env.NODE_ENV === "test";

export const config = {
  port,
  root,

  isDev,
  isProd,
  isTest,
  trustProxy: isProd ? 1 : false,

  paths: {
    views: path.join(root, "src", "views"),
    public: path.join(root, "src", "public"),
  },

  helmet: {},
  compression: {},
  urlEncoded: { extended: true, limit: "1kb" },

  rateLimit: {
    statusCode: 429,
    message: "TAKE A BREAK :)",
    options: {
      windowMs: 5 * 60 * 1000,
      limit: 300,
      standardHeaders: "draft-8",
      legacyHeaders: false,
      ipv6Subnet: 56,
    },
  },

  staticMaxAge: isDev ? 0 : "7d",
};