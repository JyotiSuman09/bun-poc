import { serve } from "bun";
import { router } from "./routes/index.js";
import { logger } from "./middlewares/logger.js";
import { config } from "./config/env.js";

const PORT = config.port;

serve({
  port: PORT,
  fetch(request, server) {
    logger.info(`${request.method} ${new URL(request.url).pathname}`);
    return router(request) || new Response("Not Found", { status: 404 });
  },
  error() {
    return new Response("Internal Server Error", { status: 500 });
  },
});

logger.info(`🚀 Server running on http://localhost:${PORT}`);
