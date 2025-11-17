import { Router, type Context } from "../deps.ts";
import { UserController } from "../controllers/users.ts";
import type {
  CreateUserRequest,
  UpdateUserRequest,
} from "../types/user.ts";

const router = new Router();

/**
 * GET /api/users - Get all users
 */
router.get("/api/users", async (ctx: Context) => {
  try {
    const users = UserController.getAllUsers();
    ctx.response.status = 200;
    ctx.response.body = {
      success: true,
      data: users,
    };
  } catch (error) {
    ctx.response.status = 500;
    ctx.response.body = {
      error: "InternalServerError",
      message: error instanceof Error ? error.message : "An error occurred",
      statusCode: 500,
    };
  }
});

/**
 * GET /api/users/:id - Get a specific user by ID
 */
router.get("/api/users/:id", async (ctx: Context) => {
  try {
    const { id } = ctx.params;
    const user = UserController.getUserById(id);

    if (!user) {
      ctx.response.status = 404;
      ctx.response.body = {
        error: "NotFound",
        message: `User with id '${id}' not found`,
        statusCode: 404,
      };
      return;
    }

    ctx.response.status = 200;
    ctx.response.body = {
      success: true,
      data: user,
    };
  } catch (error) {
    ctx.response.status = 500;
    ctx.response.body = {
      error: "InternalServerError",
      message: error instanceof Error ? error.message : "An error occurred",
      statusCode: 500,
    };
  }
});

/**
 * POST /api/users - Create a new user
 */
router.post("/api/users", async (ctx: Context) => {
  try {
    const body = ctx.request.body();
    if (body.type !== "json") {
      ctx.response.status = 400;
      ctx.response.body = {
        error: "BadRequest",
        message: "Request body must be JSON",
        statusCode: 400,
      };
      return;
    }

    const userData: CreateUserRequest = await body.value;

    // Validate required fields
    if (!userData.name || !userData.email) {
      ctx.response.status = 400;
      ctx.response.body = {
        error: "BadRequest",
        message: "Name and email are required",
        statusCode: 400,
      };
      return;
    }

    const newUser = UserController.createUser(userData);

    ctx.response.status = 201;
    ctx.response.body = {
      success: true,
      data: newUser,
      message: "User created successfully",
    };
  } catch (error) {
    ctx.response.status = 400;
    ctx.response.body = {
      error: "BadRequest",
      message: error instanceof Error ? error.message : "Invalid request",
      statusCode: 400,
    };
  }
});

/**
 * PUT /api/users/:id - Update an existing user
 */
router.put("/api/users/:id", async (ctx: Context) => {
  try {
    const { id } = ctx.params;

    if (!UserController.userExists(id)) {
      ctx.response.status = 404;
      ctx.response.body = {
        error: "NotFound",
        message: `User with id '${id}' not found`,
        statusCode: 404,
      };
      return;
    }

    const body = ctx.request.body();
    if (body.type !== "json") {
      ctx.response.status = 400;
      ctx.response.body = {
        error: "BadRequest",
        message: "Request body must be JSON",
        statusCode: 400,
      };
      return;
    }

    const userData: UpdateUserRequest = await body.value;
    const updatedUser = UserController.updateUser(id, userData);

    if (!updatedUser) {
      ctx.response.status = 404;
      ctx.response.body = {
        error: "NotFound",
        message: `User with id '${id}' not found`,
        statusCode: 404,
      };
      return;
    }

    ctx.response.status = 200;
    ctx.response.body = {
      success: true,
      data: updatedUser,
      message: "User updated successfully",
    };
  } catch (error) {
    ctx.response.status = 400;
    ctx.response.body = {
      error: "BadRequest",
      message: error instanceof Error ? error.message : "Invalid request",
      statusCode: 400,
    };
  }
});

/**
 * DELETE /api/users/:id - Delete a user
 */
router.delete("/api/users/:id", async (ctx: Context) => {
  try {
    const { id } = ctx.params;

    if (!UserController.userExists(id)) {
      ctx.response.status = 404;
      ctx.response.body = {
        error: "NotFound",
        message: `User with id '${id}' not found`,
        statusCode: 404,
      };
      return;
    }

    const deleted = UserController.deleteUser(id);

    if (!deleted) {
      ctx.response.status = 404;
      ctx.response.body = {
        error: "NotFound",
        message: `User with id '${id}' not found`,
        statusCode: 404,
      };
      return;
    }

    ctx.response.status = 200;
    ctx.response.body = {
      success: true,
      message: "User deleted successfully",
    };
  } catch (error) {
    ctx.response.status = 500;
    ctx.response.body = {
      error: "InternalServerError",
      message: error instanceof Error ? error.message : "An error occurred",
      statusCode: 500,
    };
  }
});

export default router;

