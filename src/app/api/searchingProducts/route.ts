export const dynamic = "force-dynamic"
import dbConnect from "@/lib/dbConnect";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  try {
      const searchParams = request.nextUrl.searchParams;
      const queryFor = searchParams.get("search") as string;
      const safeQuery = queryFor.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

      const collection = dbConnect("products");

    if (queryFor) {
        const query = { categorySlug : { $regex : `^${safeQuery}`, $options:"i" }}; // 'i' means Case-Insensitive
        
        const res = await collection.find(query,  { projection: { _id: 1, productName: 1, image: 1 } }).toArray();
        return Response.json( res );
    } else {
        return Response.json( [] );
    }
      
    } catch (error) {
      console.log(error);
      return Response.json({ error: "Failed to fetch products" }, { status: 500 });
  }
}