'use client'
import Image from "next/image";
import Link from "next/link";
import QuickViewDialog from "../QuickViewDialog/QuickViewDialog";
import { Product } from "@/app/utils/interfaces";
import { useProductsPageStates } from "@/app/contexts/productsPageStatesContext/ProductsPageStatesContext";

type ParamsTypes = {
  productsByAudience : Product[];
  urlPath : string;
}
const DisplayProducts = ({productsByAudience, urlPath}: ParamsTypes) => {
  
  const { filterByProductSize,filterByProductprice,filterByProductColors,filterProductIsStock} = useProductsPageStates();

  const filteredProducts = productsByAudience?.filter((product: Product) => {

    const matchPrice = filterByProductprice ? product.price <= filterByProductprice : true;
  
    const isAvailable = product.inStock > 0 ? true : false;
    const matchAvailability = filterProductIsStock ? isAvailable : true;
    
    const matchSize = filterByProductSize.length > 0 ? product?.size.some((s) => filterByProductSize.includes(s)) : true;
    const matchColor = filterByProductColors.length > 0 ? filterByProductColors.some((c) => product.color.includes(c)) : true;

  return matchPrice && matchSize && matchAvailability && matchColor;
});

    return (
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
            {filteredProducts?.map((product: Product) => (
              <div key={product?._id}>
                 <div className="relative group overflow-hidden">
                   <Link
                     href={`/categories/${urlPath}/${product?._id}`}
                   >
                      <Image
                        src={product?.image}
                        alt="Picture of the author" width={450} height={550}
                        className=" hover:scale-105 transition-transform opacity-90"
                      />
                   </Link>
                   <QuickViewDialog 
                     product={product}
                   ></QuickViewDialog>
                 </div>

                <Link
                  href={`/categories/${urlPath}/${product?._id}`}
                >
                  <h3 className="text-sm md:text-xl text-center font-medium my-2">
                    {product?.productName}
                  </h3>
                </Link>
               
                <p className="text-base">{product?.description}</p>
                <p className="text-lg font-light">BDT {product?.price} TK</p>
              </div>
            ))}
        </div>
    );
};

export default DisplayProducts;