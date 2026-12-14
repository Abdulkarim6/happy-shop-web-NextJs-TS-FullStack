import ProductBlock from '@/app/components/productsPageComponents/ProductDetails/ProductBlock';
import dbConnect from '@/lib/dbConnect';

type PageProps = {
  params: Promise<{ productId: string }>;
};

export async function generateStaticParams() {
  const docs = await dbConnect("products")
    .find({}, { projection: { _id: 1 } })
    .sort({ DateAdded: -1 })
    .limit(50) 
    .toArray();
  return docs.map(({ _id }) => ({ productId: _id.toString() }));
}

const page = async ({ params }: PageProps) => {
const { productId } = await params;
    
  return <ProductBlock productId={productId as string} />;
};

export default page;