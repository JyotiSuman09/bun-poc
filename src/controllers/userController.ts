import { UserService } from "../services/userService.js";
import { createSuccessResponse, createErrorResponse } from "../utils/helpers.js";
import { HTTP_STATUS, SUCCESS_MESSAGES, ERROR_MESSAGES } from "../utils/constants.js";
import type { CreateUserRequest } from "../types/index.js";

export const userController = {
  create: async (request: Request) => {
    try {
      const body = await request.json();
      const result = UserService.createUser(body as CreateUserRequest);

      if (result.errors) {
        return new Response(
          JSON.stringify(createErrorResponse(result.errors.join(", "))),
          {
            status: HTTP_STATUS.BAD_REQUEST,
            headers: { "Content-Type": "application/json" },
          }
        );
      }

      return new Response(
        JSON.stringify(
          createSuccessResponse(result.user, SUCCESS_MESSAGES.CREATED)
        ),
        {
          status: HTTP_STATUS.CREATED,
          headers: { "Content-Type": "application/json" },
        }
      );
    } catch (error) {
      return new Response(
        JSON.stringify(createErrorResponse(ERROR_MESSAGES.INTERNAL_ERROR)),
        {
          status: HTTP_STATUS.INTERNAL_SERVER_ERROR,
          headers: { "Content-Type": "application/json" },
        }
      );
    }
  },

  getAll: async () => {
    try {
      const users = UserService.getAllUsers();
      return new Response(
        JSON.stringify(users),
        {
          status: HTTP_STATUS.OK,
          headers: { "Content-Type": "application/json" },
        }
      );
    } catch (error) {
      return new Response(
        JSON.stringify(createErrorResponse(ERROR_MESSAGES.INTERNAL_ERROR)),
        {
          status: HTTP_STATUS.INTERNAL_SERVER_ERROR,
          headers: { "Content-Type": "application/json" },
        }
      );
    }
  },

  getById: async (id: string) => {
    try {
      const user = UserService.getUser(id);
      if (!user) {
        return new Response(
          JSON.stringify(createErrorResponse(ERROR_MESSAGES.NOT_FOUND)),
          {
            status: HTTP_STATUS.NOT_FOUND,
            headers: { "Content-Type": "application/json" },
          }
        );
      }

      return new Response(JSON.stringify(createSuccessResponse(user)), {
        status: HTTP_STATUS.OK,
        headers: { "Content-Type": "application/json" },
      });
    } catch (error) {
      return new Response(
        JSON.stringify(createErrorResponse(ERROR_MESSAGES.INTERNAL_ERROR)),
        {
          status: HTTP_STATUS.INTERNAL_SERVER_ERROR,
          headers: { "Content-Type": "application/json" },
        }
      );
    }
  },

  delete: async (id: string) => {
    try {
      const deleted = UserService.deleteUser(id);
      if (!deleted) {
        return new Response(
          JSON.stringify(createErrorResponse(ERROR_MESSAGES.NOT_FOUND)),
          {
            status: HTTP_STATUS.NOT_FOUND,
            headers: { "Content-Type": "application/json" },
          }
        );
      }

      return new Response(
        JSON.stringify(
          createSuccessResponse(null, SUCCESS_MESSAGES.DELETED)
        ),
        {
          status: HTTP_STATUS.OK,
          headers: { "Content-Type": "application/json" },
        }
      );
    } catch (error) {
      return new Response(
        JSON.stringify(createErrorResponse(ERROR_MESSAGES.INTERNAL_ERROR)),
        {
          status: HTTP_STATUS.INTERNAL_SERVER_ERROR,
          headers: { "Content-Type": "application/json" },
        }
      );
    }
  },
};
