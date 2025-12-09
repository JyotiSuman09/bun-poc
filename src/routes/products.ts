import { productController } from "../controllers/productController.js";

export const productRoutes = (url: URL, method: string, request: Request) => {
  const pathname = url.pathname;

  // POST /api/products - Create product
  if (pathname === "/api/products" && method === "POST") {
    return productController.create(request);
  }

  // GET /api/products - Get all products
  if (pathname === "/api/products" && method === "GET") {
    return productController.getAll();
  }

  // GET /api/products/:id - Get product by ID
  const productIdMatch = pathname.match(/^\/api\/products\/([^\/]+)$/);
  if (productIdMatch && method === "GET") {
    return productController.getById(productIdMatch[1]!);
  }

  // DELETE /api/products/:id - Delete product
  if (productIdMatch && method === "DELETE") {
    return productController.delete(productIdMatch[1]!);
  }

  return null;
};
