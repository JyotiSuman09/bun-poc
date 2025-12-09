import { ProductService } from "../services/productService.js";
import { createSuccessResponse, createErrorResponse } from "../utils/helpers.js";
import { HTTP_STATUS, SUCCESS_MESSAGES, ERROR_MESSAGES } from "../utils/constants.js";
import type { CreateProductRequest } from "../types/index.js";

export const productController = {
  create: async (request: Request) => {
    try {
      const body = await request.json();
      const result = ProductService.createProduct(body as CreateProductRequest);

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
          createSuccessResponse(result.product, SUCCESS_MESSAGES.CREATED)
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
      const products = ProductService.getAllProducts();
      return new Response(
        JSON.stringify(createSuccessResponse(products)),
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
      const product = ProductService.getProduct(id);
      if (!product) {
        return new Response(
          JSON.stringify(createErrorResponse(ERROR_MESSAGES.NOT_FOUND)),
          {
            status: HTTP_STATUS.NOT_FOUND,
            headers: { "Content-Type": "application/json" },
          }
        );
      }

      return new Response(JSON.stringify(createSuccessResponse(product)), {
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
      const deleted = ProductService.deleteProduct(id);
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
