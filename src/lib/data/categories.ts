import "server-only";
import { unstable_cache } from "next/cache";
import dbConnect from "@/lib/dbConnect";
import { CategoriesForAllType } from "../../app/utils/interfaces";

const fetchCategories = unstable_cache(
  async (): Promise<CategoriesForAllType[]> => {
    const docs = await dbConnect("categories").find({}).toArray();
    const data = docs.map(({ _id, ...rest }) => ({ ...rest, _id: _id.toString() })) as CategoriesForAllType[];
    return data;
  },
  
  ["categories"],
  { tags: ["categories"], revalidate: 3600 }
  );
  
  
export const getCategories = async() => {
  try {
    return await fetchCategories();
  } catch (error) {
    console.error("Failed to fetch categories:", error);
    return [];
  }
};