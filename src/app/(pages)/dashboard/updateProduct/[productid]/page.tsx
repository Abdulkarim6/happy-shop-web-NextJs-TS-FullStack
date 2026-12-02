import ProductInfo from "@/app/dashboardComponents/UpdateProduct/ProductInfo";
import UpdateProduct from "@/app/dashboardComponents/UpdateProduct/UpdateProduct";
import Loader from "@/app/shared/Loader/Loader";
import { Suspense } from "react";

const page = async({params}:{params: Promise<{productid : string}>}) => {
    const {productid} = await params;
    
    return (
      <div>
        <h3 className="inline-block w-fit text-xl md:text-2xl font-semibold items-center mb-2 md:mb-6 bg-linear-to-r from-sky-800 via-pink-600 to-blue-600 bg-clip-text text-transparent" >Note: fill that fields those need to be updated!</h3>
        <Suspense fallback={<Loader />}>
          <UpdateProduct productid={productid} />
        </Suspense>
        <h3 className="mt-5 text-base md:text-xl font-medium">Current details of this product: {productid}</h3>
        <Suspense>
          <ProductInfo productid={productid} />
        </Suspense>
      </div>
    );
};

export default page;