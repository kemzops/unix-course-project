import "dotenv/config";

import app from "./app.js";
import { config } from "./config.js";

const server = app.listen(config.port, () => {
  console.log(`[EXPRESS] HTTP Server started on port ${config.port}`);
});

server.on("error", (error) => {
  console.error(`[EXPRESS] Server error: ${error.message}`);

  if (error.code === "EADDRINUSE") {
    process.exit(1);
  } else {
    exitHandler("SERVER_ERROR", 1);
  }
});

function exitHandler(signal = "EXIT", exitCode = 0) {
  console.log(`[EXPRESS] Shutdown signal: ${signal}, Server closing...`);

  server.close((error) => {
    if (error) {
      console.error("[EXPRESS] Error closing server:", error);
      process.exit(1);
    }
    process.exit(exitCode);
  });
}

process.on("SIGINT", () => exitHandler("SIGINT"));
process.on("SIGTERM", () => exitHandler("SIGTERM"));
process.on("unhandledRejection", (error) => {
  console.error("[MRTS] Error unhandledRejection:", error);
});
