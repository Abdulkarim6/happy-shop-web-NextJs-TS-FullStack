"use server";
import dbConnect from "@/lib/dbConnect";
import { requireAdmin } from "@/lib/guards";
import { ObjectId } from "mongodb";

export const deleteUser = async (id: string) => {
  try {
    const isAdmin = await requireAdmin();
    if (isAdmin?.demoAdmin as boolean) return {status: false, message: "Permission restricted for Demo Admin!"};

    const collection = dbConnect("users");
    const res = await collection.deleteOne({ _id: new ObjectId(id) });

    if (res.acknowledged && res.deletedCount === 1) {
      return { status:true,  message: "Deleted Successfully", };
    }

    return { status: false, message: "User not found!" };
  } catch (error) {
     if (error instanceof Error && error.message === "FORBIDDEN") {
       return { status: false, message: "You do not have permission!" };
     }
     return { status: false, message: "Something went wrong!" };
  }
};
