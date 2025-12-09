import type { CreateUserRequest, CreateProductRequest } from "../types/index.js";
import { isValidEmail } from "./helpers.js";

export const validateUserInput = (data: CreateUserRequest): string[] => {
  const errors: string[] = [];

  if (!data.name || data.name.trim().length === 0) {
    errors.push("Name is required");
  }

  if (!data.email || !isValidEmail(data.email)) {
    errors.push("Valid email is required");
  }

  return errors;
};

export const validateProductInput = (data: CreateProductRequest): string[] => {
  const errors: string[] = [];

  if (!data.title || data.title.trim().length === 0) {
    errors.push("Title is required");
  }

  if (typeof data.price !== "number" || data.price <= 0) {
    errors.push("Price must be a positive number");
  }

  return errors;
};
