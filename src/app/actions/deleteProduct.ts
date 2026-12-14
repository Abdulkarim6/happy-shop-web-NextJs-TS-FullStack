'use server'
import dbConnect from "@/lib/dbConnect"
import { requireAdmin } from "@/lib/guards";
import { ObjectId } from "mongodb";
import { revalidateTag } from "next/cache";

export const deleteProduct = async(id:string) => {
    try {
      const isAdmin = await requireAdmin();
    if (isAdmin?.demoAdmin as boolean) return {status: false, message: "Permission restricted for Demo Admin!"};
      const collection = dbConnect("products");
      const res = await collection.deleteOne({ _id: new ObjectId(id) });

      if (res.deletedCount === 1) {
        revalidateTag("products");
        revalidateTag("newArrivalProducts");
        return { status: true, message: "Deleted successfully!" };
      }

      return { status: false, message: "Product not found!" };
    } catch (error) {
      if (error instanceof Error && error.message === "FORBIDDEN") {
        return { status: false, message: "You do not have permission!" };
      }
      return { status: false, message: "Something went wrong!" };
    }
}