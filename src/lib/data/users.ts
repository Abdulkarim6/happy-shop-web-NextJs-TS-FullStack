import "server-only";
import { UserType } from "@/app/utils/interfaces";
import dbConnect from "../dbConnect";
import { requireAdmin } from "../guards";

export const getUsers = async () => {
  try {
    await requireAdmin();

    const collection = dbConnect("users");
    const res = await collection.find().project({ password: 0 }).toArray();
    const users = res.map(({ _id, ...rest }) => ({ ...rest, _id: _id.toString(), })) as UserType[];

    return { status: true, data: users, message: "Users loaded successfully" };
  } catch (error) {
    if (error instanceof Error && error.message === "FORBIDDEN") {
    //   return { status: false, data: [], message: "You do not have access to see users!", };
      throw new Error("You do not have access to see users!");
    }
    throw new Error("Failed to load users from database.");
  }
};
