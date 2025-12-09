import type { User } from "../types/index.js";
import { generateId } from "../utils/helpers.js";

// In-memory store (replace with database in production)
const users: Map<string, User> = new Map();

export class UserModel {
  static create(name: string, email: string): User {
    const user: User = {
      id: generateId(),
      name,
      email,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    users.set(user.id, user);
    return user;
  }

  static findById(id: string): User | undefined {
    return users.get(id);
  }

  static findAll(): User[] {
    return Array.from(users.values());
  }

  static update(id: string, updates: Partial<User>): User | undefined {
    const user = users.get(id);
    if (!user) return undefined;

    const updated = { ...user, ...updates, updatedAt: new Date() };
    users.set(id, updated);
    return updated;
  }

  static delete(id: string): boolean {
    return users.delete(id);
  }
}
