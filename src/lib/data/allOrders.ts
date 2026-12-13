import "server-only";
import { unstable_cache } from "next/cache";
import dbConnect from "../dbConnect";
import { OrderedDataype } from "@/app/utils/interfaces";
import { requireAdmin } from "../guards";

const getCachedOrders = unstable_cache(
  async () => {
    const orders = await dbConnect("orders").find({}).toArray();
    const res = orders.map((order) => ({ ...order, _id: order._id.toString(), }));
    return res as OrderedDataype[];
  },
  ["allOrders-list"],
  {
    tags: ["allOrders"],
    revalidate: 3600, 
  }
);

export const getAllOrders = async (): Promise<OrderedDataype[]> => {
  try {
    await requireAdmin();

    return await getCachedOrders();
  } catch (error) {
    console.error("Failed to fetch orders:", error);
    return [];
  }
};
