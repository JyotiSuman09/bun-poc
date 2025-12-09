import type { User, CreateUserRequest } from "../types/index.js";
import { UserModel } from "../models/User.js";
import { validateUserInput } from "../utils/validators.js";

export class UserService {
  static createUser(data: CreateUserRequest): { user?: User; errors?: string[] } {
    const validationErrors = validateUserInput(data);
    if (validationErrors.length > 0) {
      return { errors: validationErrors };
    }

    const user = UserModel.create(data.name, data.email);
    return { user };
  }

  static getUser(id: string): User | undefined {
    return UserModel.findById(id);
  }

  static getAllUsers(): User[] {
    return UserModel.findAll();
  }

  static updateUser(id: string, data: Partial<CreateUserRequest>): User | undefined {
    const user = UserModel.findById(id);
    if (!user) return undefined;

    return UserModel.update(id, { ...data });
  }

  static deleteUser(id: string): boolean {
    return UserModel.delete(id);
  }
}
