import type { Product, CreateProductRequest } from "../types/index.js";
import { ProductModel } from "../models/Product.js";
import { validateProductInput } from "../utils/validators.js";

export class ProductService {
  static createProduct(data: CreateProductRequest): { product?: Product; errors?: string[] } {
    const validationErrors = validateProductInput(data);
    if (validationErrors.length > 0) {
      return { errors: validationErrors };
    }

    const product = ProductModel.create(data.title, data.price);
    return { product };
  }

  static getProduct(id: string): Product | undefined {
    return ProductModel.findById(id);
  }

  static getAllProducts(): Product[] {
    return ProductModel.findAll();
  }

  static updateProduct(id: string, data: Partial<CreateProductRequest>): Product | undefined {
    const product = ProductModel.findById(id);
    if (!product) return undefined;

    return ProductModel.update(id, { ...data });
  }

  static deleteProduct(id: string): boolean {
    return ProductModel.delete(id);
  }
}
