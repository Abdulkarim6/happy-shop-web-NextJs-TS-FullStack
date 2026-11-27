import dbConnect from "@/lib/dbConnect";
import { unstable_cache } from "next/cache";
import { Product } from "./interfaces";

const fetchCachedProducts = unstable_cache(
  async(audience: string, categorySlug: string) => {
      const collection = dbConnect("products");
      const filterDocuments = { targetAudience: audience, categorySlug: categorySlug};
      const res = await collection.find(filterDocuments).collation({locale:"en", strength:2}).toArray();
      const productsByAudience = (
        res?.length > 0 
        ? res.map(({_id, ...res}) => ({...res, _id : _id.toString()})) as Product[]
        : null );
      
      return productsByAudience;
  },
   ["products-by-audience"], 
    {
      revalidate: 3600, 
      tags: ["products-by-audience"], 
    }
);

export async function getProductsByAudience(decodedParams: string[]) {
  if (!decodedParams || decodedParams.length < 2) {
    return [];
  }

  try {
    return await fetchCachedProducts(decodedParams[0], decodedParams[1]);
  } catch (error) {
    console.error("Database Error in getAllProducts:", error);
    throw new Error("Failed to load products from database.");
  }
}

// collation({locale:"en", strength:2}) 👉 match feild with case insensetive
// project({ targetAudience: 0, categorySlug: 0}) 👉 documents fetch excludes these feilds