import { z } from "zod";
import { Product } from "../utils/interfaces";

const productSchema1 = z
  .object({
    productName: z.string().min(1, "Product name is required"),
    brand: z.string().min(1, "Brand is required"),
    targetAudience: z.string().min(1, "Target audience is required"),
    categorySlug: z.string().min(1, "Category is required"),
    description: z.string().min(1, "Description is required"),
    color: z.array(z.string()).min(1, "Select at least one color"),
    ageGroup: z.string().nullable().optional(),
    price: z.number().positive("Price must be greater than 0"),
    size: z.array(z.string()).nullable(),
    inStock: z.number().int().nonnegative("Stock cannot be negative"),
    // image: z.string().url("Valid image URL is required"),
  })
  .refine(
    (data) => {
      if (data.targetAudience === "accessories") {
        return true;
      } else {
        return data.size && data.size?.length > 0;
      }
    }, // if condition occured false, then throw ERROR message
    {
      message: "Size is required for non-accessory items",
      path: ["size"],
    }
  );

export function validateProductTextFields(data: Omit<Product, "image" | "DateAdded">) {
  const result = productSchema1.safeParse(data);

  if (!result.success) {
    return {
      isValid: false as const,
      errorMessage: result.error.issues[0].message,
    };
  }

  return {
    isValid: true as const,
    validData: result.data,
  };
}
