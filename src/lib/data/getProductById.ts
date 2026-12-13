import "server-only";
import { ObjectId } from "mongodb";
import { unstable_cache } from "next/cache";
import dbConnect from "@/lib/dbConnect";
import { Product } from "@/app/utils/interfaces";

export async function getProductById(productId: string): Promise<Product | null> {
  if (!ObjectId.isValid(productId)) return null;

  try {
    return await unstable_cache(
      async () => {
        const collection = dbConnect("products");
        const product = await collection.findOne({ _id: new ObjectId(productId) });

        if (!product) return null;

        return {
          ...product,
          _id: product._id.toString(),
        } as Product;
      },
      [`product-detail-${productId}`], 
      {
        revalidate: 3600,
        tags: ["products", `product-${productId}`], 
      }
    )();
  } catch (error) {
    console.error("Database Error in getProductById:", error);
    return null;
  }
}