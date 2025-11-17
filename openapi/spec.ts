/**
 * OpenAPI 3.0 Specification for the User API
 */
export const openApiSpec = {
  openapi: "3.0.0",
  info: {
    title: "Deno User API",
    description: "A FastAPI-style REST API built with Deno and Oak framework",
    version: "1.0.0",
    contact: {
      name: "API Support",
      email: "support@example.com",
    },
  },
  servers: [
    {
      url: "http://localhost:8000",
      description: "Development server",
    },
  ],
  tags: [
    {
      name: "users",
      description: "User management operations",
    },
  ],
  paths: {
    "/api/users": {
      get: {
        tags: ["users"],
        summary: "Get all users",
        description: "Retrieve a list of all users in the system",
        responses: {
          "200": {
            description: "Successful response",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    success: {
                      type: "boolean",
                      example: true,
                    },
                    data: {
                      type: "array",
                      items: {
                        $ref: "#/components/schemas/User",
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
      post: {
        tags: ["users"],
        summary: "Create a new user",
        description: "Create a new user with the provided information",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/CreateUserRequest",
              },
            },
          },
        },
        responses: {
          "201": {
            description: "User created successfully",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    success: {
                      type: "boolean",
                      example: true,
                    },
                    data: {
                      $ref: "#/components/schemas/User",
                    },
                    message: {
                      type: "string",
                      example: "User created successfully",
                    },
                  },
                },
              },
            },
          },
          "400": {
            description: "Bad request",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse",
                },
              },
            },
          },
        },
      },
    },
    "/api/users/{id}": {
      get: {
        tags: ["users"],
        summary: "Get user by ID",
        description: "Retrieve a specific user by their ID",
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            description: "User ID",
            schema: {
              type: "string",
            },
          },
        ],
        responses: {
          "200": {
            description: "Successful response",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    success: {
                      type: "boolean",
                      example: true,
                    },
                    data: {
                      $ref: "#/components/schemas/User",
                    },
                  },
                },
              },
            },
          },
          "404": {
            description: "User not found",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse",
                },
              },
            },
          },
        },
      },
      put: {
        tags: ["users"],
        summary: "Update user",
        description: "Update an existing user's information",
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            description: "User ID",
            schema: {
              type: "string",
            },
          },
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/UpdateUserRequest",
              },
            },
          },
        },
        responses: {
          "200": {
            description: "User updated successfully",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    success: {
                      type: "boolean",
                      example: true,
                    },
                    data: {
                      $ref: "#/components/schemas/User",
                    },
                    message: {
                      type: "string",
                      example: "User updated successfully",
                    },
                  },
                },
              },
            },
          },
          "404": {
            description: "User not found",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse",
                },
              },
            },
          },
        },
      },
      delete: {
        tags: ["users"],
        summary: "Delete user",
        description: "Delete a user from the system",
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            description: "User ID",
            schema: {
              type: "string",
            },
          },
        ],
        responses: {
          "200": {
            description: "User deleted successfully",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    success: {
                      type: "boolean",
                      example: true,
                    },
                    message: {
                      type: "string",
                      example: "User deleted successfully",
                    },
                  },
                },
              },
            },
          },
          "404": {
            description: "User not found",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse",
                },
              },
            },
          },
        },
      },
    },
  },
  components: {
    schemas: {
      User: {
        type: "object",
        required: ["id", "name", "email", "createdAt", "updatedAt"],
        properties: {
          id: {
            type: "string",
            description: "Unique identifier for the user",
            example: "550e8400-e29b-41d4-a716-446655440000",
          },
          name: {
            type: "string",
            description: "User's full name",
            example: "John Doe",
          },
          email: {
            type: "string",
            format: "email",
            description: "User's email address",
            example: "john.doe@example.com",
          },
          age: {
            type: "integer",
            description: "User's age",
            example: 30,
            minimum: 0,
            maximum: 150,
          },
          createdAt: {
            type: "string",
            format: "date-time",
            description: "Timestamp when the user was created",
            example: "2024-01-01T00:00:00.000Z",
          },
          updatedAt: {
            type: "string",
            format: "date-time",
            description: "Timestamp when the user was last updated",
            example: "2024-01-01T00:00:00.000Z",
          },
        },
      },
      CreateUserRequest: {
        type: "object",
        required: ["name", "email"],
        properties: {
          name: {
            type: "string",
            description: "User's full name",
            example: "John Doe",
            minLength: 1,
            maxLength: 100,
          },
          email: {
            type: "string",
            format: "email",
            description: "User's email address",
            example: "john.doe@example.com",
          },
          age: {
            type: "integer",
            description: "User's age (optional)",
            example: 30,
            minimum: 0,
            maximum: 150,
          },
        },
      },
      UpdateUserRequest: {
        type: "object",
        properties: {
          name: {
            type: "string",
            description: "User's full name",
            example: "Jane Doe",
            minLength: 1,
            maxLength: 100,
          },
          email: {
            type: "string",
            format: "email",
            description: "User's email address",
            example: "jane.doe@example.com",
          },
          age: {
            type: "integer",
            description: "User's age",
            example: 31,
            minimum: 0,
            maximum: 150,
          },
        },
      },
      ErrorResponse: {
        type: "object",
        required: ["error", "message", "statusCode"],
        properties: {
          error: {
            type: "string",
            description: "Error type",
            example: "NotFound",
          },
          message: {
            type: "string",
            description: "Error message",
            example: "User not found",
          },
          statusCode: {
            type: "integer",
            description: "HTTP status code",
            example: 404,
          },
        },
      },
    },
  },
};

