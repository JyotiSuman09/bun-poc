import { userRoutes } from "./users.js";
import { productRoutes } from "./products.js";
import { notFoundHandler } from "../middlewares/errorHandler.js";

export const router = (request: Request) => {
    const url = new URL(request.url);
    const method = request.method;

    // Try user routes
    if (url.pathname.startsWith("/api/users")) {
        return userRoutes(url, method, request);
    }
    if (url.pathname.startsWith("/api/products")) {
        return productRoutes(url, method, request);
    }

    // 404 Not Found
    return notFoundHandler();
};
