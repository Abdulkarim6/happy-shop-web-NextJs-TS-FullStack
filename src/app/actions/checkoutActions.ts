"use server";
import { revalidateTag } from "next/cache";
import dbConnect from "@/lib/dbConnect";
import { ObjectId } from "mongodb";
import { auth } from "@/auth";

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
};

export async function updateOrderQuantity(orderId: string, updatedOrderQuantity: number) {
  try {
    const session = await auth();
    if (!session) {
      const res = { success: false, message: "UNAUTHORIZED" };
      return res;
    };

    const buyerEmail = session?.user?.email;

    const qty = Number(updatedOrderQuantity);
    if (!Number.isInteger(qty) || qty < 1 || qty > 99) {
      return { success: false, message: "Invalid quantity" };
    }
    if (!ObjectId.isValid(orderId)) {
      return { success: false, message: "Invalid order" };
    }

    const collection = dbConnect("orders");
    const query = {_id : new ObjectId(orderId), buyerEmail}
    const updatedData = { productQuantity: updatedOrderQuantity };
    const payload = {$set: updatedData}
    const res = await collection.updateOne(query, payload);

    if (res.matchedCount !== 1) return { success: false, message: "Order not found" };
    if(res.acknowledged && res.modifiedCount === 1) revalidateTag("allOrders");
    
    return { success: true, message: "Item Updated Successfully" };

  } catch (error) {
    console.error("Quantity update failed:", error);
    return { success: false, message: "Failed to update item" };
  }
}