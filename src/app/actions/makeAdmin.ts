"use server";
import dbConnect from "@/lib/dbConnect";
import { requireAdmin } from "@/lib/guards";
import { ObjectId } from "mongodb";

export const makeAdmin = async (id: string) => {
  try {
    const isAdmin = await requireAdmin();
    if (isAdmin?.demoAdmin as boolean) return {status: false, message: "Permission restricted for Demo Admin!"};
  
    const collection = dbConnect("users");
    const query = { _id: new ObjectId(id) };
    const payload = { $set:{role:"admin"} };
    const res = await collection.updateOne(query,payload );

    if (res.acknowledged && res.modifiedCount > 0) {
      return { status: true, message: "Made Admin Successfully"};
    };

    if (res.matchedCount === 0) {
      return { status: false, message: "User not found!" };
    };

    return { status: false, message: "User is already an admin!" };

  } catch (error) {
    if (error instanceof Error && error.message === "FORBIDDEN") {
      return { status: false, message: "You do not have permission!" };
    }
    return { status: false, message: "Something went wrong!" };
  }
};
