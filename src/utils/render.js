import { Eta } from "eta";

import { config } from "../config.js";

const eta = new Eta({
  views: config.paths.views,
  cache: config.isProd,
  debug: config.isDev,
});

export default (view, data = {}) => {
  return eta.render(view, data);
};
