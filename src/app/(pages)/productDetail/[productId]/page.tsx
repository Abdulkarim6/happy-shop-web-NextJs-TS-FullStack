import ProductBlock from '@/app/components/productsPageComponents/ProductDetails/ProductBlock';
import { Product } from '@/app/utils/interfaces';
import { getProductById } from '@/lib/data/getProductById';
import React from 'react';

type PageProps = {
  params: Promise<{ productId: string }>;
};

const page = async ({ params }: PageProps) => {
const { productId } = await params;

const product = await getProductById(productId);
    
  return <ProductBlock product={product as Product} /> ;
};

export default page;