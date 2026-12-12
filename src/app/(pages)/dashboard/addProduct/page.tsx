import AddProduct from "@/app/dashboardComponents/AddProduct/AddProduct";
import Loader from "@/app/shared/Loader/Loader";
import { getCategories } from "@/lib/data/categories";
import { Suspense } from "react";

const page = async () => {
    const categoriesForAll = await getCategories();
    
    return (
      <div>
        <Suspense fallback={<Loader/>}>
          <AddProduct categoriesForAll={categoriesForAll} />
        </Suspense>
      </div>
    );
};

export default page;