import Products from "@/app/components/productsPageComponents/Products/Products";
import CategoriesByAudienceComponent from "@/app/components/productsPageComponents/CategoriesByAudienceComponent/CategoriesByAudienceComponent";
import { notFound } from "next/navigation";
import ProductBlock from "@/app/components/productsPageComponents/ProductDetails/ProductBlock";

export function generateStaticParams() {
  return [];
}

const page = async ({ params, }: { params: Promise<{ category: string[] }>; }) => {
  const { category:path } = await params;
  
  const productId = path?.length <= 3 ? path[2] : "";

  // categories for targetAudience(men OR women OR kids OR Acc)
  // url path: categories/men OR categories/women OR categories/kids OR categories/Accessories
  if (path.length === 1) {
    return <CategoriesByAudienceComponent targetAudiencePath={path} />;
  }

  // products for targetAudience(men OR women OR kids OR Acc)
  // url path: categories/men/pants OR categories/men/t-shirts OR categories/women/t-shirts OR etc.
  if (path.length === 2) {
    return <Products productsPath={path} />;
  }

  // Shows Product details
  //  url path: categories/men/pants/pant_id
  if (path.length === 3 && productId) {
    return <ProductBlock productId={productId} />;
  }

  notFound();
};

export default page;