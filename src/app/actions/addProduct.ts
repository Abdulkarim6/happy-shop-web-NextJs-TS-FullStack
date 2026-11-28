"use server"
import dbConnect from "@/lib/dbConnect";
import { UploadApiResponse, v2 as cloudinary } from "cloudinary";
import { revalidateTag } from "next/cache";
import { getProductsByAudience } from "../utils/getProductsByAudience";
import { getNewArrivals } from "../utils/getNewArrivals";
import { Product } from "../utils/interfaces";
import { validateProductData } from "./productSchema";

cloudinary.config({
  cloud_name:process.env.CLOUDINARY_CLOUD_NAME,
  api_key:process.env.CLOUDINARY_API_KEY,
  api_secret:process.env.CLOUDINARY_API_SECRET
});

export type InitialStateType = { message: string, acknowledged: boolean, insertedId?: string };

export const addProduct = async(prevState:InitialStateType, formData : FormData) =>{
   let publicId = null;
    try {
      const file = formData.get("image") as File;
      const arrayBuffer = await file.arrayBuffer(); // converted file to binary data
      const buffer = Buffer.from(arrayBuffer); // converted Buffer(Chunks) to binary

      const uploadedImageData = await new Promise<UploadApiResponse | undefined>((resolve, reject) => {
        cloudinary.uploader.upload_stream(
          {folder:"fromHappyShop"},
          (err, res) =>{ if(err) reject(err); else resolve(res); }
        ).end(buffer);
      });

      publicId = uploadedImageData?.public_id;
      const targetAudience = formData.get("targetAudience") as string;
      const categorySlug = formData.get("categorySlug") as string;

      const rawData : Product = {
        productName: formData.get("productName") as string,
        brand: formData.get("brand") as string,
        targetAudience,
        categorySlug,
        description: formData.get("description") as string,
        image: uploadedImageData?.secure_url as string,
        color: JSON.parse((formData.get("color") as string)) as string[],
        price: Number(formData.get("price")) as number,
        inStock: Number(formData.get("inStock")) as number,

        size: JSON.parse((formData.get("size") as string)) as string[] | null,
        ageGroup: formData.get("ageGroup") as string | null,
        DateAdded: new Date() as Date,
      };

      
      const validation = validateProductData(rawData);

      console.log(validation , "action file");
      
      if (!validation.isValid) {
          return {
          acknowledged: false,
          message: validation.errorMessage,
          insertedId: "",
        };
      }
      
      const collection = dbConnect("products");
      const res = await collection.insertOne(validation.validData);

      if(res.acknowledged){
        void Promise.all([
          revalidateTag("products-by-audience"),
          revalidateTag("newArrivals"),
        ]);
        void Promise.all([
          getProductsByAudience([targetAudience, categorySlug]),
          getNewArrivals()
        ]);
      }

    return {
      acknowledged: res?.acknowledged,
      insertedId: res?.insertedId.toString(),
      message:"Added Successfully"
    }

    } catch (error) {
      console.error(error);
      if (publicId) { await cloudinary.uploader.destroy(publicId); }

      return { acknowledged: false, message:"Failed to add Product" }
    }
}