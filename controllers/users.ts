import type {
  CreateUserRequest,
  UpdateUserRequest,
  User,
} from "../types/user.ts";

/**
 * In-memory database for demo purposes
 * In a real application, this would be replaced with a proper database
 */
class UserDatabase {
  private users: Map<string, User> = new Map();

  constructor() {
    // Add some sample data
    this.seedData();
  }

  private seedData() {
    const sampleUsers: User[] = [
      {
        id: "1",
        name: "Alice Johnson",
        email: "alice@example.com",
        age: 28,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: "2",
        name: "Bob Smith",
        email: "bob@example.com",
        age: 35,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: "3",
        name: "Charlie Brown",
        email: "charlie@example.com",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ];

    sampleUsers.forEach((user) => this.users.set(user.id, user));
  }

  getAllUsers(): User[] {
    return Array.from(this.users.values());
  }

  getUserById(id: string): User | undefined {
    return this.users.get(id);
  }

  createUser(userData: CreateUserRequest): User {
    const id = crypto.randomUUID();
    const now = new Date().toISOString();
    const newUser: User = {
      id,
      ...userData,
      createdAt: now,
      updatedAt: now,
    };
    this.users.set(id, newUser);
    return newUser;
  }

  updateUser(id: string, userData: UpdateUserRequest): User | null {
    const existingUser = this.users.get(id);
    if (!existingUser) {
      return null;
    }

    const updatedUser: User = {
      ...existingUser,
      ...userData,
      updatedAt: new Date().toISOString(),
    };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  deleteUser(id: string): boolean {
    return this.users.delete(id);
  }

  userExists(id: string): boolean {
    return this.users.has(id);
  }
}

// Singleton instance
const db = new UserDatabase();

/**
 * User controller with all CRUD operations
 */
export class UserController {
  /**
   * Get all users
   */
  static getAllUsers() {
    return db.getAllUsers();
  }

  /**
   * Get a single user by ID
   */
  static getUserById(id: string): User | undefined {
    return db.getUserById(id);
  }

  /**
   * Create a new user
   */
  static createUser(userData: CreateUserRequest): User {
    // Validate required fields
    if (!userData.name || !userData.email) {
      throw new Error("Name and email are required");
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(userData.email)) {
      throw new Error("Invalid email format");
    }

    // Validate age if provided
    if (userData.age !== undefined && (userData.age < 0 || userData.age > 150)) {
      throw new Error("Age must be between 0 and 150");
    }

    return db.createUser(userData);
  }

  /**
   * Update an existing user
   */
  static updateUser(
    id: string,
    userData: UpdateUserRequest,
  ): User | null {
    // Validate email format if provided
    if (userData.email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(userData.email)) {
        throw new Error("Invalid email format");
      }
    }

    // Validate age if provided
    if (userData.age !== undefined && (userData.age < 0 || userData.age > 150)) {
      throw new Error("Age must be between 0 and 150");
    }

    return db.updateUser(id, userData);
  }

  /**
   * Delete a user
   */
  static deleteUser(id: string): boolean {
    return db.deleteUser(id);
  }

  /**
   * Check if a user exists
   */
  static userExists(id: string): boolean {
    return db.userExists(id);
  }
}

