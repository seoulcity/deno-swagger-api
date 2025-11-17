import { Application, Router, oakCors } from "./deps.ts";
import indexRouter from "./routes/index.ts";
import usersRouter from "./routes/users.ts";
import { openApiSpec } from "./openapi/spec.ts";
import {
  serveOpenAPISpec,
  serveSwaggerUI,
} from "./openapi/swagger-ui.ts";

const app = new Application();
const PORT = 8000;

// Logger middleware
app.use(async (ctx, next) => {
  const start = Date.now();
  await next();
  const ms = Date.now() - start;
  console.log(`${ctx.request.method} ${ctx.request.url} - ${ms}ms`);
});

// CORS middleware - allow all origins for development
app.use(
  oakCors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

// Error handling middleware
app.use(async (ctx, next) => {
  try {
    await next();
  } catch (err) {
    console.error("Error:", err);
    ctx.response.status = 500;
    ctx.response.body = {
      error: "InternalServerError",
      message: err instanceof Error ? err.message : "An unexpected error occurred",
      statusCode: 500,
    };
  }
});

// Documentation routes
const docsRouter = new Router();
docsRouter.get("/docs", serveSwaggerUI);
docsRouter.get("/openapi.json", serveOpenAPISpec(openApiSpec));

// Register all routers
app.use(docsRouter.routes());
app.use(docsRouter.allowedMethods());
app.use(indexRouter.routes());
app.use(indexRouter.allowedMethods());
app.use(usersRouter.routes());
app.use(usersRouter.allowedMethods());

// Start server
console.log(`
🚀 Server is running on http://localhost:${PORT}

📚 API Documentation (Swagger UI): http://localhost:${PORT}/docs
📄 OpenAPI Specification: http://localhost:${PORT}/openapi.json
🏥 Health Check: http://localhost:${PORT}/health
👤 Users API: http://localhost:${PORT}/api/users

Press Ctrl+C to stop the server
`);

await app.listen({ port: PORT });

