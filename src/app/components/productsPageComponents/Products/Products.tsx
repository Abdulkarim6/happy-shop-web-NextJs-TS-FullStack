import { Product } from "@/app/utils/interfaces";
import DisplayProducts from "./DisplayProducts";
import ProductsClientAsideNav from "./ProductsClientAsideNav";

import DrawerOpenButton from "./DrawerOpenButton";
import { ProductsPageStatesContextProvider } from "@/app/contexts/productsPageStatesContext/ProductsPageStatesContext";
import { getProductsByAudience } from "@/lib/data/products";

type GroupPropsTypes = {
  productsPath: string[];
};

const Products = async ({ productsPath }: GroupPropsTypes) => {
  const productsByAudience = await getProductsByAudience(productsPath) as Product[];
  const urlPath = productsPath?.join("/").toLocaleLowerCase();

  return (
    <section className="relative">
      {/* Filter drawer open button for mobile view*/}
      <ProductsPageStatesContextProvider>
        <div className="block md:hidden">
          <DrawerOpenButton />
        </div>

        <div className="w-full flex items-start gap-2 z-30 relative">
          {/* Filtered Area */}
          <ProductsClientAsideNav productsPath={productsPath} />

          {/* products display area */}
          <div className="w-full md:w-4/5 px-1 z-10">
            <DisplayProducts productsByAudience={productsByAudience} urlPath={urlPath}/>
          </div>
        </div>
      </ProductsPageStatesContextProvider>
    </section>
  );
};

export default Products;
