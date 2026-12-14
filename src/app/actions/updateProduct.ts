"use server";
import dbConnect from "@/lib/dbConnect"
import { ObjectId } from "mongodb";
import { revalidateTag } from "next/cache";
import { UploadApiResponse, v2 as cloudinary } from "cloudinary";
import { Product } from "../utils/interfaces";
import { validateProductTextFields } from "../utils/productSchema";
import { requireAdmin } from "@/lib/guards";

cloudinary.config({
  cloud_name:process.env.CLOUDINARY_CLOUD_NAME,
  api_key:process.env.CLOUDINARY_API_KEY,
  api_secret:process.env.CLOUDINARY_API_SECRET
});

type InitialStateType = {  message: string, acknowledged: boolean };

export const updateProduct = async(_prevState:InitialStateType, formData : FormData) => {
  let newImgPublicId: string = "";
    try {
      const isAdmin = await requireAdmin();
      if (isAdmin?.demoAdmin as boolean) return {acknowledged: false, message: "Permission restricted for Demo Admin!"};

      const targetAudience = formData.get("targetAudience") as string;
      const categorySlug = formData.get("categorySlug") as string;
      const size = formData.get("size") as string | null;
  
      const rawDataExcludesImg : Omit<Product, "image" | "DateAdded"> = {
        productName: formData.get("productName") as string,
        brand: formData.get("brand") as string,
        targetAudience,
        categorySlug,
        description: formData.get("description") as string,
        color: JSON.parse((formData.get("color") as string)) as string[],
        price: Number(formData.get("price")) as number,
        inStock: Number(formData.get("inStock")) as number,
        size: size ? JSON.parse(size) as string[] : [],
        ageGroup: formData.get("ageGroup") as string | null,
      };
      
      const validation = validateProductTextFields(rawDataExcludesImg);
      if (!validation.isValid) {
          return {
          acknowledged: false,
          message: validation.errorMessage,
        };
      }
        
      const file = formData.get("image") as File;
      const existingImage = formData.get("existingImage") as string;

      let finalImageUrl: string;
      
      if (file && file.size > 0) {
        const arrayBuffer = await file.arrayBuffer(); // converted file to binary data
        const buffer = Buffer.from(arrayBuffer); // converted Buffer(Chunks) to binary
        
        const uploadedImageData = await new Promise<UploadApiResponse | undefined>((resolve, reject) => {
          cloudinary.uploader.upload_stream(
            {folder:"fromHappyShop"},
            (err, res) =>{ if(err) reject(err); else resolve(res); }
          ).end(buffer);
        });

        finalImageUrl = uploadedImageData?.secure_url as string;
        newImgPublicId = uploadedImageData?.public_id as string;
      } else {
        finalImageUrl = existingImage as string;
      }

      const updatedData = {...validation.validData, image : finalImageUrl};

      const productId = formData.get("productId") as string;
      const collection = dbConnect("products");
      const query = {_id : new ObjectId(productId)}
      const payload = { $set: updatedData};
      const res = await collection.updateOne(query, payload);
      if (res?.acknowledged) {
        revalidateTag(`product-${productId}`);
        revalidateTag("products");
        revalidateTag("newArrivalProducts");
        return { acknowledged: res?.acknowledged, message: "Modified Product Successfully" };
      }

      if (file.size > 0 && res.acknowledged) {
          const oldPublicId = existingImage.split("/").pop()?.split(".")[0];
          if (oldPublicId)
            await cloudinary.uploader.destroy(`fromHappyShop/${oldPublicId}`);
      }

      return { acknowledged: false, message: "Product not found!" };
    } catch (error) {
      if (newImgPublicId) { await cloudinary.uploader.destroy(newImgPublicId)}

      if (error instanceof Error && error.message === "FORBIDDEN") {
        return { acknowledged: false, message: "You do not have permission!" };
      }
       if (error instanceof Error && error.message === "DEMO_RESTRICTED") {
        return { acknowledged: false, message: "Permission restricted for Demo Admin!" };
      }
      return { acknowledged: false, message: "Something went wrong!" };
    }
}