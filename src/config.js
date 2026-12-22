import path from "node:path";

export const root = process.cwd();

export const port = Number(process.env.SERVER_PORT) || 3000;

export const config = {
  port,
  root,

  isDev: process.env.NODE_ENV === "development",
  isProd: process.env.NODE_ENV === "production",
  isTest: process.env.NODE_ENV === "test",
  trustProxy: process.env.NODE_ENV === "production" ? 1 : false,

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

  staticMaxAge: "7d",
};
