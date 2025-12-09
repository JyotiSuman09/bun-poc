import { userController } from "../controllers/userController.js";

export const userRoutes = (url: URL, method: string, request: Request) => {
  const pathname = url.pathname;
  
  // POST /api/users - Create user
  if (pathname === "/api/users" && method === "POST") {
    return userController.create(request);
  }

  // GET /api/users - Get all users
  if (pathname === "/api/users" && method === "GET") {
    return userController.getAll();
  }

  // GET /api/users/:id - Get user by ID
  const userIdMatch = pathname.match(/^\/api\/users\/([^\/]+)$/);
  if (userIdMatch && method === "GET") {
    return userController.getById(userIdMatch[1]!);
  }
  
  // DELETE /api/users/:id - Delete user
  if (userIdMatch && method === "DELETE") {
    return userController.delete(userIdMatch[1]!);
  }

  return null;
};
