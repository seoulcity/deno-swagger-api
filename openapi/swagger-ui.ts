import type { Context } from "../deps.ts";

/**
 * Swagger UI HTML page that loads from CDN
 * This provides a FastAPI-like interactive documentation interface
 */
export function getSwaggerUIHTML(openApiSpecUrl: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>API Documentation - Swagger UI</title>
  <link rel="stylesheet" type="text/css" href="https://unpkg.com/swagger-ui-dist@5.10.3/swagger-ui.css">
  <link rel="icon" type="image/png" href="https://unpkg.com/swagger-ui-dist@5.10.3/favicon-32x32.png" sizes="32x32">
  <style>
    html {
      box-sizing: border-box;
      overflow: -moz-scrollbars-vertical;
      overflow-y: scroll;
    }
    *, *:before, *:after {
      box-sizing: inherit;
    }
    body {
      margin: 0;
      padding: 0;
    }
  </style>
</head>
<body>
  <div id="swagger-ui"></div>
  <script src="https://unpkg.com/swagger-ui-dist@5.10.3/swagger-ui-bundle.js"></script>
  <script src="https://unpkg.com/swagger-ui-dist@5.10.3/swagger-ui-standalone-preset.js"></script>
  <script>
    window.onload = function() {
      const ui = SwaggerUIBundle({
        url: "${openApiSpecUrl}",
        dom_id: '#swagger-ui',
        deepLinking: true,
        presets: [
          SwaggerUIBundle.presets.apis,
          SwaggerUIStandalonePreset
        ],
        plugins: [
          SwaggerUIBundle.plugins.DownloadUrl
        ],
        layout: "StandaloneLayout",
        defaultModelsExpandDepth: 1,
        defaultModelExpandDepth: 1,
        docExpansion: "list",
        filter: true,
        showExtensions: true,
        showCommonExtensions: true
      });
      window.ui = ui;
    };
  </script>
</body>
</html>`;
}

/**
 * Middleware to serve Swagger UI documentation
 */
export async function serveSwaggerUI(ctx: Context) {
  const html = getSwaggerUIHTML("/openapi.json");
  ctx.response.headers.set("Content-Type", "text/html");
  ctx.response.body = html;
}

/**
 * Middleware to serve OpenAPI specification JSON
 */
export function serveOpenAPISpec(spec: unknown) {
  return async (ctx: Context) => {
    ctx.response.headers.set("Content-Type", "application/json");
    ctx.response.body = JSON.stringify(spec, null, 2);
  };
}

