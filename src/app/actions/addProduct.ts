"use server"
import dbConnect from "@/lib/dbConnect";
import { UploadApiResponse, v2 as cloudinary } from "cloudinary";
import { revalidateTag } from "next/cache";
import { getProductsByAudience } from "../utils/getProductsByAudience";
import { getNewArrivals } from "../utils/getNewArrivals";

cloudinary.config({
  cloud_name:process.env.CLOUDINARY_CLOUD_NAME,
  api_key:process.env.CLOUDINARY_API_KEY,
  api_secret:process.env.CLOUDINARY_API_SECRET
});

type InitialStateType = { message: string, acknowledged: boolean, insertedId?: string };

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

      const rawData = {
        productName: formData.get("productName"),
        brand: formData.get("brand"),
        targetAudience,
        categorySlug,
        description: formData.get("description"),
        image: uploadedImageData?.secure_url,
        color: JSON.parse((formData.get("color") as string)),
        ageGroup: formData.get("ageGroup") as string | null,
        DateAdded: new Date(),
        price: Number(formData.get("price")),
        size: JSON.parse((formData.get("size") as string)),
        inStock: Number(formData.get("inStock"))
      };
        
      const collection = dbConnect("products");
      const res = await collection.insertOne(rawData);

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