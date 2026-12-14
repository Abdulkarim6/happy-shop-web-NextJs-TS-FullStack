export const dynamic = "force-dynamic"
import dbConnect from "@/lib/dbConnect";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  try {
      const searchParams = request.nextUrl.searchParams;
      const queryFor = searchParams.get("search") as string;
      if(!queryFor) Response.json([]);

      const safeQuery = queryFor.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

      const collection = dbConnect("products");

      const query = {
        $or: [
          { categorySlug: { $regex: `^${safeQuery}`, $options: "i" } },
          { productName: { $regex: `^${safeQuery}`, $options: "i" } },
        ],
      }; // 'i' means Case-Insensitive
      
      const res = await collection.find(query,  { projection: { _id: 1, productName: 1, image: 1 } }).limit(20).toArray();
      return Response.json( res );

    } catch (error) {
      console.log(error);
      return Response.json({ error: "Failed to fetch products" }, { status: 500 });
  }
}