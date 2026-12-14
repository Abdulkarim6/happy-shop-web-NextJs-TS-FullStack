"use server";
import dbConnect from "@/lib/dbConnect";
import { auth } from "@/auth";
import { revalidateTag } from "next/cache";
import { ObjectId } from "mongodb";

type ArgumentType = {
  productId: string;
  productQuantity: number;
  productQsize: string;
  productImg: string;
};

type ProjectionResType = {
  price: number,
  productName:string
}

export const addToBag = async (payload: ArgumentType) => {
  try {
    const session = await auth();
    const buyerEmail = session?.user?.email;
    
    if (!buyerEmail) { return {success: false, error: "UNAUTHORIZED. Please Login first!" }; }
    const buyerId = session?.user?.provider === "credentials" ? session?.user.credentialsUserId : session?.user.providerAccountId;
    
    const productsCollection = dbConnect("products");
    const validityQuery = { _id: new ObjectId(payload.productId) };
    const product = await productsCollection.findOne<ProjectionResType>(validityQuery, { projection:{ price:1, productName:1}});

    if (!product) return { success: false, error: "PRODUCT_NOT_FOUND" };

    const {productId, productQsize, productQuantity, productImg} = payload;

    const orderData = {
      status:"Pending",
      buyerEmail,
      productPrice: product.price,
      productName: product.productName,
      productId,
      productQsize,
      productImg,
      buyerId
    };

    const collection = dbConnect("orders");
    const query = {buyerId, buyerEmail, productId, productQsize, productPrice: product.price };

    const res = await collection.updateOne(
      query,
      {
        $inc: { productQuantity: productQuantity },
        $setOnInsert: orderData,
      },
      {
        upsert: true,
      }
      );
      console.log(res);
 
      if (res.acknowledged) {
        revalidateTag("allOrders");
      }

      if(res.acknowledged && res.upsertedCount === 1 ){
        return { success: true, message: "You added item to your bag!" };
      }

      if(res.acknowledged && res.matchedCount === 1 && res.matchedCount === 1 ){
        return {success : true, message:"Item updated successfully!"}
      }
  
      return { success: false, error: "Faild to add item. Try Again!" };

  } catch (error) {
    console.log("Something went wrong: ", error); 
    return { success: false, error: "Something went wrong. Try Again!" };
  }
};