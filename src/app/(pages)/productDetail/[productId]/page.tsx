import ProductBlock from '@/app/components/productsPageComponents/ProductDetails/ProductBlock';

type PageProps = {
  params: Promise<{ productId: string }>;
};

const page = async ({ params }: PageProps) => {
const { productId } = await params;
    
  return <ProductBlock productId={productId as string} />;
};

export default page;