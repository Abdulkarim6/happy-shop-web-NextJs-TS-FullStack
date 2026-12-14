"use server"
import dbConnect from "@/lib/dbConnect";
import { UploadApiResponse, v2 as cloudinary } from "cloudinary";
import { revalidateTag } from "next/cache";
import { getProductsByAudience } from "../../lib/data/products";
import { Product } from "../utils/interfaces";
import { validateProductTextFields } from "../utils/productSchema";
import { requireAdmin } from "@/lib/guards";
import { getNewArrivalProducts } from "@/lib/data/newArrivalProducts";

cloudinary.config({
  cloud_name:process.env.CLOUDINARY_CLOUD_NAME,
  api_key:process.env.CLOUDINARY_API_KEY,
  api_secret:process.env.CLOUDINARY_API_SECRET
});

type InitialStateType = { message: string, acknowledged: boolean, insertedId?: string };

export const addProduct = async(prevState:InitialStateType, formData : FormData) =>{
  let publicId = null;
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
          insertedId: "",
        };
      }

      const file = formData.get("image") as File | null;
      if (!file || file.size === 0) {
        return { acknowledged: false, message: "Product image is required" };
      }
      const arrayBuffer = await file.arrayBuffer(); // converted file to binary data
      const buffer = Buffer.from(arrayBuffer); // converted Buffer(Chunks) to binary

      const uploadedImageData = await new Promise<UploadApiResponse | undefined>((resolve, reject) => {
        cloudinary.uploader.upload_stream(
          {folder:"fromHappyShop"},
          (err, res) =>{ if(err) reject(err); else resolve(res); }
        ).end(buffer);
      });

      publicId = uploadedImageData?.public_id;
      const imgURL = uploadedImageData?.secure_url as string;

      const finalData = {image: imgURL, DateAdded: new Date() as Date, ...validation.validData}
      
      const collection = dbConnect("products");
      const res = await collection.insertOne(finalData);

      if(res.acknowledged){
        revalidateTag("products");
        revalidateTag("newArrivalProducts");
        void Promise.all([
          getProductsByAudience([targetAudience, categorySlug]),
          getNewArrivalProducts()
        ]);

        return { acknowledged: res?.acknowledged, message:"Added Successfully" }
      }

     return { acknowledged: false, message: "Failed to add Product" };
    } catch (error) {
      if (publicId) { await cloudinary.uploader.destroy(publicId); }

      if (error instanceof Error && error.message === "FORBIDDEN") {
        return { acknowledged: false, message: "You do not have permission!" };
      }
      return { acknowledged: false, message: "Something went wrong!" };
    }
}