'use server'

import dbConnect from "@/lib/dbConnect"
import { ObjectId } from "mongodb";
import { revalidateTag } from "next/cache";

export const deleteProduct = async(id:string) => {
    try {
      const collection = dbConnect("products");
      const res = await collection.deleteOne({ _id: new ObjectId(id) });

      if (res.deletedCount > 0) {
        revalidateTag("products");
        revalidateTag("newArrivals");
        return { acknowledged: true, message: "Deleted successfully!" };
      }

      return { acknowledged: false, message: "Product not found!" };
    } catch (error) {
      console.error(error);
      return { acknowledged: false, message: "Failed to delete product" };
    }
}