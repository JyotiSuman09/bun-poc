# Bun Backend API POC

A production-ready backend API template built with [Bun](https://bun.com) runtime, featuring a clean layered architecture with services, controllers, routes, and models.

## 🚀 Quick Start

### Install Dependencies
```bash
bun install
```

### Development Mode
```bash
bun run dev
```

### Production Mode
```bash
bun run start
```

The server will run on `http://localhost:3000`

## 📁 Project Structure

```
src/
├── index.ts              # Entry point
├── config/
│   └── env.ts           # Environment configuration
├── routes/
│   ├── index.ts         # Main router
│   ├── users.ts         # User endpoints
│   └── products.ts      # Product endpoints
├── controllers/
│   ├── userController.ts      # User request handlers
│   └── productController.ts   # Product request handlers
├── services/
│   ├── userService.ts         # User business logic
│   └── productService.ts      # Product business logic
├── models/
│   ├── User.ts                # User data model
│   └── Product.ts             # Product data model
├── middlewares/
│   ├── errorHandler.ts        # Error handling
│   └── logger.ts              # Request logging
├── utils/
│   ├── helpers.ts             # Utility functions
│   ├── validators.ts          # Input validation
│   └── constants.ts           # App constants
└── types/
    └── index.ts               # TypeScript types
```

## 🔌 API Endpoints

### Users
- `POST /api/users` - Create a new user
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `DELETE /api/users/:id` - Delete user

### Products
- `POST /api/products` - Create a new product
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `DELETE /api/products/:id` - Delete product

## 📝 Example Requests

### Create User
```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com"}'
```

### Get All Users
```bash
curl http://localhost:3000/api/users
```

### Create Product
```bash
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{"title":"Laptop","price":999.99}'
```

## 🏗️ Architecture

This project follows a **layered architecture** pattern:

1. **Routes** - Define API endpoints and HTTP methods
2. **Controllers** - Handle HTTP requests/responses
3. **Services** - Contain business logic and validation
4. **Models** - Manage data persistence (currently in-memory)
5. **Middlewares** - Handle cross-cutting concerns (logging, errors)
6. **Utils** - Provide helper functions and validators

## ⚙️ Configuration

Create a `.env` file based on `.env.example`:

```env
PORT=3000
NODE_ENV=development
API_PREFIX=/api
LOG_LEVEL=info
```

## 🧪 Testing

```bash
bun test
```

## 📦 Dependencies

- **@types/bun** - TypeScript types for Bun
- **typescript** - TypeScript support

## 🔄 Data Storage

Currently uses in-memory storage with JavaScript `Map`. To integrate a database:

1. Update `src/models/User.ts` and `src/models/Product.ts`
2. Replace Map operations with database queries
3. Services remain unchanged - they're database-agnostic

## 📚 Technology Stack

- **Runtime**: [Bun](https://bun.com) - Fast all-in-one JavaScript runtime
- **Language**: TypeScript
- **Architecture**: Layered (MVC-inspired)

## 📄 License

MIT
