import { rateLimit } from "express-rate-limit";
import { config } from "../config.js";

export default rateLimit({
  ...config.rateLimit.options,

  handler: (req, res, next, options) => {
    return res
      .status(config.rateLimit.statusCode)
      .send(config.rateLimit.message);
  },
});
