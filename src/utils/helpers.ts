import type { ApiResponse, ErrorResponse } from "../types/index.js";

export const createSuccessResponse = <T>(
  data: T,
  message?: string
): ApiResponse<T> => ({
  data,
  message,
});

export const createErrorResponse = (
  error: string,
  statusCode: number = 500
): ErrorResponse => ({
  success: false,
  error,
  statusCode,
});

export const generateId = (): string => {
  return Math.random().toString(36).substr(2, 9);
};

export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};
