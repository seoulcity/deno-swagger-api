/**
 * User interface representing a user in the system
 */
export interface User {
  id: string;
  name: string;
  email: string;
  age?: number;
  createdAt: string;
  updatedAt: string;
}

/**
 * CreateUserRequest interface for creating a new user
 */
export interface CreateUserRequest {
  name: string;
  email: string;
  age?: number;
}

/**
 * UpdateUserRequest interface for updating an existing user
 */
export interface UpdateUserRequest {
  name?: string;
  email?: string;
  age?: number;
}

/**
 * ErrorResponse interface for API error responses
 */
export interface ErrorResponse {
  error: string;
  message: string;
  statusCode: number;
}

/**
 * SuccessResponse interface for successful API responses
 */
export interface SuccessResponse<T = unknown> {
  success: boolean;
  data: T;
  message?: string;
}

