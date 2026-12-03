"use server";
import { redirect } from "next/navigation";
import { revalidateTag } from "next/cache";
import { OrderedDataype } from "../utils/interfaces";
import dbConnect from "@/lib/dbConnect";
import { ObjectId } from "mongodb";
import { auth } from "@/auth";

export async function proceedToCheckout(latestCartData: OrderedDataype[]) {
  try {
    const collection = dbConnect("orders");

    // bulkWrite operations তৈরি করা
    const operations = latestCartData.map((item) => ({
      updateOne: {
        filter: { productId: item.productId, buyerId: item.buyerId },
        update: { $set: { productQuantity: item.productQuantity } },
      },
    }));
    
    // Error handling: ordered: false দিলে একটি আইটেম ফেল করলেও বাকিগুলো আপডেট হবে।
    await collection.bulkWrite(operations, { ordered: false });

    revalidateTag("orders");
  } catch (error) {
    console.error("Quantity update failed:", error);
    return { success: false, error: "Failed to update quantities" };
  }

  redirect("/checkout");
}


export async function saveAddressAction(formData: FormData) {
  try {
    const session = await auth();
    if (!session) {
      const res = { success: false, message: "UNAUTHORIZED" };
      return res;
    }

    const buyerEmail = session?.user?.email;
    
    const rawData = {
      buyerEmail: buyerEmail,
      name: formData.get("name"),
      region: formData.get("region"),
      phone: formData.get("phone"),
      city: formData.get("city"),
      house: formData.get("address"),
      area: formData.get("area"),
    };
    const collection = dbConnect("addresses");
    const res = await collection.insertOne(rawData);

    if(res.acknowledged){
      revalidateTag(`addresses-list-${buyerEmail}`);
      return { success: true, message: "Address saved successfully!" };
    }
  } catch (error) {
    console.log(error);
    return { success: false, message: "Failed to save address." };
  }
}
  


export async function deleteAddress(addId: string) {
  const session = await auth();
  if (!session) {
    const res = { acknowledged: false, message: "UNAUTHORIZED" };
    return res;
  }

  const buyerEmail = session?.user?.email;

  const query = { _id: new ObjectId(addId) };
  const res = await dbConnect("addresses").deleteOne(query);
  console.log(res);
  
  if (res.acknowledged) {
    revalidateTag(`addresses-list-${buyerEmail}`);
  }

  return {acknowledged: res.acknowledged, message: "Failed to delete"};
}


export async function editAddressAction(formData: FormData) {
  try {
    const session = await auth();
    if (!session) {
      const res = { success: false, message: "UNAUTHORIZED" };
      return res;
    }

    const buyerEmail = session?.user?.email;
    
    const updatedData = {
      buyerEmail: buyerEmail,
      name: formData.get("name"),
      region: formData.get("region"),
      phone: formData.get("phone"),
      city: formData.get("city"),
      house: formData.get("address"),
      area: formData.get("area"),
    };

    const payload = {$set: updatedData}
    const collection = dbConnect("addresses");
    const res = await collection.updateOne({buyerEmail}, payload);

    if(res.acknowledged){
      revalidateTag(`addresses-list-${buyerEmail}`);
      return { success: true, message: "Address edited successfully!" };
    }
  } catch (error) {
    console.log(error);
    return { success: false, message: "Failed to edit address." };
  }
}