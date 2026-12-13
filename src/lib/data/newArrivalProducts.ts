import "server-only";
import { unstable_cache } from "next/cache";
import dbConnect from "../dbConnect";
import { Product } from "@/app/utils/interfaces";

const fetchNewArrival = unstable_cache(async() => {
    const collection = dbConnect("products");
    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    const query = { DateAdded: { $gte: thirtyDaysAgo, }, };
    const res = await collection.find(query).sort({ DateAdded : -1 }).limit(10).toArray();
    const data = res.map((product) => ({ ...product, _id: product._id.toString(), })) as Product[];
    
    return data;
},
["newArrivalProducts"],
{ tags: ["newArrivalProducts"], revalidate: 3600}
) 

export const getNewArrivalProducts = async() => {
    try {
       return await fetchNewArrival(); 
    } catch (error) {
        console.log("Something went wrong fetching newArrivals: ", error);
        return [];
    }
}