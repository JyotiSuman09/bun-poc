import { createErrorResponse } from "../utils/helpers.js";
import { HTTP_STATUS } from "../utils/constants.js";

export const errorHandler = (error: Error, request: Request) => {
  console.error(`Error: ${error.message}`);
  
  const errorResponse = createErrorResponse(
    error.message || "Internal Server Error",
    HTTP_STATUS.INTERNAL_SERVER_ERROR
  );

  return new Response(JSON.stringify(errorResponse), {
    status: HTTP_STATUS.INTERNAL_SERVER_ERROR,
    headers: { "Content-Type": "application/json" },
  });
};

export const notFoundHandler = () => {
  const errorResponse = createErrorResponse(
    "Endpoint not found",
    HTTP_STATUS.NOT_FOUND
  );

  return new Response(JSON.stringify(errorResponse), {
    status: HTTP_STATUS.NOT_FOUND,
    headers: { "Content-Type": "application/json" },
  });
};
