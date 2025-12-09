import type { Product } from "../types/index.js";
import { generateId } from "../utils/helpers.js";

// In-memory store (replace with database in production)
const products: Map<string, Product> = new Map();

export class ProductModel {
  static create(title: string, price: number): Product {
    const product: Product = {
      id: generateId(),
      title,
      price,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    products.set(product.id, product);
    return product;
  }

  static findById(id: string): Product | undefined {
    return products.get(id);
  }

  static findAll(): Product[] {
    return Array.from(products.values());
  }

  static update(id: string, updates: Partial<Product>): Product | undefined {
    const product = products.get(id);
    if (!product) return undefined;

    const updated = { ...product, ...updates, updatedAt: new Date() };
    products.set(id, updated);
    return updated;
  }

  static delete(id: string): boolean {
    return products.delete(id);
  }
}
