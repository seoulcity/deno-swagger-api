import { Router } from "../deps.ts";

const router = new Router();

/**
 * Root endpoint - API information
 */
router.get("/", (ctx) => {
  ctx.response.body = {
    name: "Deno User API",
    version: "1.0.0",
    description: "A FastAPI-style REST API built with Deno and Oak",
    documentation: "/docs",
    openapi: "/openapi.json",
    endpoints: {
      users: "/api/users",
    },
  };
});

/**
 * Health check endpoint
 */
router.get("/health", (ctx) => {
  ctx.response.body = {
    status: "healthy",
    timestamp: new Date().toISOString(),
  };
});

export default router;

