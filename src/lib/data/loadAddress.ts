import "server-only";
import { auth } from "@/auth";
import { unstable_cache } from "next/cache";
import dbConnect from "../dbConnect";
import { AddressType } from "@/app/utils/interfaces";

export async function loadAddress() {
  const session = await auth();
  const buyerEmail = session?.user?.email

  if (!buyerEmail) return [];

  return await unstable_cache(
    async () => {
      const addresses = await dbConnect("addresses").find({ buyerEmail }).toArray();
      
      const res = addresses?.map((address) => ({ ...address, _id: address._id.toString() }));
      
      return res as AddressType[];
    },
    [`addresses-list-${buyerEmail}`],
    {
      tags: [`addresses-list-${buyerEmail}`],
    }
  )();
}