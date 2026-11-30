import dbConnect from "@/lib/dbConnect";
import { unstable_cache } from "next/cache";
import { Product } from "./interfaces";
import { cache } from "react";

export async function getProductsByAudience(decodedParams: string[]) {
  if (!decodedParams || decodedParams.length < 2) return [];
  const [audience, categorySlug] = decodedParams;

  try {
    return await unstable_cache(
      async() => {
          const collection = dbConnect("products");
          const filterDocuments = { targetAudience: audience, categorySlug: categorySlug};
          const res = await collection.find(filterDocuments).collation({locale:"en", strength:2}).toArray();
          const productsByAudience = (
            res?.length > 0 
            ? res.map(({_id, ...res}) => ({...res, _id : _id.toString()})) as Product[] : [] );
          
          return productsByAudience;
      },
       [`products-by-audience-${audience}-${categorySlug}`], 
        {
          revalidate: 3600, 
          tags: ["products"], 
        }
      )();
  } catch (error) {
    console.error("Database Error in getAllProducts:", error);
    throw new Error("Failed to load products from database.");
  }
  // collation({locale:"en", strength:2}) 👉 match feild with case insensetive
  // project({ targetAudience: 0, categorySlug: 0}) 👉 documents fetch excludes these feilds
};

// --------------👇 Fetch Products To Manage in Admin Dashboard ----------------------------
type Argu = {
 currentPage:number, limit:number, targetAudience : string, categorySlug:string
};

export const getProductsToManage = cache(async({currentPage, limit, targetAudience, categorySlug} : Argu) => {
  const filter: Record<string, string> = {};
  if(targetAudience) filter.targetAudience = targetAudience;
  if(categorySlug) filter.categorySlug = categorySlug;
  
  const productSkip = (currentPage - 1)* limit;

  const collection = dbConnect("products");

  const [productsByQuery, totalProducts] = await Promise.all([
    collection.find(filter).sort({ DateAdded: -1, _id: -1 }).skip(productSkip).limit(limit).toArray(),
    collection.countDocuments(filter)
  ])

  const products = productsByQuery.map(({ _id, ...rest }) => ({ ...rest, _id: _id.toString()})) as Product[];
  // console.log(products, totalProducts);
  
  return {
    products,
    totalProducts,
    currentPage,
    totalPages: Math.ceil(totalProducts / limit),
  };
});

